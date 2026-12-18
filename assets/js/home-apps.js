/* Home page apps panel (HOME-12 to HOME-16, 17 and 18 December 2026).
   A panel on the right edge of the home page with a round app icon for each of the main tools, in the manner
   of a phone's edge panel. Styles: assets/css/home-apps.css. Nothing is stored and nothing leaves the page, so
   every visit starts with the strip open.

   The icons (HOME-14) are app icons drawn after the tools' cards on the home page: each takes its ground and
   its motif from its card's picture (the scan frame round the cookie, the score bars, the chip, the document
   with the ring of stars, the cookie and its switch, the blue bars, the euro of the total, the cells of the
   grid, the AI Hero with her red glasses, the ship among the asteroids). They are drawings of the site's own,
   made for this panel; no picture file is loaded. A line of APPS: address, name, and the drawing as SVG on a
   48 by 48 field, of which a circle of 48 across shows. In a drawing "~" stands for a prefix that the script
   makes unique, so write ids as '~a', '~b'. The gloss and the rim of the button come from the stylesheet.
   To add a tool, add a line.

   States: strip (the icons), full (the icons with their names; not on a phone) and hidden (slid out to the
   right, a tab with an arrow stays). The arrow that points right closes one step, the one that points left
   opens one. On a touch screen a swipe to the right on the panel closes a step and a swipe to the left on the
   tab opens it.

   Where it sits: on the right edge, in the middle of the room between the bar at the top (if there is one) and
   the Ask button at the bottom. If the icons do not fit in one column they stand in two; if two do not fit,
   the icons scroll inside the panel. On a phone held upright they always stand in one column, one below the
   other, and scroll if the screen is short (HOME-15).

   When the icons scroll (HOME-15) the two arrows at the top stay in place, a slim, faint bar on the right edge shows
   how far the list goes and where one is in it (it lights up while the icons move), the last visible row fades out, and an arrow under the icons
   points down: a press on it moves to the next icons. At the end it points up and leads back to the first.

   The room for the panel (HOME-16): while the panel shows, the page keeps a column on its right as wide as the
   strip, so the panel floats beside the text and never over it. The script puts the class ha-room on <html> and
   the strip's width in --ha-room; the rules that use them are in home-apps.css. Hidden, the page has its whole
   width again once the panel has slid out. Fully open with the names, the panel lies over the page for that
   moment; the column stays as wide as the strip. When the column comes or goes the text changes width and the
   page grows or shrinks in height, so the line in the middle of the screen is held where it was; the browser's
   own scroll anchoring does not step in for a change of padding. */
(function () {
	"use strict";
	if (!document.body || !window.matchMedia || document.getElementById("ha")) return;

	var APPS = [
		["cookie-banner-scanner.html", "Cookie Scanner",
			"<defs><radialGradient id='~a' cx='.5' cy='.4' r='.75'><stop offset='0' stop-color='#2c5bf0'/><stop offset='1' stop-color='#060b2a'/></radialGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M-2 39c12-7 20 3 30-2s14-8 22-6M-2 8c10 5 22-4 32 0s12 4 20 1' fill='none' stroke='#5b95ff' stroke-width='.9' opacity='.5'/>" +
			"<path d='M11.5 17.5v-6h6M30.5 11.5h6v6M36.5 30.5v6h-6M17.5 36.5h-6v-6' fill='none' stroke='#3ef08e' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/>" +
			"<path d='M24 15.2a8.8 8.8 0 1 0 8.8 8.8a4 4 0 0 1-4.9-3.9a4 4 0 0 1-3.9-4.9z' fill='#f4f7ff'/><circle cx='20.4' cy='22' r='1.35' fill='#2b47c9'/><circle cx='23.4' cy='28.3' r='1.35' fill='#2b47c9'/><circle cx='27.8' cy='26.4' r='1.1' fill='#2b47c9'/>"],
		["privacy-ai-assessment.html", "Assessments",
			"<defs><linearGradient id='~a' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#3d6bff'/><stop offset='1' stop-color='#111c8c'/></linearGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M-2 10c9-7 17 5 26-1s15-7 26-3M-2 15c9-7 17 5 26-1s15-7 26-3M-2 20c9-7 17 5 26-1s15-7 26-3M-2 25c9-7 17 5 26-1s15-7 26-3' fill='none' stroke='#9db8ff' stroke-width='.8' opacity='.45'/>" +
			"<rect x='14.5' y='12.5' width='19' height='25.5' rx='3.2' fill='#ffffff'/><rect x='19.5' y='9.6' width='9' height='5.8' rx='1.8' fill='#c9d7ff' stroke='#1f3fc4' stroke-width='1.2'/>" +
			"<path d='M19.2 26.2l3.4 3.4l6.4-7.6' fill='none' stroke='#1f3fc4' stroke-width='2.9' stroke-linecap='round' stroke-linejoin='round'/>"],
		["notice-generators.html", "Notice Generators",
			"<defs><linearGradient id='~a' x1='1' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#3d6bff'/><stop offset='1' stop-color='#111c8c'/></linearGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M-2 30c9-7 17 5 26-1s15-7 26-3M-2 35c9-7 17 5 26-1s15-7 26-3M-2 40c9-7 17 5 26-1s15-7 26-3M-2 45c9-7 17 5 26-1s15-7 26-3' fill='none' stroke='#9db8ff' stroke-width='.8' opacity='.45'/>" +
			"<path d='M17.2 10.5h9.3l6.5 6.5v18.8a2.2 2.2 0 0 1-2.2 2.2H17.2a2.2 2.2 0 0 1-2.2-2.2V12.7a2.2 2.2 0 0 1 2.2-2.2z' fill='#ffffff'/><path d='M26.5 10.5v4.6a1.9 1.9 0 0 0 1.9 1.9H33z' fill='#b9caff'/>" +
			"<path d='M19 22.5h10M19 27.2h10M19 31.9h6' fill='none' stroke='#1f3fc4' stroke-width='2.2' stroke-linecap='round'/>"],
		["gdpr-readiness.html", "GDPR Readiness",
			"<defs><linearGradient id='~a' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#232c57'/><stop offset='1' stop-color='#0c1128'/></linearGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M12 15.5h24M12 21.2h24M12 26.9h24M12 32.6h24' fill='none' stroke='#39436b' stroke-width='3.4' stroke-linecap='round'/>" +
			"<path d='M12 15.5h21M12 32.6h17' fill='none' stroke='#a9d8a0' stroke-width='3.4' stroke-linecap='round'/><path d='M12 21.2h14' fill='none' stroke='#f3d98b' stroke-width='3.4' stroke-linecap='round'/><path d='M12 26.9h7.5' fill='none' stroke='#f2b078' stroke-width='3.4' stroke-linecap='round'/>"],
		["ai-act-digest.html", "AI Act Digest",
			"<defs><radialGradient id='~a' cx='.5' cy='.45' r='.7'><stop offset='0' stop-color='#63d2ff'/><stop offset='.55' stop-color='#1478ea'/><stop offset='1' stop-color='#08257f'/></radialGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M20 16.5v-5M24 16.5v-6M28 16.5v-5M20 31.5v5M24 31.5v6M28 31.5v5M16.5 20h-5M16.5 24h-6M16.5 28h-5M31.5 20h5M31.5 24h6M31.5 28h5' fill='none' stroke='#dffaff' stroke-width='1.5' stroke-linecap='round'/>" +
			"<rect x='16' y='16' width='16' height='16' rx='3.2' fill='#0b3fae' stroke='#eaffff' stroke-width='1.8'/>" +
			"<path d='M19.6 27.6l2.5-7.2l2.5 7.2M20.5 25.4h3.2M27.8 20.4v7.2' fill='none' stroke='#ffffff' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'/>"],
		["edpb-digest.html", "EDPB Digest",
			"<defs><radialGradient id='~a' cx='.5' cy='.4' r='.75'><stop offset='0' stop-color='#ffdf7e'/><stop offset='.55' stop-color='#f2a21a'/><stop offset='1' stop-color='#8a4b04'/></radialGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M17.6 10.5h8.9l6.5 6.5v18.4a2.6 2.6 0 0 1-2.6 2.6H17.6a2.6 2.6 0 0 1-2.6-2.6V13.1a2.6 2.6 0 0 1 2.6-2.6z' fill='#7a4303' fill-opacity='.55' stroke='#fff6d8' stroke-width='1.8' stroke-linejoin='round'/><path d='M26.5 10.5V17H33' fill='none' stroke='#fff6d8' stroke-width='1.8' stroke-linejoin='round'/>" +
			"<circle cx='24' cy='27.6' r='5.6' fill='none' stroke='#fff6d8' stroke-width='2' stroke-linecap='round' stroke-dasharray='0 2.932'/>"],
		["cookie-digest.html", "Cookie Digest",
			"<defs><radialGradient id='~a' cx='.5' cy='.4' r='.75'><stop offset='0' stop-color='#b9a0ff'/><stop offset='.55' stop-color='#6b3ff2'/><stop offset='1' stop-color='#22116e'/></radialGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M20 11.2a9.3 9.3 0 1 0 9.3 9.3a4.2 4.2 0 0 1-5.2-4.1a4.2 4.2 0 0 1-4.1-5.2z' fill='#3a1ea8' fill-opacity='.6' stroke='#f3edff' stroke-width='1.7' stroke-linejoin='round'/><circle cx='16.4' cy='18.2' r='1.3' fill='#f3edff'/><circle cx='18.6' cy='24.6' r='1.3' fill='#f3edff'/><circle cx='22.8' cy='21' r='1.1' fill='#f3edff'/>" +
			"<rect x='20' y='27.4' width='18' height='10' rx='5' fill='#ffffff'/><circle cx='33' cy='32.4' r='3.5' fill='#6b3ff2'/>"],
		["power-bi.html", "Fines Dashboard",
			"<defs><linearGradient id='~a' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#ffffff'/><stop offset='1' stop-color='#d6e6fb'/></linearGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M12.5 11.5v25' fill='none' stroke='#9aa7ba' stroke-width='1.1' stroke-linecap='round'/>" +
			"<path d='M14.6 14.4h21.4' fill='none' stroke='#118dff' stroke-width='3.6'/><path d='M14.6 19.2h16.4' fill='none' stroke='#118dff' stroke-width='3.6'/><path d='M14.6 24h13' fill='none' stroke='#118dff' stroke-width='3.6'/><path d='M14.6 28.8h9' fill='none' stroke='#118dff' stroke-width='3.6'/><path d='M14.6 33.6h5' fill='none' stroke='#118dff' stroke-width='3.6'/>"],
		["gdpr-fine-calculator.html", "Fine Calculator",
			"<defs><linearGradient id='~a' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#2496f5'/><stop offset='1' stop-color='#0a4a9e'/></linearGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M32.2 16.4a9.6 9.6 0 1 0 0 15.2M13.6 21.6h12.4M13.6 26.4h11' fill='none' stroke='#ffffff' stroke-width='3.1' stroke-linecap='round'/>"],
		["risk-matrix-original.html", "Risk Matrix",
			"<defs><linearGradient id='~a' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#34407a'/><stop offset='1' stop-color='#1b2348'/></linearGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M11 15h8M11 24h8' stroke='#c9a64f' stroke-width='8'/><path d='M20 15h17M29 24h8' stroke='#d04a6c' stroke-width='8'/><path d='M20 24h8M29 33h8' stroke='#c9a64f' stroke-width='8'/><path d='M11 33h17' stroke='#3aa496' stroke-width='8'/>" +
			"<path d='M19.5 10.5v27M28.5 10.5v27M10.5 19.5h27M10.5 28.5h27' fill='none' stroke='#1b2348' stroke-width='1.2'/><circle cx='33' cy='15' r='2.1' fill='#ffffff'/><circle cx='24' cy='24' r='2.1' fill='#ffffff'/>"],
		["office-day.html", "Office Day",
			"<defs><radialGradient id='~a' cx='.5' cy='.5' r='.6'><stop offset='0' stop-color='#34407f'/><stop offset='1' stop-color='#141a3f'/></radialGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M24 24L0 6v9zM24 24L10 0h9zM24 24L29 0h9zM24 24L48 8v9zM24 24L48 30v9zM24 24L0 28v9zM24 24L4 48h9zM24 24L36 48h9z' fill='#4a5bb0' opacity='.35'/>" +
			"<g transform='translate(24 27.5) scale(1.3) translate(-24 -25.5)'><path d='M10.8 44V23.2a13.2 13.2 0 0 1 26.4 0V44z' fill='#5a3aa6' stroke='#17112e' stroke-width='1.4' stroke-linejoin='round'/>" +
			"<path d='M15 48v-5.4c0-3 4-4.6 9-4.6s9 1.6 9 4.6V48z' fill='#3f4f9a' stroke='#17112e' stroke-width='1.4'/><path d='M20.6 33.5h6.8v5.2a3.4 3.4 0 0 1-6.8 0z' fill='#b9774c' stroke='#17112e' stroke-width='1.2'/>" +
			"<path d='M16.2 22.5c0-5.8 3.5-9 7.8-9s7.8 3.2 7.8 9v3.8c0 5.2-3.5 9-7.8 9s-7.8-3.8-7.8-9z' fill='#cf8e62' stroke='#17112e' stroke-width='1.4'/>" +
			"<path d='M24 11.2c-5.4 0-9.4 4.2-9.4 11.6c1.7-3.6 4.7-6.8 9.4-9.2c4.7 2.4 7.7 5.6 9.4 9.2c0-7.4-4-11.6-9.4-11.6z' fill='#5a3aa6' stroke='#17112e' stroke-width='1.2' stroke-linejoin='round'/><path d='M18.6 14.2c2.8-2.4 7-2.6 9.8-.8' fill='none' stroke='#b49bff' stroke-width='1.3' stroke-linecap='round'/>" +
			"<circle cx='20.3' cy='25.3' r='1.1' fill='#5c0f2e'/><circle cx='27.7' cy='25.3' r='1.1' fill='#5c0f2e'/>" +
			"<path d='M13.4 22.8h21.2l-1 3.8c-.4 1.6-1.6 2.5-3.2 2.5h-2.6c-1.4 0-2.5-.8-3-2.1l-.8-2-.8 2c-.5 1.3-1.6 2.1-3 2.1h-2.6c-1.6 0-2.8-.9-3.2-2.5z' fill='#ff5c7c' fill-opacity='.78' stroke='#ff9db0' stroke-width='1.1' stroke-linejoin='round'/>" +
			"<path d='M21.4 31.2c1.7 1.2 3.5 1.2 5.2 0' fill='none' stroke='#17112e' stroke-width='1.3' stroke-linecap='round'/></g>"],
		["my-asteroids-game.html", "Asteroids",
			"<defs><radialGradient id='~a' cx='.5' cy='.5' r='.7'><stop offset='0' stop-color='#151a3c'/><stop offset='1' stop-color='#020308'/></radialGradient></defs><rect width='48' height='48' fill='url(#~a)'/>" +
			"<path d='M18 8h.01M41 26h.01M8 27h.01M29 41h.01M21 15h.01M11 38h.01M27 31h.01' fill='none' stroke='#ffffff' stroke-width='1.1' stroke-linecap='round' opacity='.8'/>" +
			"<circle cx='35' cy='14' r='7.6' fill='#5c14de'/><circle cx='10.5' cy='17' r='4.2' fill='#5c14de'/><circle cx='36.5' cy='36' r='4.8' fill='#5c14de'/>" +
			"<circle cx='27.8' cy='21.6' r='1.3' fill='#ff3b3b'/>" +
			"<path d='M25.5 23.5L20.2 38L18.2 31.2L11 29.2z' fill='#0a0d22' stroke='#ffffff' stroke-width='1.7' stroke-linejoin='round'/>"]
	];
	var NS = "http://www.w3.org/2000/svg";
	var LEFT = "M15 5l-7 7l7 7", RIGHT = "M9 5l7 7l-7 7", DOWN = "M5 9l7 7l7-7";

	function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
	function svgEl(tag, attrs) { var e = document.createElementNS(NS, tag), k; for (k in attrs) e.setAttribute(k, attrs[k]); return e; }
	function arrow(d) { var s = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" }); s.appendChild(svgEl("path", { d: d })); return s; }
	function button(cls, label, d) { var b = el("button", cls); b.type = "button"; b.setAttribute("aria-label", label); b.title = label; b.appendChild(arrow(d)); return b; }
	/* the drawing of one app, with its ids made unique */
	function icon(drawing, n) {
		var s = svgEl("svg", { viewBox: "0 0 48 48", "aria-hidden": "true", focusable: "false" });
		s.innerHTML = drawing.replace(/~/g, "ha" + n);
		return s;
	}

	var root = el("div", "ha-strip"); root.id = "ha";
	var panel = el("nav", "ha-panel"); panel.id = "ha-panel"; panel.setAttribute("aria-label", "Apps");
	var ctl = el("div", "ha-ctl");
	var more = button("ha-arrow ha-more", "Show the names of the apps", LEFT), less = button("ha-arrow ha-less", "Hide the apps", RIGHT);
	ctl.appendChild(more); ctl.appendChild(less); panel.appendChild(ctl);
	var grid = el("ul", "ha-grid");
	APPS.forEach(function (a, n) {
		var li = el("li"), link = el("a", "ha-app"), box = el("span", "ha-ico");
		link.href = a[0]; link.setAttribute("aria-label", a[1]); box.appendChild(icon(a[2], n)); link.appendChild(box); link.appendChild(el("span", "ha-name", a[1]));
		li.appendChild(link); grid.appendChild(li);
	});
	var view = el("div", "ha-view"); view.appendChild(grid); panel.appendChild(view);
	/* shown only while the icons scroll: the arrow under them and the slim bar beside them */
	var down = button("ha-arrow ha-down", "Show more apps", DOWN); down.hidden = true; panel.appendChild(down);
	var bar = el("span", "ha-bar"), thumb = el("i"); bar.hidden = true; bar.setAttribute("aria-hidden", "true"); bar.appendChild(thumb); panel.appendChild(bar);
	root.appendChild(panel);
	var tab = button("ha-tab", "Show the apps", LEFT); tab.setAttribute("aria-controls", "ha-panel");
	root.appendChild(tab);
	document.body.insertBefore(root, document.body.firstChild);

	var phone = window.matchMedia("(max-width: 736px)"), upright = window.matchMedia("(orientation: portrait)");
	var state = "strip", pitch = 46, atEnd = null, calm = window.matchMedia("(prefers-reduced-motion: reduce)");

	/* the room between the bar at the top and the Ask button at the bottom, and how the icons fit into it */
	function place() {
		var top = 12, bottom = 112, box, r, room, n = APPS.length, most = phone.matches && upright.matches ? 1 : 2, cols, rows, head, need, over;
		box = document.getElementById("mobile-nav");
		if (box && box.offsetHeight) { r = box.getBoundingClientRect(); top = Math.max(top, r.bottom + 10); }
		box = document.getElementById("sidebar");
		if (box && window.matchMedia("(min-width: 737px) and (max-width: 1280px)").matches) top = Math.max(top, box.getBoundingClientRect().bottom + 10);
		room = Math.max(170, window.innerHeight - top - bottom);
		pitch = (grid.firstChild ? grid.firstChild.offsetHeight : 40) + 6; head = ctl.offsetHeight + 5 + 18;
		for (cols = 1; cols <= most; cols++) { rows = Math.ceil(n / cols); need = rows * pitch + head; if (need <= room) break; }
		if (cols > most) cols = most;
		over = need > room;
		root.style.setProperty("--ha-cols", String(cols));
		panel.classList.toggle("ha-scroll", over);
		down.hidden = !over;
		view.style.maxHeight = over ? Math.max(90, Math.round(room - head - 28)) + "px" : "";
		if (!over) view.scrollTop = 0;
		root.style.top = Math.round(top + Math.max(0, (room - Math.min(room, panel.offsetHeight)) / 2)) + "px";
		hint();
		reserve();
	}

	/* the page's column for the panel: the strip's width while it shows, nothing once it has slid out */
	var page = document.documentElement, stripW = 0, release = 0;
	function reserve() {
		var w;
		clearTimeout(release);
		if (state === "hidden") {
			if (!page.classList.contains("ha-room")) return;
			release = setTimeout(function () { keep(function () { page.classList.remove("ha-room"); }); }, calm.matches ? 0 : 280);
			return;
		}
		if (state === "strip") stripW = panel.offsetWidth;
		if (!stripW) return;
		w = stripW + "px";
		if (page.classList.contains("ha-room") && page.style.getPropertyValue("--ha-room") === w) return;
		keep(function () { page.style.setProperty("--ha-room", w); page.classList.add("ha-room"); });
	}

	/* the reading place: what is in the middle of the screen, over the text column, stays at the same height
	   while the page changes under it. At the top of the page nothing needs holding. */
	function keep(change) {
		var at = window.pageYOffset > 0 ? spot(Math.round((window.innerWidth - stripW) * 0.6), Math.round(window.innerHeight / 2)) : null, was = at ? at() : null, now;
		page.style.overflowAnchor = "none";
		change();
		if (was !== null && (now = at()) !== null && Math.abs(now - was) > 0.5) window.scrollBy(0, now - was);
		window.requestAnimationFrame(function () { page.style.overflowAnchor = ""; });
	}
	/* what is at a point of the screen, as a function that gives its top: the letter there if there is one, else
	   the element; nothing that belongs to the panel or that is fixed on the screen */
	function spot(x, y) {
		var r = null, c, n, o, one, e, b;
		try {
			if (document.caretRangeFromPoint) r = document.caretRangeFromPoint(x, y);
			else if (document.caretPositionFromPoint && (c = document.caretPositionFromPoint(x, y))) { r = document.createRange(); r.setStart(c.offsetNode, c.offset); }
		} catch (err) { r = null; }
		if (r && (n = r.startContainer) && n.nodeType === 3 && n.length && !root.contains(n)) {
			o = Math.min(r.startOffset, n.length - 1); one = document.createRange(); one.setStart(n, o); one.setEnd(n, o + 1);
			b = one.getClientRects()[0];
			if (b && Math.abs(b.top + b.height / 2 - y) < 40) return function () { var q = one.getClientRects()[0]; return q ? q.top : null; };
		}
		e = document.elementFromPoint(x, y);
		if (!e || root.contains(e) || e === document.body || e === page) return null;
		for (b = e; b && b !== document.body; b = b.parentElement) if (window.getComputedStyle(b).position === "fixed") return null;
		return function () { return e.getBoundingClientRect().top; };
	}

	/* while the icons scroll: the slim bar, and the arrow that points down until the end is reached */
	function hint() {
		var sh = view.scrollHeight, ch = view.clientHeight, st = view.scrollTop, on = panel.classList.contains("ha-scroll") && sh > ch + 1, th, end, label;
		bar.hidden = !on;
		if (!on) { atEnd = null; panel.classList.remove("ha-end"); return; }
		th = Math.max(16, Math.round(ch * ch / sh));
		bar.style.top = view.offsetTop + "px"; bar.style.height = ch + "px";
		thumb.style.height = th + "px"; thumb.style.transform = "translateY(" + Math.round((ch - th) * st / (sh - ch)) + "px)";
		end = st >= sh - ch - 2;
		if (end === atEnd) return;
		atEnd = end; label = end ? "Back to the first apps" : "Show more apps";
		panel.classList.toggle("ha-end", end); down.setAttribute("aria-label", label); down.title = label;
	}
	var still = 0;
	view.addEventListener("scroll", function () {
		hint(); bar.classList.add("ha-live"); clearTimeout(still);
		still = setTimeout(function () { bar.classList.remove("ha-live"); }, 700);
	}, { passive: true });
	down.addEventListener("click", function () {
		var how = calm.matches ? "auto" : "smooth", to = atEnd ? 0 : view.scrollTop + Math.max(pitch, view.clientHeight - pitch);
		if (view.scrollTo) { try { view.scrollTo({ top: to, behavior: how }); return; } catch (e) {} }
		view.scrollTop = to;
	});

	function set(next) {
		if (next === "full" && phone.matches) next = "strip";
		state = next;
		root.className = "ha-" + state;
		more.hidden = state !== "strip" || phone.matches;
		less.setAttribute("aria-label", state === "full" ? "Show the icons only" : "Hide the apps"); less.title = less.getAttribute("aria-label");
		tab.setAttribute("aria-expanded", state === "hidden" ? "false" : "true");
		tab.tabIndex = state === "hidden" ? 0 : -1;
		place();
	}
	function open() { set(state === "hidden" ? "strip" : "full"); }
	function close() { set(state === "full" ? "strip" : "hidden"); }

	more.addEventListener("click", function () { open(); less.focus(); });
	less.addEventListener("click", function () { var was = state; close(); if (was === "strip") tab.focus(); });
	tab.addEventListener("click", function () { open(); less.focus(); });
	document.addEventListener("keydown", function (e) { if ((e.key === "Escape" || e.key === "Esc") && state !== "hidden" && root.contains(document.activeElement)) { set("hidden"); tab.focus(); } });

	/* a swipe: to the right on the panel closes a step, to the left on the tab opens */
	function swipe(node, onLeft, onRight) {
		var x0 = null, y0 = 0;
		node.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
		node.addEventListener("touchend", function (e) {
			if (x0 === null) return;
			var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
			if (Math.abs(dx) < 28 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
			if (dx > 0) { if (onRight) { onRight(); e.preventDefault(); } } else if (onLeft) { onLeft(); e.preventDefault(); }
		});
	}
	swipe(panel, null, close);
	swipe(tab, open, null);

	window.addEventListener("resize", function () { set(state); });
	if (phone.addEventListener) phone.addEventListener("change", function () { set(state); });

	/* main.js builds the phone's bar on DOMContentLoaded; fonts and the Ask button come later still */
	set("strip");
	document.addEventListener("DOMContentLoaded", function () { setTimeout(place, 0); });
	window.addEventListener("load", place);
	if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
})();
