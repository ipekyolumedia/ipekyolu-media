/* Kadro seçimi: katalogdaki her ajan, açılış görselindeki 20 robottan birine bağlanır. */
import {ORTAK, SEKTORLER} from './katalog.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const DEMO = {pilates:'Pilates ve spor salonları', avukat:'Hukuk', anaokulu:'Anaokulu'};
const SEK = new Map(SEKTORLER.flatMap(g => g[1]));
const EN = 5;

/* ---------- robotların görseldeki yeri (1600x900) ---------- */
const OTURAN = [
  {ev:'Randevu planlayıcı', bas:[462,537,42,50], alan:[365,487,215,350]},
  {ev:'Karşılama görevlisi', bas:[590,505,36,43], alan:[512,462,150,180]},
  {ev:'Patron raporcusu', bas:[800,485,26,38], alan:[716,447,168,195]},
  {ev:'Tahsilat takipçisi', bas:[1052,505,42,42], alan:[960,462,165,190]},
  {ev:'İçerik üreticisi', bas:[1185,537,43,50], alan:[1060,487,195,350]}
];
/* ayaktakiler: [orta x, baş üstü y, omuz genişliği, alt y]; önce öndekiler */
const AYAKTA = [[1320,360,122,800],[272,380,118,815],[500,366,98,735],[1158,362,98,620],[663,369,94,650],[130,348,138,888],[1485,350,138,885],[382,362,104,735],[886,377,86,515],[743,375,78,650],[592,377,80,630],[1243,371,76,640],[1065,377,76,490],[445,375,70,560],[1359,375,40,440]];
const YEDEK = ['Teklif takipçisi','Randevu hatırlatıcı','Yorum ve DM yanıtlayıcı','Google yorum yanıtlayıcı','Stok gözcüsü','Haftalık planlayıcı','Eski müşteri kazanıcı','Gelir-gider takipçisi','Reels senaristi','Teklif hazırlayıcı','Şikâyet çözücü','Reklam metni yazarı','Vardiya planlayıcı','Fatura ve fiş düzenleyici','Blog yazarı'];

/* ışıklı robot kesitleri hazır atlastan gelir (üretici: gorsel-kaynak/robot-atlas): [x, y, en, boy, atlas x, atlas y] */
const ATLAS = {en:1100, boy:1403, kesit:[[359,471,257,429,684,0],[499,446,189,220,647,1009],[704,431,197,230,336,1009],[929,447,212,234,120,1009],[1009,471,262,429,0,576],[1240,340,160,476,360,0],[194,360,156,471,524,0],[433,346,134,405,412,576],[1091,342,134,294,918,576],[598,349,130,317,550,576],[42,328,176,572,0,0],[1397,330,176,570,180,0],[311,342,142,409,266,576],[825,357,122,174,840,1009],[686,355,114,311,684,576],[534,357,116,289,0,1009],[1187,351,112,305,802,576],[1009,357,112,149,966,1009],[392,355,106,221,537,1009],[1322,355,74,101,0,1302]]};
const ROBOT = [
  ...OTURAN.map(o => ({x:o.bas[0], y:o.bas[1] - o.bas[3], alan:o.alan, on:true})),
  ...AYAKTA.map(a => ({x:a[0], y:a[1], alan:[a[0] - a[2] / 2, a[1], a[2], a[3] - a[1]], arka:a[2] < 90}))
];

/* ---------- durum: "sektör|ajan", ortaklarda "|ajan" ---------- */
const oku = () => { try { return JSON.parse(localStorage.getItem('dt_kadro')) || {}; } catch (e) { return {}; } };
let sektor = SEK.has(oku().sektor) ? oku().sektor : DEMO.pilates;
const bul = id => { const [s, ad] = id.split('|'); return (s ? SEK.get(s) || [] : ORTAK.flatMap(g => g[1])).find(a => a[0] === ad); };
let secili = (Array.isArray(oku().secili) ? oku().secili : []).filter(id => typeof id === 'string' && bul(id)).slice(0, EN);
let degisince = () => {}, demoSec = () => {};

/* her robotun o sektördeki varsayılan ajanı */
function evler(){
  const ozel = SEK.get(sektor).map(a => sektor + '|' + a[0]);
  return [...OTURAN.map(o => '|' + o.ev), ...[...ozel, ...YEDEK.map(a => '|' + a)].slice(0, AYAKTA.length)];
}
function dagit(){
  const ev = evler(), kim = Array(ROBOT.length).fill(null), kalan = [];
  secili.forEach(id => { const i = ev.indexOf(id); i > -1 ? kim[i] = id : kalan.push(id); });
  kalan.forEach(id => { for (let i = ROBOT.length - 1; i >= 0; i--) if (!kim[i] && !ROBOT[i].arka){ kim[i] = id; break; } });
  return ROBOT.map((_, i) => ({id:kim[i] || ev[i], secik:!!kim[i]}));
}

/* ---------- çizim ---------- */
const yuz = (v, t) => (v / t * 100).toFixed(2) + '%';
function sahneKur(kare){
  kare.insertAdjacentHTML('beforeend', '<i class="karart"></i>' + ATLAS.kesit.map(([x, y, w, h, ax, ay], i) => `<i class="isik" data-i="${i}" style="left:${yuz(x, 1600)};top:${yuz(y, 900)};width:${yuz(w, 1600)};height:${yuz(h, 900)};background-size:${yuz(ATLAS.en, w)} ${yuz(ATLAS.boy, h)};background-position:${yuz(ax, ATLAS.en - w)} ${yuz(ay, ATLAS.boy - h)}"></i>`).join('')
    + ROBOT.map((r, i) => ({r, i})).sort((a, b) => !!a.r.on - !!b.r.on || !!b.r.arka - !!a.r.arka).map(({r, i}) => `<button type="button" class="robot" tabindex="-1" data-i="${i}" style="left:${yuz(r.alan[0], 1600)};top:${yuz(r.alan[1], 900)};width:${yuz(r.alan[2], 1600)};height:${yuz(r.alan[3], 900)}"></button>`).join(''));
}
let uzerinde = -1;
const etiket = (x, i, n) => { const a = bul(x.id); return `<span class="isim${n ? '' : ' aday'}" style="left:${yuz(ROBOT[i].x, 1600)};top:${yuz(ROBOT[i].y, 900)}"><b>${n || '+'}</b><em>${esc(a[0])}</em>${n ? '' : `<small>${esc(a[1])}</small>`}</span>`; };
/* üzerine gelince yalnızca o robot güncellenir */
function bak(n){
  if (n === uzerinde) return;
  uzerinde = n;
  const x = n < 0 ? null : dagit()[n];
  document.querySelectorAll('.isik.bak').forEach(e => e.classList.remove('bak'));
  document.querySelectorAll('.isim.aday').forEach(e => e.remove());
  if (!x || x.secik) return;
  document.querySelectorAll(`.isik[data-i="${n}"]`).forEach(e => e.classList.add('bak'));
  document.querySelectorAll('.isimler').forEach(e => e.insertAdjacentHTML('beforeend', etiket(x, n, 0)));
}
function sahneCiz(){
  const d = dagit();
  document.querySelectorAll('.kare').forEach(k => k.classList.toggle('secimli', secili.length > 0));
  document.querySelectorAll('.isik').forEach(e => { const i = +e.dataset.i; e.classList.toggle('acik', d[i].secik); e.classList.remove('bak'); });
  document.querySelectorAll('.robot').forEach(b => { const x = d[b.dataset.i], a = bul(x.id); b.setAttribute('aria-pressed', x.secik); b.setAttribute('aria-label', `${a[0]}: ${a[1]}`); });
  document.querySelectorAll('.isimler').forEach(el => {
    el.innerHTML = d.map((x, i) => ({x, i})).filter(o => o.x.secik).sort((a, b) => ROBOT[a.i].x - ROBOT[b.i].x).map(o => etiket(o.x, o.i, secili.indexOf(o.x.id) + 1)).join('');
    /* çakışan etiketleri yukarı kaydır */
    const s = [...el.children], r = s.map(e => e.getBoundingClientRect()), kutu = [];
    const kay = r.map(r => { let k = 0;
      while (k < 8 && kutu.some(b => r.left < b.right + 4 && r.right > b.left - 4 && r.top - k * 32 < b.bottom + 3 && r.bottom - k * 32 > b.top - 3)) k++;
      kutu.push({left:r.left, right:r.right, top:r.top - k * 32, bottom:r.bottom - k * 32}); return k; });
    kay.forEach((k, i) => { if (k) s[i].style.marginTop = -k * 32 + 'px'; });
  });
}
function dugme(a, s){ const id = s + '|' + a[0]; return `<button type="button" class="ajan" data-id="${esc(id)}" aria-pressed="${secili.includes(id)}"><b>${esc(a[0])}</b><span>${esc(a[1])}</span></button>`; }
function listeCiz(){
  const grup = (ad, l, s) => `<div class="ajgrup"><h3>${esc(ad)}</h3><div class="ajanlar">${l.map(a => dugme(a, s)).join('')}</div></div>`;
  $('#kadroliste').innerHTML = grup(sektor + ' için özel', SEK.get(sektor), sektor) + ORTAK.map(g => grup(g[0], g[1], '')).join('');
}
/* ---------- kazanç skoru: varsayımlar tek yerde ---------- */
const MAAS = 40000, GUNDE = 2, GUN = 5;
const tl = n => Math.round(n).toLocaleString('tr-TR') + ' TL', saatY = n => Math.round(n) + ' saat';
let gosterilen = 0, sayim = 0;
const yazSkor = n => {
  document.querySelectorAll('[data-para]').forEach(e => { e.textContent = tl(Math.round(n * MAAS / 1000) * 1000); });
  document.querySelectorAll('[data-saat]').forEach(e => { e.textContent = saatY(n * GUNDE * GUN); });
};
function kazancCiz(){
  const n = secili.length, ilk = gosterilen, fark = n - ilk;
  $('#kazsatir').innerHTML = Array.from({length:EN}, (_, i) => secili[i]
    ? `<tr class="${fark > 0 && i === n - 1 ? 'yeni' : ''}"><th scope="row">${esc(bul(secili[i])[0])}</th><td>${saatY(GUNDE)}</td><td>${saatY(GUNDE * GUN)}</td><td>${tl(MAAS)}</td></tr>`
    : '<tr class="bos"><th scope="row">Boş koltuk</th><td>–</td><td>–</td><td>–</td></tr>').join('');
  $('#kaztoplam').innerHTML = `<tr><th scope="row">Toplam</th><td>${saatY(n * GUNDE)}</td><td>${saatY(n * GUNDE * GUN)}</td><td>${tl(n * MAAS)}</td></tr><tr class="hafta"><th scope="row" colspan="3">Haftalık karşılığı, yaklaşık</th><td>${tl(Math.round(n * MAAS * 12 / 52 / 10) * 10)}</td></tr>`;
  cancelAnimationFrame(sayim); gosterilen = n;
  if (!fark || matchMedia('(prefers-reduced-motion:reduce)').matches) return yazSkor(n);
  const skor = $('#skor'); skor.querySelector('.arti')?.remove();
  skor.insertAdjacentHTML('beforeend', `<em class="arti" aria-hidden="true">${fark > 0 ? '+' : '−'}${tl(Math.abs(fark) * MAAS)}, ${fark > 0 ? '+' : '−'}${saatY(Math.abs(fark) * GUNDE * GUN)}</em>`);
  const t0 = performance.now(), adim = t => { const o = Math.min(1, Math.max(0, (t - t0) / 450)); yazSkor(ilk + fark * o); if (o < 1) sayim = requestAnimationFrame(adim); };
  sayim = requestAnimationFrame(adim);
}
function durumCiz(uyari){
  kazancCiz();
  $('#koltuk').innerHTML = Array.from({length:EN}, (_, i) => secili[i]
    ? `<li class="dolu"><button type="button" data-cikar="${esc(secili[i])}" aria-label="${esc(bul(secili[i])[0])} ajanını kadrodan çıkar"><b>${i + 1}</b><span>${esc(bul(secili[i])[0])}</span><i aria-hidden="true">×</i></button></li>`
    : `<li><b>${i + 1}</b><span>Boş koltuk</span></li>`).join('');
  $('#kadrosay').textContent = uyari || (secili.length === EN ? 'Kadronuz tamam: 5 / 5' : `${secili.length} / ${EN} ajan seçildi`);
  const son = secili.at(-1);
  $('#kadrogit').textContent = uyari || (secili.length ? `${bul(son)[0]} kadroda · ${secili.length} / ${EN}` : 'Robotlara dokunup kadronuzu kurun · 0 / 5');
  $('#sonkadro').textContent = secili.length ? 'Kadronuz: ' + secili.map(id => bul(id)[0]).join(', ') + '.' : '';
  document.querySelectorAll('.ajan').forEach(b => b.setAttribute('aria-pressed', secili.includes(b.dataset.id)));
}
function degistir(id){
  let uyari = '';
  if (secili.includes(id)) secili = secili.filter(x => x !== id);
  else if (secili.length >= EN) uyari = '5 koltuk dolu. Önce birini çıkarın.';
  else secili = [...secili, id];
  sakla(); sahneCiz(); durumCiz(uyari); degisince();
}
const sakla = () => { try { localStorage.setItem('dt_kadro', JSON.stringify({sektor, secili})); } catch (e) {} };

/* ---------- dışa açılanlar ---------- */
export const kadroSektoru = () => sektor;
export const kadroAdlari = () => secili.map(id => bul(id)[0]);
export function kadroSektorSec(ad){
  sektor = ad; secili = secili.filter(id => id[0] === '|' || id.startsWith(ad + '|'));
  $('#kadrosek').value = ad; sakla(); listeCiz(); sahneCiz(); durumCiz();
}
export function kadroKur(c){
  degisince = c.degisince; demoSec = c.sektorDegisti;
  document.querySelectorAll('.kare:not(.isimler)').forEach(sahneKur);
  $('#kadrosek').innerHTML = SEKTORLER.map(g => `<optgroup label="${esc(g[0])}">${g[1].map(s => `<option>${esc(s[0])}</option>`).join('')}</optgroup>`).join('');
  $('#kadrosek').addEventListener('change', e => demoSec(e.target.value));
  document.addEventListener('click', e => {
    const r = e.target.closest('.robot'); if (r){ uzerinde = -1; return degistir(dagit()[r.dataset.i].id); }
    const a = e.target.closest('.ajan'); if (a) return degistir(a.dataset.id);
    const x = e.target.closest('[data-cikar]'); if (x) degistir(x.dataset.cikar);
  });
  if (matchMedia('(hover:hover)').matches) document.addEventListener('pointerover', e => {
    const r = e.target.closest?.('.robot'), a = e.target.closest?.('.ajan');
    const n = r ? +r.dataset.i : a ? dagit().findIndex(d => d.id === a.dataset.id) : -1;
    bak(n);
  });
  /* sol sütun ekrandan uzunsa alt kenarından yapışır, tablo hep görünür */
  const kol = $('.kadro-kol'), yapis = () => kol.style.setProperty('--ust', Math.min(24, innerHeight - kol.offsetHeight - 16) + 'px');
  new ResizeObserver(yapis).observe(kol);
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { sahneCiz(); yapis(); }, 120); });
  document.fonts?.ready.then(sahneCiz);
  if (innerWidth > 899) (window.requestIdleCallback || setTimeout)(() => Object.keys(DEMO).forEach(s => { new Image().src = new URL(`gorsel/robot-${s}.webp`, import.meta.url).href; }));
}
