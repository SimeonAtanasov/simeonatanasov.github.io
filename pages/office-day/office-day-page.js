/*
	Office Day, the page around the game.

	On a computer the game is played in its frame. Its Full button posts a
	message from the frame; this gives the frame the whole window and takes it
	back (Small, or Escape).

	On a phone the frame is too small to play in, so this script puts a cover
	with a Play button in its place. Play gives the game the whole screen: the
	browser's own full screen where a page may have it (Android), the whole
	window where it may not (an iPhone). The game then shows an Exit button.
	Exit, or leaving the browser's full screen in any other way, brings this
	page back, and the game waits where it was.

	It also keeps the site's corner buttons off the game. Nothing is stored or sent.
*/
(function () {

	var wrap = document.getElementById('od-frame-wrap');
	var frame = document.getElementById('od-frame');
	if (!wrap || !frame) return;
	var cover = document.getElementById('od-cover');
	var play = document.getElementById('od-play');
	var exit = document.getElementById('od-exit');
	var root = document.documentElement;

	var phone = false;	/* the phone way is on: cover, Play, Exit */
	var real = false;	/* the browser's own full screen is showing the game */
	var played = false;	/* Play has been used on this visit */

	function isFilled() { return wrap.classList.contains('filled'); }

	/* Tells the game how it is shown. With phone: true it shows Exit in place of Full, and stands still under the cover. */
	function tell() {
		try { frame.contentWindow.postMessage({ officeDay: isFilled() ? 'fill' : 'small', phone: phone }, location.origin); } catch (e) { /* frame not ready */ }
	}

	function set(on, say) {
		wrap.classList.toggle('filled', on);
		root.classList.toggle('od-filled', on);
		if (say) tell();
		try { frame.focus(); } catch (e) { /* old browsers */ }
	}

	/* ---------- The phone ---------- */

	/* A phone: the finger is the pointer and one side of the window is short. A tablet keeps the frame.
	   The page sets the class with the same test in a line of its own, before it is drawn. */
	var query = (cover && play && exit && window.matchMedia) ? window.matchMedia('(pointer: coarse) and (max-width: 600px), (pointer: coarse) and (max-height: 600px)') : null;

	function paintCover() {
		cover.hidden = !phone || isFilled();
		play.textContent = played ? 'Back to the game' : 'Play';
	}

	function usePhone(on) {
		phone = on;
		root.classList.toggle('od-phone', on);
		paintCover();
		if (!on) exit.hidden = true;
		tell();
	}

	function fullNow() { return document.fullscreenElement || document.webkitFullscreenElement || null; }

	/* The browser's own full screen. It needs the tap that Play has just been given. Where it is refused or
	   missing nothing is lost: the frame has the whole window either way. */
	function askFull() {
		try {
			var p = null;
			if (wrap.requestFullscreen) p = wrap.requestFullscreen({ navigationUI: 'hide' });
			else if (wrap.webkitRequestFullscreen) wrap.webkitRequestFullscreen();
			if (p && p.catch) p.catch(function () { /* refused */ });
		} catch (e) { /* no full screen here */ }
	}

	function endFull() {
		if (!fullNow()) return;
		try {
			var p = null;
			if (document.exitFullscreen) p = document.exitFullscreen();
			else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
			if (p && p.catch) p.catch(function () { /* already left */ });
		} catch (e) { /* already left */ }
	}

	function enter() {
		if (!phone || isFilled()) return;
		played = true;
		exit.hidden = false;	/* this page's own Exit, until the game says that it shows one */
		set(true, true);
		paintCover();
		askFull();
	}

	function leave() {
		real = false;
		endFull();
		set(false, false);
		exit.hidden = true;
		usePhone(query.matches);
		if (phone) { try { cover.focus({ preventScroll: true }); } catch (e) { /* old browsers */ } }
	}

	/* Left the browser's full screen by its own way out (the back gesture, Escape): that is Exit too. */
	function onFull() {
		if (fullNow() === wrap) { real = true; return; }
		if (real) { real = false; if (phone && isFilled()) leave(); }
	}

	function press(el, fn) {
		el.addEventListener('click', fn);
		el.addEventListener('keydown', function (event) {
			if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') { event.preventDefault(); fn(); }
		});
	}

	if (query) {
		press(cover, enter);
		press(exit, leave);
		document.addEventListener('fullscreenchange', onFull);
		document.addEventListener('webkitfullscreenchange', onFull);
		var onQuery = function () { if (!isFilled()) usePhone(query.matches); };
		if (query.addEventListener) query.addEventListener('change', onQuery);
		else if (query.addListener) query.addListener(onQuery);
		usePhone(query.matches);
	}

	/* ---------- Messages from the game ---------- */

	window.addEventListener('message', function (event) {
		if (event.source !== frame.contentWindow || event.origin !== location.origin || !event.data) return;
		var what = event.data.officeDay;
		if (what === 'ready') tell();	/* the game has just started and asks how it is shown */
		else if (what === 'shown') { if (exit) exit.hidden = true; }	/* the game shows its own Exit */
		else if (what === 'small') { if (phone) leave(); else set(false, false); }
		else if (what === 'fill') { if (!phone) set(true, false); }
	});

	/* The site's Ask and Top buttons sit in the corner where the game has its
	   Jump button. While one of them lies over the game it is hidden; it comes
	   back as soon as the game scrolls out from under it. An open Ask panel is
	   left alone. Both buttons are added to the page late, so look each time. */
	function clearCorner() {
		var f = wrap.getBoundingClientRect();
		var list = document.querySelectorAll('.sa-launch, .site-top');
		for (var i = 0; i < list.length; i++) {
			var b = list[i];
			if (b.hidden || b.classList.contains('is-open')) { b.classList.remove('od-aside'); continue; }
			var r = b.getBoundingClientRect();
			var over = r.width > 0 && r.left < f.right && r.right > f.left && r.top < f.bottom && r.bottom > f.top;
			b.classList.toggle('od-aside', over);
		}
	}
	var pending = false;
	function later() {
		if (pending) return;
		pending = true;
		setTimeout(function () { pending = false; clearCorner(); }, 120);
	}
	window.addEventListener('scroll', later, { passive: true });
	window.addEventListener('resize', later);
	window.addEventListener('load', function () { setTimeout(clearCorner, 600); setTimeout(clearCorner, 2500); });
	document.addEventListener('click', later, true);
	later();

	document.addEventListener('keydown', function (event) {
		if ((event.key === 'Escape' || event.key === 'Esc') && isFilled()) { if (phone) leave(); else set(false, true); }
	});

})();
