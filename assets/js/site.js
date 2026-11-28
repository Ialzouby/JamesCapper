(function () {
  // mobile menu
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  });

  var gallery = document.querySelector('.gallery');
  if (!gallery) return;
  var tiles = [].slice.call(gallery.querySelectorAll('.tile'));

  // filters
  var chips = [].slice.call(document.querySelectorAll('.chip[data-filter]'));
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip); });
      tiles.forEach(function (t) { t.hidden = f !== 'all' && t.dataset.kind !== f; });
    });
  });

  // lightbox
  var lb = document.createElement('div');
  lb.className = 'lb'; lb.hidden = true;
  lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Image viewer');
  lb.innerHTML =
    '<div class="lb-bar"><span class="lb-meta"></span><button class="lb-close">Close ✕</button></div>' +
    '<div class="lb-stage"><img alt=""></div>' +
    '<div class="lb-foot"><span class="lb-title"></span><span class="lb-count"></span>' +
    '<span class="lb-nav"><button class="lb-prev">← Prev</button><button class="lb-next">Next →</button></span></div>';
  document.body.appendChild(lb);
  var img = lb.querySelector('img'), list = [], at = 0, opener = null;

  function show(i) {
    at = (i + list.length) % list.length;
    var a = list[at];
    img.src = a.getAttribute('href');
    img.alt = a.querySelector('img').alt;
    lb.querySelector('.lb-title').textContent = a.dataset.title;
    lb.querySelector('.lb-meta').textContent = a.dataset.meta;
    lb.querySelector('.lb-count').textContent = (at + 1) + ' / ' + list.length;
    var n = list[(at + 1) % list.length];
    if (n) new Image().src = n.getAttribute('href');
  }
  function open(a) {
    list = tiles.filter(function (t) { return !t.hidden; }).map(function (t) { return t.querySelector('a'); });
    opener = a; lb.hidden = false; document.body.style.overflow = 'hidden';
    show(list.indexOf(a)); lb.querySelector('.lb-close').focus();
  }
  function close() {
    lb.hidden = true; document.body.style.overflow = ''; img.removeAttribute('src');
    if (opener) opener.focus();
  }
  gallery.addEventListener('click', function (e) {
    var a = e.target.closest('.tile a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); open(a);
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(at - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(at + 1); });
  lb.querySelector('.lb-stage').addEventListener('click', function (e) { if (e.target !== img) close(); else show(at + 1); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(at - 1);
    else if (e.key === 'ArrowRight') show(at + 1);
    else if (e.key === 'Tab') { // keep focus inside the viewer
      var f = lb.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });
})();
