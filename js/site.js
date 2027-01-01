/* İpekyolu Media — etkileşimler. Veri saklamaz, üçüncü taraf izleme yok. */
function ipkInit() {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* Header */
  var top = document.getElementById('top');
  var onScroll = function () { top.classList.toggle('is-s', window.scrollY > 24); };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  var tg = document.querySelector('.nav__toggle'), menu = document.getElementById('menu');
  function setMenu(open) { tg.setAttribute('aria-expanded', String(open)); menu.classList.toggle('is-o', open); }
  tg.addEventListener('click', function () { setMenu(tg.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* Reveal */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) {
          var sib = Array.prototype.indexOf.call(en.target.parentNode.children, en.target);
          en.target.style.transitionDelay = Math.min(sib, 5) * 70 + 'ms';
          en.target.classList.add('is-v'); io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('is-v'); }); }

  /* Deck */
  var deck = document.getElementById('deck');
  var cards = Array.prototype.slice.call(deck.querySelectorAll('.card'));
  var n = cards.length, cur = 0, timer = null, DUR = 4200;
  var dots = document.getElementById('dk-dots');
  deck.style.setProperty('--dur', DUR + 'ms');
  dots.style.setProperty('--dur', DUR + 'ms');
  cards.forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', (i + 1) + '. kart: ' + c.getAttribute('aria-label'));
    b.addEventListener('click', function () { go(i, i < cur ? -1 : 1); restart(); });
    dots.appendChild(b);
  });
  var dotBtns = dots.querySelectorAll('button');

  function layout() {
    cards.forEach(function (c, i) {
      var p = (i - cur + n) % n;
      c.dataset.p = p;
      c.setAttribute('aria-hidden', p === 0 ? 'false' : 'true');
    });
    dotBtns.forEach(function (b, i) {
      b.setAttribute('aria-selected', 'false');
      if (i === cur) { void b.offsetWidth; b.setAttribute('aria-selected', 'true'); }
    });
  }
  function go(to, dir) {
    if (to === cur) return;
    var prev = cards[cur];
    cur = (to + n) % n;
    if (!reduce) {
      cards.forEach(function (c) { c.classList.remove('is-out', 'is-in'); });
      var mover = dir > 0 ? prev : cards[cur];
      void mover.offsetWidth;
      mover.classList.add(dir > 0 ? 'is-out' : 'is-in');
    }
    layout();
  }
  function next() { go(cur + 1, 1); }
  function prevCard() { go(cur - 1, -1); }
  function start() { if (reduce || timer) return; timer = setInterval(next, DUR); deck.classList.remove('is-paused'); }
  function stop() { clearInterval(timer); timer = null; deck.classList.add('is-paused'); }
  function restart() { stop(); start(); }
  document.getElementById('dk-next').addEventListener('click', function () { next(); restart(); });
  document.getElementById('dk-prev').addEventListener('click', function () { prevCard(); restart(); });
  deck.addEventListener('animationend', function (e) { if (e.target.classList) e.target.classList.remove('is-out', 'is-in'); });
  deck.tabIndex = 0;
  deck.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { next(); restart(); }
    if (e.key === 'ArrowLeft') { prevCard(); restart(); }
  });

  /* swipe / drag */
  var sx = null, sy = null;
  deck.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
  deck.addEventListener('pointerup', function (e) {
    if (sx === null) return;
    var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) next(); else prevCard(); restart(); }
  });
  deck.addEventListener('pointercancel', function () { sx = null; });

  /* tilt */
  if (finePointer && !reduce) {
    var wrap = deck.parentNode, raf = 0;
    wrap.addEventListener('pointermove', function (e) {
      var r = deck.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        deck.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
        deck.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
      });
    });
    wrap.addEventListener('pointerleave', function () { deck.style.setProperty('--ry', '0deg'); deck.style.setProperty('--rx', '0deg'); });
    deck.addEventListener('mouseenter', stop);
    deck.addEventListener('mouseleave', start);
  }
  deck.addEventListener('focusin', stop);
  deck.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }).observe(deck);
  }
  layout();
  start();

  /* Services glow */
  if (finePointer) {
    document.querySelectorAll('.svc__c').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* Works: hue + cursor peek */
  var peek = document.getElementById('peek');
  var links = document.querySelectorAll('.wk a');
  links.forEach(function (a) { a.style.setProperty('--h', a.dataset.hue); });
  if (finePointer && !reduce && peek) {
    var ps = peek.querySelector('.peek__s'), pn = peek.querySelector('.peek__n'), praf = 0;
    links.forEach(function (a) {
      a.addEventListener('pointerenter', function () {
        peek.style.setProperty('--h', a.dataset.hue);
        ps.textContent = a.dataset.sector + ' · demo';
        pn.textContent = a.querySelector('.wk__n').textContent;
        peek.classList.add('is-on');
      });
      a.addEventListener('pointerleave', function () { peek.classList.remove('is-on'); });
      window.addEventListener('scroll', function () { peek.classList.remove('is-on'); }, { passive: true });
      a.addEventListener('pointermove', function (e) {
        cancelAnimationFrame(praf);
        praf = requestAnimationFrame(function () {
          var x = Math.min(e.clientX + 28, window.innerWidth - 300), y = e.clientY - 95;
          peek.style.setProperty('--px', x + 'px'); peek.style.setProperty('--py', y + 'px');
        });
      });
    });
  }

  /* Process progress line */
  var steps = document.getElementById('steps');
  if (steps && !reduce) {
    var upd = function () {
      var r = steps.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.max(0, Math.min(1, (vh * .85 - r.top) / (vh * .6)));
      steps.style.setProperty('--sp', p.toFixed(3));
    };
    window.addEventListener('scroll', upd, { passive: true }); upd();
  } else if (steps) { steps.style.setProperty('--sp', 1); }

  if (window.ipkPaketler) ipkPaketler();

  /* Package pick → form */
  var sel = document.getElementById('f-hz');
  document.querySelectorAll('.pk__go').forEach(function (a) {
    a.addEventListener('click', function () { if (a.dataset.pack) sel.value = a.dataset.pack; });
  });

  /* Quote form → WhatsApp (no storage) */
  var form = document.getElementById('qform');
  var fields = { ad: document.getElementById('f-ad'), is: document.getElementById('f-is'), hz: sel, ms: document.getElementById('f-ms') };
  function err(id, el, msg) {
    var s = document.getElementById(id); s.textContent = msg || '';
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    if (msg) el.setAttribute('aria-describedby', id); else el.removeAttribute('aria-describedby');
    return !msg;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ad = fields.ad.value.trim(), is = fields.is.value.trim(), hz = fields.hz.value, ms = fields.ms.value.trim();
    var ok = [
      err('e-ad', fields.ad, ad.length < 2 ? 'Lütfen adınızı yazın.' : ''),
      err('e-hz', fields.hz, !hz ? 'Lütfen bir ihtiyaç seçin.' : ''),
      err('e-ms', fields.ms, ms.length < 10 ? 'Lütfen birkaç cümleyle anlatın (en az 10 karakter).' : '')
    ].every(Boolean);
    var okEl = document.getElementById('f-ok');
    if (!ok) { okEl.textContent = ''; form.querySelector('[aria-invalid="true"]').focus(); return; }
    var lines = ['Merhaba İpekyolu Media, teklif almak istiyorum.', '', 'Ad soyad: ' + ad];
    if (is) lines.push('İşletme: ' + is);
    lines.push('İhtiyaç: ' + hz, '', ms);
    var url = 'https://wa.me/' + (window.IPK_WA || '905415351229') + '?text=' + encodeURIComponent(lines.join('\n'));
    var w = window.open(url, '_blank');
    if (w) { w.opener = null; } else { window.location.href = url; }
    okEl.textContent = 'WhatsApp açıldı; mesajınız hazır. Göndermek için WhatsApp\'ta gönder\'e dokunun.';
  });
}
if (window.ipkContent) ipkContent(ipkInit); else ipkInit();
