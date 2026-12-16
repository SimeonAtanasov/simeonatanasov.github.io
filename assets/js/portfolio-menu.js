/*
	Portfolio flyout submenu (sidebar nav)

	The sidebar is a fixed, vertically-scrollable column (#sidebar has
	overflow-y:auto). Per the CSS spec, when overflow-y is anything other
	than visible, overflow-x:visible is instead computed as auto - so the
	submenu was always clipped at the sidebar's edge no matter what
	overflow-x was set to. There's no way to make it truly escape while it
	stays a DOM descendant of #sidebar.

	The fix: move the submenu out to <body> and float it with
	position:fixed, using coordinates computed from the sidebar/trigger's
	own bounding boxes. This runs in two layouts:

	  - Wide desktop (>=1281px): #sidebar is the fixed left column. The
	    menu floats to the right of the sidebar, aligned with the
	    Portfolio row.
	  - Medium / tablet (737px-1280px): #sidebar collapses into a
	    horizontal top bar. The menu instead drops down below the
	    Portfolio item, like an ordinary nav dropdown.

	Below 737px the sidebar is hidden entirely (see main.css) in favor of
	whatever mobile nav the theme falls back to, so the flyout stays off
	there too - untouched, per the existing responsive behavior.

	The list is longer than a laptop screen is tall, so it never grows past
	the bottom of the viewport: what does not fit scrolls inside the menu.
	Each group heading (Privacy, AI, Cookie Compliance, Other) is turned
	into a button with a plus or minus mark that folds and unfolds the
	entries under it. Every group starts open, and the state lives in
	memory only: nothing is stored on the device.
*/
(function () {

	document.addEventListener('DOMContentLoaded', function () {

		var sidebar = document.getElementById('sidebar');
		var menuItem = sidebar ? sidebar.querySelector('.portfolio-menu') : null;
		var submenu = menuItem ? menuItem.querySelector('.portfolio-submenu') : null;

		if (!sidebar || !menuItem || !submenu) return;

		var trigger = menuItem.querySelector('a');
		var wideMql = window.matchMedia('(min-width: 1281px)');
		var mediumMql = window.matchMedia('(min-width: 737px) and (max-width: 1280px)');
		var hideTimer = null;
		var EDGE = 16;        // gap kept between the menu and the viewport edge
		var MIN_HEIGHT = 160; // never squeeze the menu below this

		// Detach so the sidebar's own overflow box can no longer clip it.
		document.body.appendChild(submenu);

		// Turn each group heading into a button that folds and unfolds the
		// entries listed under it, up to the next heading. Without this script
		// the headings stay plain text and every entry stays visible.
		(function () {
			var group = null;
			Array.prototype.slice.call(submenu.children).forEach(function (li) {
				if (li.classList.contains('portfolio-group')) {
					group = { heading: li, members: [] };
					wireGroup(group);
				} else if (group) {
					group.members.push(li);
				}
			});
		})();

		function wireGroup(group) {
			var button = document.createElement('button');
			button.type = 'button';
			button.className = 'portfolio-group-toggle';
			button.setAttribute('aria-expanded', 'true');

			var label = document.createElement('span');
			label.className = 'portfolio-group-label';
			label.textContent = group.heading.textContent.trim();
			button.appendChild(label);

			var mark = document.createElement('span');
			mark.className = 'portfolio-group-mark';
			mark.setAttribute('aria-hidden', 'true');
			button.appendChild(mark);

			group.heading.textContent = '';
			group.heading.classList.add('has-toggle');
			group.heading.appendChild(button);

			button.addEventListener('click', function () {
				var open = button.getAttribute('aria-expanded') !== 'true';
				button.setAttribute('aria-expanded', String(open));
				group.members.forEach(function (li) {
					li.classList.toggle('is-folded', !open);
				});
				capHeight();
			});
		}

		// Keep the menu inside the viewport from wherever its top edge is;
		// what does not fit scrolls inside the menu.
		function capHeight() {
			var top = submenu.getBoundingClientRect().top;
			var room = Math.round(window.innerHeight - top - EDGE);
			submenu.style.maxHeight = Math.max(MIN_HEIGHT, room) + 'px';
		}

		function activeMode() {
			if (wideMql.matches) return 'wide';
			if (mediumMql.matches) return 'medium';
			return null;
		}

		function positionSubmenu(mode) {
			var menuRect = menuItem.getBoundingClientRect();

			if (mode === 'medium') {
				// Drop down below the trigger, like a standard nav dropdown.
				var left = Math.round(menuRect.left);
				var maxLeft = window.innerWidth - submenu.offsetWidth - 16;
				if (left > maxLeft) left = Math.max(16, maxLeft);
				submenu.style.left = left + 'px';
				submenu.style.top = Math.round(menuRect.bottom) + 'px';
				capHeight();
				return;
			}

			// Wide desktop: float to the right of the sidebar, level with
			// the trigger row (clamped so it never runs off the bottom).
			submenu.style.maxHeight = Math.max(MIN_HEIGHT, window.innerHeight - 2 * EDGE) + 'px';
			var sidebarRect = sidebar.getBoundingClientRect();
			submenu.style.left = Math.round(sidebarRect.right) + 'px';

			var top = Math.round(menuRect.top);
			var maxTop = window.innerHeight - submenu.offsetHeight - 16;
			if (top > maxTop) top = Math.max(16, maxTop);
			submenu.style.top = top + 'px';
		}

		function show() {
			var mode = activeMode();
			if (!mode) return;
			clearTimeout(hideTimer);
			// Already open: leave it where it is, so it does not jump under the
			// pointer after a group was folded or unfolded.
			if (submenu.classList.contains('is-active')) return;
			submenu.classList.add('is-active');
			positionSubmenu(mode);
			submenu.scrollTop = 0;
		}

		function scheduleHide() {
			clearTimeout(hideTimer);
			hideTimer = setTimeout(function () {
				submenu.classList.remove('is-active');
			}, 200);
		}

		function hideIfFocusLeft() {
			// Runs after the browser has moved focus, so document.activeElement
			// reflects where focus actually landed.
			setTimeout(function () {
				// The pointer is still on the menu: a click there can drop focus
				// in browsers that do not focus a button on click.
				if (submenu.matches(':hover') || menuItem.matches(':hover')) return;
				var active = document.activeElement;
				if (!menuItem.contains(active) && !submenu.contains(active)) {
					submenu.classList.remove('is-active');
				}
			}, 0);
		}

		menuItem.addEventListener('mouseenter', show);
		menuItem.addEventListener('mouseleave', scheduleHide);
		submenu.addEventListener('mouseenter', show);
		submenu.addEventListener('mouseleave', scheduleHide);

		if (trigger) trigger.addEventListener('focus', show);
		menuItem.addEventListener('focusout', hideIfFocusLeft);
		submenu.addEventListener('focusout', hideIfFocusLeft);

		window.addEventListener('resize', function () {
			var mode = activeMode();
			if (!mode) {
				submenu.classList.remove('is-active');
			} else if (submenu.classList.contains('is-active')) {
				positionSubmenu(mode);
			}
		});

	});

})();
