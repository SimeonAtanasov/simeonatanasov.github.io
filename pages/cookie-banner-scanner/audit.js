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
				el('li', { text: 'a report workbook with that evidence, a screenshot and, on a repeat, what changed (the downloads above hold only this free check)' })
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

	// SCAN-09: the result as a PDF or an Excel workbook, made in this browser from the result drawn on the page.
	// Nothing is sent anywhere and nothing is added to what the page shows. jsPDF (assets/js/vendor/jspdf.umd.min.js)
	// is loaded at the first PDF only; the Excel library is the page's own (xlsx.full.min.js, loaded for the scanner).
	var RESULT_ORDER = ['Fail', 'Inconclusive', 'Low', 'Pass', 'Not checked'];
	var RESULT_FILL = { 'Pass': [125, 219, 163], 'Fail': [255, 143, 128], 'Inconclusive': [201, 207, 219], 'Low': [255, 215, 106], 'Not checked': [154, 166, 184] };
	var pdfLoading = null;

	function loadScript(src, ready) {
		if (ready()) return Promise.resolve();
		return new Promise(function (resolve, reject) {
			var tag = document.createElement('script');
			tag.src = src;
			tag.async = true;
			tag.onload = function () { if (ready()) resolve(); else reject(new Error('not loaded')); };
			tag.onerror = function () { reject(new Error('not loaded')); };
			document.head.appendChild(tag);
		});
	}

	function loadPdf() {
		if (!pdfLoading) {
			pdfLoading = loadScript('assets/js/vendor/jspdf.umd.min.js', function () { return Boolean(window.jspdf && window.jspdf.jsPDF); })
				.catch(function (error) { pdfLoading = null; throw error; });
		}
		return pdfLoading;
	}

	function loadXlsx() {
		return loadScript('assets/js/vendor/xlsx.full.min.js', function () { return Boolean(window.XLSX && window.XLSX.utils); });
	}

	// "2026-12-18T12:07:00.000Z" -> "2026-12-18 12:07 UTC"
	function utcTime(iso) {
		var date = new Date(iso);
		return isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
	}

	// consent-audit-shop.example-20261218-1207
	function fileBase(result) {
		var host = String(result.host || 'page').toLowerCase().replace(/[^a-z0-9.-]+/g, '-').replace(/^[-.]+|[-.]+$/g, '') || 'page';
		var date = new Date(result.auditedAt);
		var stamp = isNaN(date.getTime()) ? '' : '-' + date.toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '-');
		return 'consent-audit-' + host + stamp;
	}

	function vendorText(finding) {
		var reach = finding.dataToVendor;
		if (!reach || (reach.label !== 'Yes' && reach.label !== 'No')) return '';
		return reach.label + (reach.label === 'Yes' && reach.vendors && reach.vendors.length ? ', ' + reach.vendors.join(', ') : '');
	}

	function countsText(counts) {
		return RESULT_ORDER.filter(function (name) { return counts[name] > 0; }).map(function (name) { return counts[name] + ' ' + name; }).join(', ');
	}

	// the checks in the order of the page: by result, then by number
	function pageOrder(findings) {
		return findings.slice().sort(function (a, b) {
			var ra = RESULT_ORDER.indexOf(a.result), rb = RESULT_ORDER.indexOf(b.result);
			return ra !== rb ? ra - rb : Number(a.id) - Number(b.id);
		});
	}

	function pdfOf(result) {
		var findings = Array.isArray(result.findings) ? result.findings : [];
		var counts = result.counts || {};
		var verdict = result.verdict || {};
		var doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' });
		var pageWidth = doc.internal.pageSize.getWidth();
		var pageHeight = doc.internal.pageSize.getHeight();
		var margin = 50;
		var width = pageWidth - 2 * margin;
		var bottom = pageHeight - margin - 14;
		var ink = [22, 32, 47];
		var grey = [92, 100, 114];
		var y = margin;

		// the built-in PDF fonts know Latin-1 only: typographic quotes and dashes become plain ones, anything else a "?"
		function clean(value) {
			return String(value === null || value === undefined ? '' : value)
				.replace(/[\u2018\u2019\u201a\u2032]/g, "'")
				.replace(/[\u201c\u201d\u201e\u2033]/g, '"')
				.replace(/[\u2010-\u2015\u2212]/g, '-')
				.replace(/\u2026/g, '...')
				.replace(/[\u00a0\u2000-\u200b\u202f]/g, ' ')
				.replace(/[^\x09\x0a\x0d\x20-\x7e\xa1-\xff]/g, '?');
		}
		function room(height) {
			if (y + height > bottom) {
				doc.addPage();
				y = margin;
			}
		}
		function write(value, options) {
			var o = options || {};
			var size = o.size || 10;
			var indent = o.indent || 0;
			var lineHeight = size * 1.35;
			doc.setFont('helvetica', o.bold ? 'bold' : 'normal');
			doc.setFontSize(size);
			doc.setTextColor(o.color ? o.color[0] : ink[0], o.color ? o.color[1] : ink[1], o.color ? o.color[2] : ink[2]);
			doc.splitTextToSize(clean(value), (o.width || width) - indent).forEach(function (line) {
				room(lineHeight);
				doc.text(line, margin + indent, y + size * 0.85);
				y += lineHeight;
			});
			y += o.after === undefined ? 4 : o.after;
		}
		function label(name, x, top) {
			var fill = RESULT_FILL[name] || RESULT_FILL.Inconclusive;
			doc.setFont('helvetica', 'bold');
			doc.setFontSize(8);
			var boxWidth = doc.getTextWidth(clean(name).toUpperCase()) + 12;
			doc.setFillColor(fill[0], fill[1], fill[2]);
			doc.roundedRect(x - boxWidth, top, boxWidth, 14, 2, 2, 'F');
			doc.setTextColor(ink[0], ink[1], ink[2]);
			doc.text(clean(name).toUpperCase(), x - boxWidth + 6, top + 10);
			return boxWidth;
		}
		function field(name, value) {
			if (!value) return;
			room(30);
			write(name, { size: 8, bold: true, color: grey, after: 1, indent: 18 });
			write(value, { size: 9.5, indent: 18, after: 5 });
		}

		write('Consent audit (one URL): the free check', { size: 9, color: grey, after: 6 });
		write(result.host || 'Result', { size: 20, bold: true, after: 8 });
		[
			['Landed on', result.landed],
			['Audited', utcTime(result.auditedAt)],
			['Consent platform', result.platform],
			['Visitor', result.visitor],
			['Reference', result.reference]
		].forEach(function (pair) {
			if (!pair[1]) return;
			var top = y;
			write(pair[0], { size: 9, bold: true, color: grey, after: 0, width: 110 });
			var below = y;
			y = top;
			write(pair[1], { size: 9, indent: 110, after: 2 });
			y = Math.max(y, below + 2);
		});
		y += 10;

		var verdictFill = verdict.failed ? RESULT_FILL.Fail : (counts.Inconclusive ? RESULT_FILL.Inconclusive : RESULT_FILL.Pass);
		var verdictTop = y;
		write(verdict.title || '', { size: 12, bold: true, indent: 12, after: 3 });
		if (verdict.lead) write(verdict.lead, { size: 9.5, indent: 12, after: 3 });
		if (verdict.also && verdict.also.length) write('Also failing: ' + verdict.also.join('; ') + '.', { size: 9.5, indent: 12, after: 3 });
		if (doc.getNumberOfPages() === 1) {
			doc.setFillColor(verdictFill[0], verdictFill[1], verdictFill[2]);
			doc.rect(margin, verdictTop, 4, y - verdictTop - 3, 'F');
		}
		y += 10;

		write('Checks: ' + (countsText(counts) || 'none'), { size: 10, bold: true, after: 4 });
		(result.groups || []).forEach(function (group) {
			room(18);
			var top = y;
			write(group.name, { size: 9.5, after: 0, width: width - 120 });
			label(group.result, margin + 260, top - 1);
			y = Math.max(y, top + 16);
		});
		y += 12;

		pageOrder(findings).forEach(function (finding) {
			room(70);
			doc.setDrawColor(200, 205, 214);
			doc.setLineWidth(0.6);
			doc.line(margin, y, margin + width, y);
			y += 8;
			var top = y;
			var badgeWidth = label(finding.result, margin + width, top);
			write(finding.id + '  ' + finding.name, { size: 11, bold: true, after: 1, width: width - badgeWidth - 12 });
			write([finding.group, vendorText(finding) ? 'Data to a vendor: ' + vendorText(finding) : ''].filter(Boolean).join('   |   '), { size: 8.5, color: grey, after: 5 });
			y = Math.max(y, top + 20);
			field('What it checks', finding.checks);
			field('What was found', finding.found);
			field('What to fix', finding.fix);
			y += 6;
		});

		y += 6;
		if (result.notShown) write(result.notShown, { size: 9, color: grey, after: 6 });
		if (result.smallPrint) write(result.smallPrint, { size: 8.5, color: grey, after: 6 });
		write('The full audit, done by me and not only by the tool, adds the evidence behind every result, the review of the cookies that could not be classed and a check by hand on the live page. Ask for it at simeonatanasov.com and quote the reference above.', { size: 8.5, color: grey, after: 0 });

		var pages = doc.getNumberOfPages();
		for (var page = 1; page <= pages; page += 1) {
			doc.setPage(page);
			doc.setFont('helvetica', 'normal');
			doc.setFontSize(7.5);
			doc.setTextColor(grey[0], grey[1], grey[2]);
			doc.text(clean('Consent audit of ' + (result.host || 'one page') + ', ' + utcTime(result.auditedAt) + '. simeonatanasov.com/cookie-banner-scanner.html'), margin, pageHeight - margin + 6);
			doc.text('Page ' + page + ' of ' + pages, margin + width, pageHeight - margin + 6, { align: 'right' });
		}
		doc.setProperties({ title: clean('Consent audit: ' + (result.host || 'one page')), subject: clean(result.reference || ''), creator: 'simeonatanasov.com' });
		return doc;
	}

	function workbookOf(result) {
		var X = window.XLSX;
		var findings = Array.isArray(result.findings) ? result.findings : [];
		var counts = result.counts || {};
		var verdict = result.verdict || {};
		var summary = [
			['Consent audit (one URL): the free check', ''],
			[],
			['Site', result.host || ''],
			['Landed on', result.landed || ''],
			['Audited', utcTime(result.auditedAt)],
			['Consent platform', result.platform || ''],
			['Visitor', result.visitor || ''],
			['Reference', result.reference || ''],
			[],
			['Verdict', verdict.title || '']
		];
		if (verdict.lead) summary.push(['', verdict.lead]);
		if (verdict.also && verdict.also.length) summary.push(['Also failing', verdict.also.join('; ')]);
		summary.push([], ['Result', 'Checks']);
		RESULT_ORDER.forEach(function (name) { if (counts[name] > 0) summary.push([name, counts[name]]); });
		if ((result.groups || []).length) {
			summary.push([], ['Group', 'Result']);
			result.groups.forEach(function (group) { summary.push([group.name, group.result]); });
		}
		summary.push([]);
		if (result.notShown) summary.push(['Note', result.notShown]);
		if (result.smallPrint) summary.push(['About this check', result.smallPrint]);
		summary.push(['Made at', 'simeonatanasov.com/cookie-banner-scanner.html']);

		var checks = [['No.', 'Group', 'Check', 'Result', 'What it checks', 'What was found', 'What to fix', 'Data to a vendor']];
		findings.slice().sort(function (a, b) { return Number(a.id) - Number(b.id); }).forEach(function (finding) {
			checks.push([Number(finding.id), finding.group || '', finding.name || '', finding.result || '', finding.checks || '', finding.found || '', finding.fix || '', vendorText(finding)]);
		});

		var book = X.utils.book_new();
		var first = X.utils.aoa_to_sheet(summary);
		first['!cols'] = [{ wch: 22 }, { wch: 110 }];
		var second = X.utils.aoa_to_sheet(checks);
		second['!cols'] = [{ wch: 5 }, { wch: 16 }, { wch: 38 }, { wch: 13 }, { wch: 60 }, { wch: 70 }, { wch: 70 }, { wch: 24 }];
		second['!autofilter'] = { ref: 'A1:H' + checks.length };
		X.utils.book_append_sheet(book, first, 'Summary');
		X.utils.book_append_sheet(book, second, 'Checks');
		book.Props = { Title: 'Consent audit: ' + (result.host || 'one page'), Subject: result.reference || '', Author: 'simeonatanasov.com' };
		return book;
	}

	function downloads(result) {
		var note = el('span', { className: 'ca-dl-note', text: 'Made in your browser from this result: the files hold what this page shows.' });
		function button(text, what, make) {
			var node = el('button', { type: 'button', className: 'ca-copy ca-dl', text: text });
			node.addEventListener('click', function () {
				node.disabled = true;
				node.textContent = 'Making ...';
				make().then(function () {
					note.textContent = 'Made in your browser from this result: the files hold what this page shows.';
				}, function () {
					note.textContent = 'The ' + what + ' could not be made. Reload the page and try again.';
				}).then(function () {
					node.disabled = false;
					node.textContent = text;
				});
			});
			return node;
		}
		return el('div', { className: 'ca-downloads' }, [
			button('Download PDF', 'PDF', function () {
				return loadPdf().then(function () { pdfOf(result).save(fileBase(result) + '.pdf'); });
			}),
			button('Download Excel', 'Excel file', function () {
				return loadXlsx().then(function () { window.XLSX.writeFile(workbookOf(result), fileBase(result) + '.xlsx'); });
			}),
			note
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
			]),
			downloads(result)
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
		// SCAN-08: the page stays on the audit while it runs. A phone's keyboard closes, and the status line comes
		// into view unless it is already well inside the screen (the header above, the Ask button below).
		input.blur();
		window.requestAnimationFrame(function () {
			var box = statusLine.getBoundingClientRect();
			if (box.top < 90 || box.bottom > window.innerHeight - 90) statusLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
		});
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

// On this page rail of the whole page (SCAN-08), the same script as on the GDPR Fine Calculator (rail_patch.py JS_V2).
(function () {
	/* the rail starts hidden in the page, so that a visit that still runs the previous copy of this file and
	   of audit.css (the service worker serves page assets stale once) shows no unstyled links */
	var railShown = document.getElementById('ca-rail');
	if (railShown) railShown.style.removeProperty('display');
	/* on this page: a column of dots at the right edge, labels on hover. The dot that
	   lights up is the last section whose top has passed the reading line, the same rule
	   the side contents highlights by. Queried by its aria-label rather than by id,
	   because the AI Act builder's own copy of this script has no $ helper. Where there
	   is no hover, a dot jumps at once and a small handle above the dots opens the labels. */
	var rail = document.querySelector('nav[aria-label="On this page"]');
	if (rail) {
		var railLinks = Array.prototype.slice.call(rail.querySelectorAll('a[data-target]')), railOn = null, railTick = false;
		var railSync = function () {
			var line = window.innerHeight * 0.3, best = null;
			railLinks.forEach(function (a) {
				var t = document.getElementById(a.getAttribute('data-target'));
				if (!t || t.hidden) return;
				if (t.getBoundingClientRect().top <= line + 8) best = a;
			});
			if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) best = railLinks[railLinks.length - 1];
			if (best === railOn) return;
			if (railOn) railOn.classList.remove('is-on');
			railOn = best;
			if (railOn) railOn.classList.add('is-on');
		};
		var railHover = window.matchMedia('(hover: hover)');
		var railKnob = document.createElement('span');
		railKnob.className = 'rail-knob';
		railKnob.setAttribute('aria-hidden', 'true');
		railKnob.title = 'Show section names';
		railKnob.style.cssText = 'align-items: center; height: 1.9em; padding: 0 0.2em; border-radius: 0.6em; color: rgba(255,255,255,0.9); font-size: 1.1em; font-weight: bold; line-height: 1; cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;';
		rail.insertBefore(railKnob, rail.firstChild);
		/* a touch screen keeps :hover on whatever was tapped last, so after the handle is
		   tapped the rail stays hovered and its hover rules hold the labels open. Under
		   (hover: none) only is-open (or keyboard focus) may open them. */
		var railStyle = document.createElement('style');
		railStyle.textContent = ['@media (hover: none) {',
			'nav[aria-label="On this page"]:not(.is-open):not(:focus-within) { border-color: transparent; background: transparent; box-shadow: none; }',
			'nav[aria-label="On this page"]:not(.is-open):not(:focus-within) a span { max-width: 0; opacity: 0; }',
			'nav[aria-label="On this page"]:not(.is-open):not(:focus-within) a:not(.is-on) i { background: rgba(255,255,255,0.35); }',
			'nav[aria-label="On this page"] a:hover { background: transparent; }',
			'}'].join(' ');
		document.head.appendChild(railStyle);
		var railOpen = function (open) {
			rail.classList.toggle('is-open', open);
			railKnob.textContent = String.fromCharCode(open ? 8250 : 8249);
		};
		var railKnobShow = function () {
			railKnob.style.display = railHover.matches ? 'none' : 'flex';
			if (railHover.matches) railOpen(false);
		};
		if (railHover.addEventListener) railHover.addEventListener('change', railKnobShow);
		railOpen(false);
		railKnobShow();
		rail.addEventListener('click', function (e) {
			if (e.target === railKnob) { railOpen(!rail.classList.contains('is-open')); return; }
			var link = e.target.closest ? e.target.closest('a') : null;
			if (!link) return;
			/* a tapped link keeps focus, and :focus-within would hold the labels open */
			if (!railHover.matches) link.blur();
		});
		document.addEventListener('click', function (e) { if (!rail.contains(e.target)) railOpen(false); });
		window.addEventListener('scroll', function () {
			if (railTick) return;
			railTick = true;
			window.requestAnimationFrame(function () { railTick = false; railSync(); });
		}, { passive: true });
		window.addEventListener('resize', railSync);
		railSync();
	}
})();
