/* ============================================================
   English Master Academy — محرك العرض الاحترافي (Deck)
   تنقّل بالأسهم (RTL: ← التالي، → السابق)، النقاط، ملء الشاشة،
   طباعة PDF، تمرير باللمس، ومزامنة الشريحة مع عنوان الصفحة.
   ============================================================ */
(function () {
  'use strict';

  var deck = document.getElementById('deck');
  if (!deck) return;
  var slides = Array.prototype.slice.call(deck.querySelectorAll('.slide'));
  var total = slides.length;
  if (!total) return;

  var slidesBox = document.getElementById('slides');
  var dotsBox = document.getElementById('deckDots');
  var progress = document.getElementById('deckProgress');
  var count = document.getElementById('deckCount');
  var btnPrev = document.getElementById('deckPrev');
  var btnNext = document.getElementById('deckNext');
  var btnFs = document.getElementById('deckFs');
  var btnPrint = document.getElementById('deckPrint');

  var cur = 0;
  var dots = [];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(n) { return Math.max(0, Math.min(total - 1, n)); }
  function fromHash() {
    var m = String(location.hash || '').match(/^#(\d+)$/);
    if (!m) return 0;
    var n = parseInt(m[1], 10) - 1;
    return (isFinite(n) && n >= 0 && n < total) ? n : 0;
  }

  slides.forEach(function (s, i) {
    var title = s.getAttribute('data-title') || ('شريحة ' + (i + 1));
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'الشريحة ' + (i + 1) + ': ' + title);
    b.title = (i + 1) + ' — ' + title;
    b.addEventListener('click', function () { go(i); });
    if (dotsBox) dotsBox.appendChild(b);
    dots.push(b);
  });

  function sync(scrollTop) {
    slides.forEach(function (s, i) {
      var on = i === cur;
      s.classList.toggle('active', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      if (on) s.scrollTop = 0;
    });
    dots.forEach(function (d, i) {
      d.classList.toggle('on', i === cur);
      if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
    if (progress) progress.style.width = ((cur + 1) / total * 100).toFixed(3) + '%';
    if (count) count.textContent = pad(cur + 1) + ' / ' + pad(total);
    if (btnPrev) btnPrev.disabled = cur === 0;
    if (btnNext) btnNext.disabled = cur === total - 1;
    deck.setAttribute('data-slide', String(cur + 1));
    if (scrollTop && window.scrollY) { try { window.scrollTo(0, 0); } catch (e) {} }
  }

  function setHash() {
    try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) { /* file:// or sandboxed */ }
  }

  function go(i, opts) {
    var n = clamp(i);
    if (n === cur && !(opts && opts.force)) return;
    cur = n;
    sync(true);
    setHash();
  }

  /* ---------- fullscreen ---------- */
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function syncFs() {
    if (!btnFs) return;
    var on = !!fsEl();
    btnFs.classList.toggle('is-on', on);
    btnFs.setAttribute('aria-label', on ? 'إنهاء ملء الشاشة' : 'ملء الشاشة');
    btnFs.setAttribute('aria-pressed', on ? 'true' : 'false');
    btnFs.title = (on ? 'إنهاء ملء الشاشة' : 'ملء الشاشة') + ' (F)';
  }
  function toggleFs() {
    try {
      if (fsEl()) {
        var ex = document.exitFullscreen || document.webkitExitFullscreen;
        if (ex) { var p = ex.call(document); if (p && typeof p.catch === 'function') p.catch(function () {}); }
      } else {
        var el = document.documentElement;
        var rq = el.requestFullscreen || el.webkitRequestFullscreen;
        if (rq) { var q = rq.call(el); if (q && typeof q.catch === 'function') q.catch(function () {}); }
      }
    } catch (e) { /* fullscreen not available */ }
  }
  document.addEventListener('fullscreenchange', syncFs);
  document.addEventListener('webkitfullscreenchange', syncFs);

  /* ---------- print ---------- */
  function doPrint() {
    try { window.print(); } catch (e) { /* ignore */ }
  }

  /* ---------- buttons ---------- */
  if (btnPrev) btnPrev.addEventListener('click', function () { go(cur - 1); });
  if (btnNext) btnNext.addEventListener('click', function () { go(cur + 1); });
  if (btnFs) btnFs.addEventListener('click', toggleFs);
  if (btnPrint) btnPrint.addEventListener('click', doPrint);

  /* ---------- keyboard (RTL: ArrowLeft = next, ArrowRight = prev) ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    var tag = t && t.tagName ? String(t.tagName).toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) return;
    var k = e.key;
    if ((k === ' ' || k === 'Spacebar' || k === 'Enter') && (tag === 'button' || tag === 'a')) return;
    if (k === 'ArrowLeft' || k === 'PageDown' || k === ' ' || k === 'Spacebar') { e.preventDefault(); go(cur + 1); }
    else if (k === 'ArrowRight' || k === 'PageUp') { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(total - 1); }
    else if (k === 'f' || k === 'F' || e.code === 'KeyF') { e.preventDefault(); toggleFs(); }
    else if (k === 'p' || k === 'P' || e.code === 'KeyP') { e.preventDefault(); doPrint(); }
  });

  /* ---------- touch swipe ---------- */
  if (slidesBox) {
    var tx = 0, ty = 0, tracking = false;
    slidesBox.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      tracking = true; tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, { passive: true });
    slidesBox.addEventListener('touchend', function (e) {
      if (!tracking) return;
      tracking = false;
      var p = e.changedTouches && e.changedTouches[0];
      if (!p) return;
      var dx = p.clientX - tx, dy = p.clientY - ty;
      if (Math.abs(dx) < 64 || Math.abs(dy) > 56) return;
      if (dx < 0) go(cur + 1); else go(cur - 1);
    }, { passive: true });
  }

  /* ---------- hash sync (deep links مثل presentation.html#4) ---------- */
  window.addEventListener('hashchange', function () {
    var n = fromHash();
    if (n !== cur) { cur = n; sync(true); }
  });

  cur = fromHash();
  sync(false);
  syncFs();
})();
