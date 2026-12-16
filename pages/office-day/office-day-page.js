/*
	Office Day, the page around the game. The game's Full button posts a
	message from the frame; this gives the frame the whole window and takes
	it back. It also keeps the site's corner buttons off the game. Nothing is
	stored or sent.
*/
(function () {

	var wrap = document.getElementById('od-frame-wrap');
	var frame = document.getElementById('od-frame');
	if (!wrap || !frame) return;

	function set(on, tell) {
		wrap.classList.toggle('filled', on);
		document.documentElement.classList.toggle('od-filled', on);
		if (tell) {
			try { frame.contentWindow.postMessage({ officeDay: on ? 'fill' : 'small' }, location.origin); } catch (e) { /* frame not ready */ }
		}
		try { frame.focus(); } catch (e) { /* old browsers */ }
	}

	window.addEventListener('message', function (event) {
		if (event.source !== frame.contentWindow || event.origin !== location.origin || !event.data) return;
		if (event.data.officeDay === 'fill') set(true, false);
		else if (event.data.officeDay === 'small') set(false, false);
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
		if ((event.key === 'Escape' || event.key === 'Esc') && wrap.classList.contains('filled')) set(false, true);
	});

})();
