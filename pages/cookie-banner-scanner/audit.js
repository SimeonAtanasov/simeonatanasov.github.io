/*
	Consent audit (one URL): the second tool of cookie-banner-scanner.html, under the scanner.

	The page sends one address to the scanning service (POST /api/audits), asks for the state of the job every
	few seconds (GET /api/audits/<id>) and draws the public result. The service cuts the query string and the
	fragment of the address before anything else. What it returns holds no cookie name or value and no request
	address: results, counts, vendor names and fixed texts. Everything is drawn as text, never as HTML.

	Nothing is stored in the browser. A result lives in this page until it is closed; the service keeps it for
	24 hours and returns it again when the same address is asked for within the hour.

	The scanner above has its own inline script, which this file does not touch. Only the choice of the service
	address follows it: ?api=<address> in the page address, else localhost:3005 on a local host, else the service.
*/
(function () {
	'use strict';

	var form = document.getElementById('caForm');
	var input = document.getElementById('caUrl');
	var runButton = document.getElementById('caRun');
	var stopButton = document.getElementById('caStop');
	var statusLine = document.getElementById('caStatus');
	var resultBox = document.getElementById('caResult');
	if (!form || !input || !runButton || !stopButton || !statusLine || !resultBox) return;

	var queryApi = new URLSearchParams(window.location.search).get('api');
	var localHosts = ['localhost', '127.0.0.1'];
	var defaultApiBase = localHosts.indexOf(window.location.hostname) !== -1
		? 'http://localhost:3005'
		: 'https://scan-banner-api.onrender.com';
	var apiBase = (queryApi || defaultApiBase).replace(/\/$/, '');

	var POLL_MS = 3000;
	var TILE_ORDER = ['Pass', 'Fail', 'Inconclusive', 'Low', 'Not checked'];
	var ALWAYS_TILES = ['Pass', 'Fail', 'Inconclusive'];

	var job = null;        // { id, startedAt (ms, of this page), limit (s) }
	var pollTimer = null;
	var clockTimer = null;

	// An element with text children only: nothing the service returns is ever parsed as HTML.
	function el(tag, attrs, children) {
		var node = document.createElement(tag);
		Object.keys(attrs || {}).forEach(function (name) {
			if (name === 'text') node.textContent = attrs[name];
			else if (name === 'className') node.className = attrs[name];
			else node.setAttribute(name, attrs[name]);
		});
		(children || []).forEach(function (child) {
			if (child === null || child === undefined || child === '') return;
			node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
		});
		return node;
	}

	function resultClass(result) {
		return 'ca-r-' + String(result || '').toLowerCase().replace(/[^a-z]+/g, '-');
	}

	function setStatus(text) {
		statusLine.textContent = text;
	}

	function setRunning(running) {
		runButton.disabled = running;
		input.readOnly = running;
		stopButton.classList.toggle('is-hidden', !running);
		stopButton.disabled = false;
		stopButton.textContent = 'Stop';
	}

	function stopTimers() {
		window.clearTimeout(pollTimer);
		window.clearInterval(clockTimer);
		pollTimer = null;
		clockTimer = null;
	}

	function call(method, path, body) {
		return fetch(apiBase + path, {
			method: method,
			headers: body ? { 'Content-Type': 'application/json' } : {},
			body: body ? JSON.stringify(body) : undefined
		}).then(function (response) {
			return response.json().catch(function () { return {}; }).then(function (data) {
				return { status: response.status, data: data };
			});
		});
	}

	function serviceDown() {
		return 'The scanning service did not answer. Try again in a minute.';
	}

	// "2026-12-17T16:34:00.000Z" -> "17 December 2026, 17:34" in the visitor's own time
	function localTime(iso) {
		var date = new Date(iso);
		if (isNaN(date.getTime())) return '';
		try {
			return date.toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
		} catch (error) {
			return date.toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
		}
	}

	function fact(label, value) {
		if (!value) return null;
		return el('div', {}, [el('dt', { text: label }), el('dd', { text: value })]);
	}

	function badge(result) {
		return el('span', { className: 'ca-badge ' + resultClass(result), text: result });
	}

	function copyReference(reference, button) {
		var done = function () {
			button.textContent = 'Copied';
			window.setTimeout(function () { button.textContent = 'Copy'; }, 2000);
		};
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(reference).then(done, function () {});
			return;
		}
		var field = el('textarea', {});
		field.value = reference;
		document.body.appendChild(field);
		field.select();
		try { document.execCommand('copy'); done(); } catch (error) { /* the reference stays readable beside the button */ }
		document.body.removeChild(field);
	}

	// What the free check leaves out, and the way to ask for it.
	function offer(reference) {
		var copy = el('button', { type: 'button', className: 'ca-copy', text: 'Copy' });
		copy.addEventListener('click', function () { copyReference(reference, copy); });
		return el('section', { className: 'scanner-panel ca-offer', 'aria-label': 'The full audit' }, [
			el('h3', { text: 'This is the free check. The full audit goes further.' }),
			el('p', { text: 'It is done by me, not only by the tool, and adds:' }),
			el('ul', {}, [
				el('li', { text: 'the evidence behind every result: each cookie and each request, by phase' }),
				el('li', { text: 'the cookies that could not be classed, each looked up and reviewed' }),
				el('li', { text: 'how the consent platform and the tags are set up: tag manager, Consent Mode, how the consent script is loaded' }),
				el('li', { text: 'every result checked by hand on the live page' }),
				el('li', { text: 'the report as an Excel workbook, with a screenshot and, on a repeat, what changed' })
			]),
			el('a', { className: 'button primary', href: 'index.html#three', text: 'Ask for the full audit' }),
			reference ? el('div', { className: 'ca-ref' }, ['Quote this reference: ', el('code', { text: reference }), copy]) : null
		]);
	}

	function smallPrint(result) {
		return el('p', { className: 'ca-small', text: (result.smallPrint ? result.smallPrint + ' ' : '') + 'The result is kept for 24 hours and then deleted.' });
	}

	function card(finding) {
		var reach = finding.dataToVendor;
		var vendor = null;
		if (reach && reach.label === 'Yes') {
			vendor = el('span', { className: 'ca-vendor', text: 'Data to a vendor: Yes' + (reach.vendors && reach.vendors.length ? ', ' + reach.vendors.join(', ') : '') });
		} else if (reach && reach.label === 'No') {
			vendor = el('span', { className: 'ca-vendor', text: 'Data to a vendor: No' });
		}
		return el('article', { className: 'ca-card ca-is-' + String(finding.result).toLowerCase().replace(/[^a-z]+/g, '-') }, [
			el('div', { className: 'ca-card-top' }, [
				// a space between the number and the name, so that the heading reads "1 Non-essential ..." as text too
				el('h4', {}, [el('span', { className: 'ca-num', text: String(finding.id) }), ' ', finding.name]),
				badge(finding.result),
				vendor,
				finding.group ? el('span', { className: 'ca-card-group', text: finding.group }) : null
			]),
			el('dl', {}, [
				el('div', {}, [el('dt', { text: 'What it checks' }), el('dd', { text: finding.checks })]),
				el('div', {}, [el('dt', { text: 'What was found' }), el('dd', { className: 'ca-found', text: finding.found })]),
				finding.fix ? el('div', {}, [el('dt', { text: 'What to fix' }), el('dd', { text: finding.fix })]) : null
			])
		]);
	}

	function row(finding) {
		return el('li', {}, [
			el('span', { className: 'ca-num', text: String(finding.id) }),
			el('span', { className: 'ca-row-name', text: finding.name }),
			el('span', { className: 'ca-row-found', text: finding.found })
		]);
	}

	function drawAudited(result) {
		var findings = Array.isArray(result.findings) ? result.findings : [];
		var counts = result.counts || {};
		var verdict = result.verdict || {};
		var nodes = [];

		var verdictClass = verdict.failed ? 'ca-is-fail' : (counts.Inconclusive ? '' : 'ca-is-pass');
		nodes.push(el('section', { className: 'scanner-panel', 'aria-label': 'Audited page' }, [
			el('h3', { className: 'ca-host', id: 'caResultTitle', tabindex: '-1', text: result.host || 'Result' }),
			el('dl', { className: 'ca-meta' }, [
				fact('Landed on', result.landed),
				fact('Audited', localTime(result.auditedAt)),
				fact('Consent platform', result.platform),
				fact('Visitor', result.visitor)
			]),
			el('div', { className: ('ca-verdict ' + verdictClass).trim() }, [
				el('p', { className: 'ca-verdict-title', text: verdict.title || '' }),
				verdict.lead ? el('p', { text: verdict.lead }) : null,
				verdict.also && verdict.also.length ? el('p', { text: 'Also failing: ' + verdict.also.join('; ') + '.' }) : null
			])
		]));

		var shown = TILE_ORDER.filter(function (name) { return ALWAYS_TILES.indexOf(name) !== -1 || counts[name] > 0; });
		// The filter (SCAN-07, as on the URL audit page of the source tool): a result tile and a group chip, alone or
		// together, show below only the checks that match; a second press on the same one, or "Show all", takes it away.
		var tiles = el('div', { className: 'ca-tiles' }, shown.map(function (name) {
			var count = counts[name] || 0;
			var tile = el('button', {
				type: 'button', className: 'ca-tile ' + resultClass(name), 'aria-pressed': 'false', 'data-result': name,
				title: count ? 'Show only the checks with the result ' + name + ' (press again to show all)' : 'No check has the result ' + name
			}, [
				el('span', { className: 'ca-tile-count', text: String(count) }),
				el('span', { className: 'ca-tile-label', text: name })
			]);
			tile.disabled = !count;
			return tile;
		}));
		var chips = el('div', { className: 'ca-chips' }, (result.groups || []).map(function (group) {
			var any = findings.some(function (finding) { return finding.group === group.name; });
			var chip = el('button', {
				type: 'button', className: 'ca-chip', 'aria-pressed': 'false', 'data-group': group.name,
				title: 'Show only the checks of the group ' + group.name + ' (press again to show all)'
			}, [group.name, badge(group.result)]);
			chip.disabled = !any;
			return chip;
		}));
		var filterLine = el('p', { className: 'ca-filter', role: 'status', 'aria-live': 'polite' });
		filterLine.hidden = true;
		nodes.push(el('section', { className: 'scanner-panel', 'aria-label': 'Scorecard' }, [
			tiles,
			el('div', { className: 'ca-bar', role: 'img', 'aria-label': shown.map(function (name) { return (counts[name] || 0) + ' ' + name; }).join(', ') },
				TILE_ORDER.filter(function (name) { return counts[name] > 0; }).map(function (name) {
					var part = el('span', { className: resultClass(name) });
					part.style.flex = String(counts[name]);
					return part;
				})),
			chips,
			filterLine
		]));

		// a block per result: its heading, and its cards (Fail, Inconclusive, Low) or the rows of its list
		var blocks = [];
		['Fail', 'Inconclusive', 'Low', 'Pass', 'Not checked'].forEach(function (name) {
			var list = findings.filter(function (finding) { return finding.result === name; });
			if (!list.length) return;
			var block = { name: name, heading: el('h3', { className: 'ca-group-title', text: name + ' (' + list.length + ')' }), items: [], box: null };
			nodes.push(block.heading);
			if (name === 'Pass' || name === 'Not checked') {
				var listNode = el('ul', { className: 'ca-rows' });
				list.forEach(function (finding) {
					var item = row(finding);
					listNode.appendChild(item);
					block.items.push({ node: item, finding: finding });
				});
				block.box = el('section', { className: 'scanner-panel' }, [listNode]);
				nodes.push(block.box);
			} else {
				list.forEach(function (finding) {
					var node = card(finding);
					nodes.push(node);
					block.items.push({ node: node, finding: finding });
				});
			}
			blocks.push(block);
		});

		var filter = { result: '', group: '' };
		function matches(finding) {
			return (!filter.result || finding.result === filter.result) && (!filter.group || finding.group === filter.group);
		}
		function applyFilter() {
			var active = Boolean(filter.result || filter.group);
			Array.prototype.forEach.call(tiles.children, function (tile) {
				tile.setAttribute('aria-pressed', String(tile.getAttribute('data-result') === filter.result));
			});
			Array.prototype.forEach.call(chips.children, function (chip) {
				chip.setAttribute('aria-pressed', String(chip.getAttribute('data-group') === filter.group));
			});
			tiles.classList.toggle('ca-filtering', Boolean(filter.result));
			chips.classList.toggle('ca-filtering', Boolean(filter.group));
			blocks.forEach(function (block) {
				var kept = block.items.filter(function (item) {
					var keep = matches(item.finding);
					item.node.hidden = !keep;
					item.node.classList.remove('ca-first', 'ca-last');
					return keep;
				});
				if (kept.length) {
					kept[0].node.classList.add('ca-first');
					kept[kept.length - 1].node.classList.add('ca-last');
				}
				block.heading.textContent = block.name + ' (' + (kept.length === block.items.length ? block.items.length : kept.length + ' of ' + block.items.length) + ')';
				block.heading.hidden = !kept.length;
				if (block.box) block.box.hidden = !kept.length;
			});
			var count = findings.filter(matches).length;
			var what = [filter.result, filter.group ? 'group ' + filter.group : ''].filter(Boolean).join(', ');
			var clear = el('button', { type: 'button', className: 'ca-show-all', text: 'Show all' });
			clear.addEventListener('click', function () {
				filter.result = '';
				filter.group = '';
				applyFilter();
			});
			filterLine.hidden = !active;
			filterLine.replaceChildren.apply(filterLine, active ? [
				(count ? 'Showing ' + count + ' of ' + findings.length + ' checks: ' + what + '. ' : 'No check matches: ' + what + '. '),
				clear
			] : []);
		}
		Array.prototype.forEach.call(tiles.children, function (tile) {
			tile.addEventListener('click', function () {
				var value = tile.getAttribute('data-result');
				filter.result = filter.result === value ? '' : value;
				applyFilter();
			});
		});
		Array.prototype.forEach.call(chips.children, function (chip) {
			chip.addEventListener('click', function () {
				var value = chip.getAttribute('data-group');
				filter.group = filter.group === value ? '' : value;
				applyFilter();
			});
		});
		if (result.notShown) nodes.push(el('p', { className: 'ca-note', text: result.notShown }));
		nodes.push(offer(result.reference));
		nodes.push(smallPrint(result));
		return nodes;
	}

	// An audit without a result: the fixed title and text the service sends for that outcome.
	function drawOutcome(result) {
		var nodes = [el('section', { className: 'scanner-panel', 'aria-label': 'Audit without a result' }, [
			el('div', { className: 'ca-card-top' }, [
				el('h3', { className: 'ca-host', id: 'caResultTitle', tabindex: '-1', text: (result.host ? result.host + ': ' : '') + String(result.title || 'No result').toLowerCase() }),
				el('span', { className: 'ca-badge ca-r-inconclusive', text: 'No result' })
			]),
			el('p', { text: result.text || '' })
		])];
		if (result.outcome === 'not-audited') nodes.push(offer(result.reference));
		return nodes;
	}

	function draw(result) {
		var nodes = result && result.outcome === 'audited' ? drawAudited(result) : drawOutcome(result || {});
		resultBox.replaceChildren.apply(resultBox, nodes);
		var title = document.getElementById('caResultTitle');
		if (title) title.focus({ preventScroll: true });
		resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	function finish(data) {
		stopTimers();
		job = null;
		setRunning(false);
		var result = data.result || {};
		if (result.outcome === 'audited') setStatus(data.reused ? 'Done: this page was audited within the last hour, so this is that result.' : 'Done.');
		else setStatus(result.outcome === 'stopped' ? 'Stopped.' : 'Finished without a result.');
		draw(result);
	}

	function showProgress(data) {
		if (!job) return;
		if (data && data.status === 'queued') {
			setStatus('Waiting: ' + (data.queuedPosition > 1 ? (data.queuedPosition - 1) + ' ahead in the queue.' : 'next in the queue.'));
			return;
		}
		var seconds = Math.max(0, Math.round((Date.now() - job.startedAt) / 1000));
		setStatus('Auditing: ' + seconds + ' s. Most pages take about two minutes; the audit stops at ' + job.limit + ' s.');
	}

	function poll() {
		if (!job) return;
		var id = job.id;
		call('GET', '/api/audits/' + encodeURIComponent(id)).then(function (answer) {
			if (!job || job.id !== id) return;
			if (answer.status === 404) {
				stopTimers();
				job = null;
				setRunning(false);
				setStatus('The service no longer has this audit: it restarted. Run it again.');
				return;
			}
			if (answer.data.status === 'done') { finish(answer.data); return; }
			if (answer.data.status === 'running' && !job.running) { job.running = true; job.startedAt = Date.now(); }
			job.queued = answer.data.status === 'queued' ? answer.data : null;
			showProgress(job.queued);
			pollTimer = window.setTimeout(poll, POLL_MS);
		}).catch(function () {
			if (!job || job.id !== id) return;
			setStatus('The service did not answer just now. Still waiting for the audit ...');
			pollTimer = window.setTimeout(poll, POLL_MS * 2);
		});
	}

	form.addEventListener('submit', function (event) {
		event.preventDefault();
		if (job) return;
		// the query string and the fragment are cut here, before the address leaves the browser (the service cuts them again)
		var url = input.value.trim().split(/[?#]/)[0];
		if (!url) {
			setStatus('Enter the address of one page.');
			input.focus();
			return;
		}
		setRunning(true);
		stopButton.classList.add('is-hidden');
		setStatus('Starting ...');
		resultBox.replaceChildren();
		call('POST', '/api/audits', { url: url }).then(function (answer) {
			var data = answer.data || {};
			if (answer.status !== 200 && answer.status !== 202) {
				setRunning(false);
				setStatus(data.error || 'The audit could not be started.');
				return;
			}
			if (data.status === 'done') { finish(data); return; }
			job = { id: data.id, startedAt: Date.now(), limit: data.timeLimitSeconds || 300, running: data.status === 'running', queued: data.status === 'queued' ? data : null };
			stopButton.classList.remove('is-hidden');
			showProgress(job.queued);
			clockTimer = window.setInterval(function () { showProgress(job && job.queued); }, 1000);
			pollTimer = window.setTimeout(poll, POLL_MS);
		}).catch(function () {
			setRunning(false);
			setStatus(serviceDown());
		});
	});

	stopButton.addEventListener('click', function () {
		if (!job) return;
		var id = job.id;
		stopButton.disabled = true;
		stopButton.textContent = 'Stopping ...';
		call('POST', '/api/audits/' + encodeURIComponent(id) + '/stop').then(function (answer) {
			if (!job || job.id !== id) return;
			if (answer.data && answer.data.status === 'done') finish(answer.data);
		}).catch(function () {
			if (!job || job.id !== id) return;
			stopButton.disabled = false;
			stopButton.textContent = 'Stop';
			setStatus(serviceDown());
		});
	});
})();
