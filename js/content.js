/* İpekyolu Media — site içeriği CRM yönetim panelinden (Yönetim → Ajans sitesi) gelir.
   CRM'e ulaşılamazsa sayfadaki varsayılan yazılar kalır. Metinler her zaman kaçışlanarak yazılır. */
(function () {
  'use strict';
  var API = 'https://www.ipekyolucrm.site/api/public/site/ipekyolu';
  var CACHE = 'ipk-site-v1';
  var markEl = document.querySelector('.logo__mark');
  var MARK = markEl ? markEl.outerHTML : '';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function em(s) { return esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
  function nl(s) { return esc(s).replace(/\n/g, '<br>'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function $(q) { return document.querySelector(q); }
  function set(q, html) { var el = $(q); if (el) el.innerHTML = html; }
  function digits(p) { var d = String(p || '').replace(/\D/g, ''); if (d.indexOf('0') === 0) d = '90' + d.slice(1); if (d.length === 10) d = '90' + d; return d; }
  function list(a) { return Array.isArray(a) ? a : []; }
  function filled(a) { return list(a).filter(function (x) { return String(x || '').trim(); }); }

  var VIS = {
    cal: '<div class="ui ui--cal" aria-hidden="true"><div class="cal__h"><span>Aralık</span><span>Hafta 51</span></div><div class="cal__d"><i>Pt</i><i>Sa</i><i class="on">Ça</i><i>Pe</i><i>Cu</i></div><div class="slots"><span>09:30</span><span class="taken">10:15</span><span class="pick">11:00</span><span>13:30</span><span class="taken">14:45</span><span>16:00</span></div><div class="cal__ok"><b>✓</b> Onay SMS\'i ve hatırlatma</div></div>',
    org: '<div class="ui ui--org" aria-hidden="true"><div class="col"><em>Planlandı</em><span class="chip">Mekân turu</span><span class="chip">Menü seçimi</span></div><div class="col"><em>Sürüyor</em><span class="chip hot">Davetli listesi</span><span class="chip">Dekor</span></div><div class="col"><em>Tamam</em><span class="chip done">Sözleşme</span></div><div class="bar"><i style="--w:62%"></i></div></div>',
    calc: '<div class="ui ui--calc" aria-hidden="true"><label>Hesaplama türü<span class="sel">Kıdem tazminatı ▾</span></label><label>Brüt ücret<span class="in">— — — TL</span></label><label>Çalışma süresi<span class="range"><i></i></span></label><span class="go">Hesapla</span></div>',
    app: '<div class="ui ui--app" aria-hidden="true"><div class="row"><span>Şantiye · B Blok</span><b class="prog"><i style="--w:74%"></i></b></div><div class="row"><span>Hakediş takibi</span><b class="prog"><i style="--w:48%"></i></b></div><div class="row"><span>Hasta sırası</span><b class="pills"><i></i><i></i><i class="now"></i><i></i></b></div><div class="row"><span>Tedavi planı</span><b class="pills"><i class="done"></i><i class="done"></i><i class="now"></i></b></div></div>',
    '3d': '<div class="ui ui--3d" aria-hidden="true"><div class="stage"><div class="cube"><i class="f1"></i><i class="f2"></i><i class="f3"></i><i class="f4"></i><i class="f5"></i><i class="f6"></i></div></div><div class="deg">360°</div></div>',
    none: ''
  };

  function apply(c) {
    if (!c || typeof c !== 'object') return;
    var logo = c.logo || {}, hero = c.hero || {}, deck = c.deck || {}, ft = c.footer || {};

    /* Logo */
    var lg = $('.logo');
    if (lg) {
      lg.innerHTML = /^data:image\//.test(logo.image || '')
        ? '<img class="logo__img" src="' + esc(logo.image) + '" alt="">' + '<span class="sr">' + esc(logo.text) + ' ' + esc(logo.accent) + '</span>'
        : MARK + '<span>' + esc(logo.text) + ' <i>' + esc(logo.accent) + '</i></span>';
    }

    /* Açılış */
    /* CRM'de hâlâ eski slogan duruyorsa sayfadaki yeni slogan kalır; CRM'de değiştirilirse oradaki geçerli olur */
    if (hero.line1 && !(hero.line1 === 'Dijitalde' && hero.line2 === 'iz bırakan')) {
    set('.hero .eyebrow', '<span class="dot"></span> ' + esc(hero.eyebrow));
    var lines = [hero.line1, hero.line2, hero.line3];
    set('#hero-title', '<span class="ghost" aria-hidden="true">İpekyolu</span>' + lines.map(function (l, i) {
      return '<span class="ln"><span>' + (i === 1 ? '<em>' + esc(l) + '</em>' : esc(l)) + '</span></span>';
    }).join(''));
    set('.hero .lead', esc(hero.lead));
    }
    set('.hero .facts', list(hero.facts).map(function (f) { return '<li><b>' + esc(f.big) + '</b><span>' + esc(f.small) + '</span></li>'; }).join(''));

    /* Kartlar */
    var cards = list(deck.cards);
    set('.deck-label', esc(deck.label));
    if (cards.length) {
      set('#deck', cards.map(function (k, i) {
        return '<article class="card" data-i="' + i + '" aria-label="' + esc(k.title) + '"><header class="card__top"><span>' + pad(i + 1) + ' / ' + pad(cards.length) + '</span><span class="tag">' + esc(k.tag) + '</span></header><h3>' + esc(k.title) + '</h3>' + (VIS[k.visual] || '') + '<p>' + esc(k.text) + '</p></article>';
      }).join(''));
    }

    /* Kayan şerit */
    var band = filled(c.band);
    if (band.length) {
      var b = band.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
      set('.band__track', b + b);
    }

    /* Çözümler */
    var sol = c.solutions || {};
    set('#coz-t', em(sol.title)); set('#cozumler .sub', esc(sol.sub));
    set('#cozumler .sol', list(sol.items).map(function (x, i) {
      return '<li class="rv"><span class="n">' + pad(i + 1) + '</span><div><h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p></div></li>';
    }).join(''));

    /* Hizmetler */
    var svc = c.services || {};
    set('#hiz-t', em(svc.title));
    set('#hizmetler .svc', list(svc.items).map(function (x) {
      return '<article class="svc__c rv"><span class="svc__n">' + esc(x.tag) + '</span><h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p></article>';
    }).join(''));

    /* Çalışmalar */
    var wk = c.works || {};
    set('#cal-t', em(wk.title)); set('#calismalar .sub', esc(wk.sub));
    set('#wk', list(wk.items).filter(function (w) { return /^https?:\/\//i.test(w.url || ''); }).map(function (w, i) {
      return '<li class="rv"><a href="' + esc(w.url) + '" target="_blank" rel="noopener" data-hue="' + (parseInt(w.hue, 10) || 0) + '" data-sector="' + esc(w.sector) + '"><span class="wk__i">' + pad(i + 1) + '</span><span class="wk__n">' + esc(w.name) + '</span><span class="wk__s">' + esc(w.desc) + '</span><span class="wk__b">' + esc(w.badge) + '</span><span class="wk__a" aria-hidden="true">↗</span></a></li>';
    }).join(''));

    /* Süreç */
    var pr = c.process || {};
    set('#sur-t', em(pr.title));
    set('#steps', list(pr.items).map(function (x, i) {
      return '<li class="rv"><span class="st__n">' + pad(i + 1) + '</span><h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p></li>';
    }).join(''));

    /* Paketler */
    var pk = c.packs || {};
    function fiyat(s) {
      var m = /^(.*?TL)(\S.*|\s+\S.*)$/.exec(String(s || '').trim());
      return m ? '<b>' + esc(m[1]) + '</b><span class="pk__from">' + esc(m[2].trim()) + '</span>' : '<b>' + esc(s) + '</b>';
    }
    function madde(f) { return '<li' + (/^Not:/.test(f) ? ' class="pk__n"' : '') + '>' + esc(f) + '</li>'; }
    /* CRM'de (ya da tarayıcı önbelleğinde) 2027-01-01 öncesi liste duruyorsa sayfadaki güncel paketler kalır. */
    var eski = list(pk.items).some(function (p) { return /^(Web Sitesi \+ Dijital Kadro|Dijital Varlık \/)/.test(String(p.title || '')); });
    if (!eski) {
    set('#pak-t', em(pk.title)); set('#paketler .sub', esc(pk.sub));
    set('#paketler .pk', list(pk.items).map(function (p) {
      return '<article class="pk__c' + (p.highlight ? ' pk__c--hl' : '') + ' rv"><p class="pk__k">' + esc(p.kicker) + '</p><h3>' + esc(p.title) + '</h3><p class="pk__d">' + esc(p.desc) + '</p><p class="pk__p">' + fiyat(p.price) + (String(p.old || '').trim() ? '<s>' + esc(p.old) + '</s>' : '') + '</p><ul>' + filled(p.features).map(madde).join('') + '</ul><a class="pk__go" data-pack="' + esc(p.title) + '" href="#teklif">Bu paketi seç →</a></article>';
    }).join(''));
    var more = $('.pk__more');
    if (more) { if (String(pk.more || '').trim()) more.innerHTML = esc(pk.more); else more.remove(); }
    }

    /* Teklif formu seçenekleri */
    var og = document.querySelectorAll('#f-hz optgroup');
    function opts(arr) { return filled(arr).map(function (t) { return '<option>' + esc(t) + '</option>'; }).join(''); }
    if (og[0]) og[0].innerHTML = opts(list(sol.items).map(function (x) { return x.title; }));
    if (og[1] && !eski) og[1].innerHTML = opts(list(pk.items).map(function (x) { return x.title; }));

    /* Alt bilgi ve iletişim */
    set('.foot__big', em(ft.slogan));
    var ph = digits(ft.phone), ig = String(ft.instagram || '').replace(/^@/, '');
    if (ph.length >= 11) {
      document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
        a.href = a.href.replace(/wa\.me\/\d+/, 'wa.me/' + ph);
      });
      document.querySelectorAll('a[href^="tel:"]').forEach(function (a) { a.href = 'tel:+' + ph; });
      window.IPK_WA = ph;
    }
    var ft1 = $('.foot__grid > div:nth-child(1) p');
    if (ft1) ft1.innerHTML = '<a href="https://wa.me/' + ph + '" target="_blank" rel="noopener">WhatsApp · ' + esc(ft.phone) + '</a><br><a href="tel:+' + ph + '">+' + esc(ph.replace(/^(\d{2})(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5')) + '</a>' + (ig ? '<br><a href="https://www.instagram.com/' + encodeURIComponent(ig) + '" target="_blank" rel="noopener">Instagram · @' + esc(ig) + '</a>' : '');
    set('.foot__grid > div:nth-child(2) address', nl(ft.address));
    set('.foot__grid > div:nth-child(3) p', nl(ft.company));
    var ct = document.querySelectorAll('.contact li');
    if (ct[0]) ct[0].querySelector('a').textContent = ft.phone || '';
    if (ct[1]) { var ia = ct[1].querySelector('a'); ia.textContent = '@' + ig; ia.href = 'https://www.instagram.com/' + encodeURIComponent(ig); }
    if (ct[2]) ct[2].querySelector('address').textContent = ft.address || '';
    if (ig) document.querySelectorAll('a.ico[href*="instagram.com"]').forEach(function (a) { a.href = 'https://www.instagram.com/' + encodeURIComponent(ig); a.setAttribute('aria-label', 'Instagram: @' + ig); });

    /* Politikalar (en alttaki linkler) */
    if (Array.isArray(c.policies)) {
      var pol = $('#foot-pol');
      if (pol) {
        if (c.policies.length) {
          pol.innerHTML = '<span>Politikalar</span>' + c.policies.map(function (p) {
            return '<a href="politika.html?p=' + encodeURIComponent(p.slug) + '">' + esc(p.title) + '</a>';
          }).join('');
        } else pol.remove();
      }
    }
    window.IPK_CONTENT = c;
  }

  /* Önce son kaydedilen içerik (hızlı açılış), sonra CRM'deki güncel içerik; en fazla 2,5 sn beklenir. */
  window.ipkContent = function (init) {
    var started = false, cachedTxt = null;
    function go() { if (!started) { started = true; init(); } }
    try { cachedTxt = localStorage.getItem(CACHE); if (cachedTxt) apply(JSON.parse(cachedTxt)); } catch (e) { cachedTxt = null; }
    var t = setTimeout(go, 2500);
    if (!window.fetch) { clearTimeout(t); return go(); }
    fetch(API, { mode: 'cors', credentials: 'omit' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var c = d && d.content;
        if (c && !started) {
          var txt = JSON.stringify(c);
          if (txt !== cachedTxt) apply(c);
          try { localStorage.setItem(CACHE, txt); } catch (e) { /* depolama kapalı */ }
        } else if (c) {
          try { localStorage.setItem(CACHE, JSON.stringify(c)); } catch (e) { /* depolama kapalı */ }
        } else if (d && d.content === null) {
          try { localStorage.removeItem(CACHE); } catch (e) { /* depolama kapalı */ }
        }
      })
      .catch(function () { /* CRM'e ulaşılamadı: sayfadaki yazılar kalır */ })
      .then(function () { clearTimeout(t); go(); });
  };
})();
