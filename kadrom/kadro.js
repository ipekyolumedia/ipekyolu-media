/* Kadro seçimi: katalogdaki her ajan, açılış görselindeki 20 robottan birine bağlanır. */
import {ORTAK, SEKTORLER} from './katalog.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const DEMO = {pilates:'Pilates ve spor salonları', avukat:'Hukuk', anaokulu:'Anaokulu'};
const SEK = new Map(SEKTORLER.flatMap(g => g[1]));
const EN = 5;

/* ---------- robotların görseldeki yeri (1600x900) ---------- */
const OTURAN = [
  {ev:'Randevu planlayıcı', bas:[462,537,42,50], govde:'395,590 470,585 500,640 590,680 600,700 590,715 500,715 490,740 560,770 580,800 570,880 530,890 510,840 385,835 375,760 385,660', alan:[365,487,215,350]},
  {ev:'Karşılama görevlisi', bas:[590,505,36,43], govde:'520,565 560,550 620,550 650,590 672,590 665,618 640,625 600,640 530,650 515,600', alan:[512,462,150,180]},
  {ev:'Patron raporcusu', bas:[800,485,26,38], govde:'725,545 770,525 830,525 878,545 885,625 850,645 750,640 720,640', alan:[716,447,168,195]},
  {ev:'Tahsilat takipçisi', bas:[1052,505,42,42], govde:'990,560 1040,545 1090,550 1125,570 1120,650 1070,665 1010,640 945,630 945,605 985,600', alan:[960,462,165,190]},
  {ev:'İçerik üreticisi', bas:[1185,537,43,50], govde:'1170,590 1245,590 1255,660 1245,740 1245,830 1110,840 1110,890 1060,885 1045,800 1080,765 1140,750 1130,725 1030,695 1025,655 1070,650 1130,660 1160,640', alan:[1060,487,195,350]}
];
/* ayaktakiler: [orta x, baş üstü y, omuz genişliği, alt y]; önce öndekiler */
const AYAKTA = [[1320,360,122,800],[272,380,118,815],[500,366,98,735],[1158,362,98,620],[663,369,94,650],[130,348,138,888],[1485,350,138,885],[382,362,104,735],[886,377,86,515],[743,375,78,650],[592,377,80,630],[1243,371,76,640],[1065,377,76,490],[445,375,70,560],[1359,375,40,440]];
const YEDEK = ['Teklif takipçisi','Randevu hatırlatıcı','Yorum ve DM yanıtlayıcı','Google yorum yanıtlayıcı','Stok gözcüsü','Haftalık planlayıcı','Eski müşteri kazanıcı','Gelir-gider takipçisi','Reels senaristi','Teklif hazırlayıcı','Şikâyet çözücü','Reklam metni yazarı','Vardiya planlayıcı','Fatura ve fiş düzenleyici','Blog yazarı'];

const elips = ([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`;
const otSekil = o => elips(o.bas) + `<polygon points="${o.govde}"/>`;
const aySekil = ([x, y, w, alt]) => elips([x, y + w * .3, w * .27, w * .31])
  + `<rect x="${x - w * .52}" y="${y + w * .64}" width="${w * 1.04}" height="${Math.max(8, Math.min(alt - y - w * .64, w * 1.55))}" rx="${w * .2}"/>`
  + (alt - y > w * 2 ? `<rect x="${x - w * .43}" y="${y + w * 1.9}" width="${w * .86}" height="${alt - y - w * 1.9}" rx="${w * .1}"/>` : '');
const MASA = '<ellipse cx="810" cy="738" rx="312" ry="92"/>';
function maske(sekil, onde){
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="none"><filter id="b" x="0" y="0" width="1600" height="900" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="5"/></filter><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900"><g filter="url(#b)"><g fill="#fff">${sekil}</g><g fill="#000">${onde}</g></g></mask><rect width="1600" height="900" fill="#fff" mask="url(#m)"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
}
const ROBOT = [
  ...OTURAN.map((o, i) => ({x:o.bas[0], y:o.bas[1] - o.bas[3], alan:o.alan, on:true, maske:maske(otSekil(o), i === 1 ? otSekil(OTURAN[0]) : i === 3 ? otSekil(OTURAN[4]) : '')})),
  ...AYAKTA.map((a, i) => ({x:a[0], y:a[1], alan:[a[0] - a[2] / 2, a[1], a[2], a[3] - a[1]], arka:a[2] < 90, maske:maske(aySekil(a), OTURAN.map(otSekil).join('') + MASA + (a[2] < 90 ? AYAKTA.filter(b => b !== a && b[2] >= 90).map(aySekil).join('') : ''))}))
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
  kare.insertAdjacentHTML('beforeend', ROBOT.map((r, i) => `<i class="isik" data-i="${i}" style="-webkit-mask-image:${esc(r.maske).replace(/&quot;/g, '&#39;')};mask-image:${esc(r.maske).replace(/&quot;/g, '&#39;')}"></i>`).join('')
    + ROBOT.map((r, i) => ({r, i})).sort((a, b) => !!a.r.on - !!b.r.on || !!b.r.arka - !!a.r.arka).map(({r, i}) => `<button type="button" class="robot" tabindex="-1" data-i="${i}" style="left:${yuz(r.alan[0], 1600)};top:${yuz(r.alan[1], 900)};width:${yuz(r.alan[2], 1600)};height:${yuz(r.alan[3], 900)}"></button>`).join(''));
}
let uzerinde = -1;
function sahneCiz(){
  const d = dagit();
  document.querySelectorAll('.kare').forEach(k => k.classList.toggle('secimli', secili.length > 0));
  document.querySelectorAll('.isik').forEach(e => { const i = +e.dataset.i; e.classList.toggle('acik', d[i].secik); e.classList.toggle('bak', uzerinde === i && !d[i].secik); });
  document.querySelectorAll('.robot').forEach(b => { const x = d[b.dataset.i], a = bul(x.id); b.setAttribute('aria-pressed', x.secik); b.setAttribute('aria-label', `${a[0]}: ${a[1]}`); });
  document.querySelectorAll('.isimler').forEach(el => {
    const g = d.map((x, i) => ({...x, i, r:ROBOT[i]})).filter(x => x.secik || x.i === uzerinde).sort((a, b) => a.r.x - b.r.x);
    el.innerHTML = g.map(x => { const a = bul(x.id), n = secili.indexOf(x.id) + 1;
      return `<span class="isim${x.secik ? '' : ' aday'}" style="left:${yuz(x.r.x, 1600)};top:${yuz(x.r.y, 900)}"><b>${x.secik ? n : '+'}</b><em>${esc(a[0])}</em>${x.secik ? '' : `<small>${esc(a[1])}</small>`}</span>`; }).join('');
    /* çakışan etiketleri yukarı kaydır */
    const kutu = [];
    [...el.children].forEach(s => { let r = s.getBoundingClientRect(), k = 0;
      while (k < 8 && kutu.some(b => r.left < b.right + 4 && r.right > b.left - 4 && r.top - k * 32 < b.bottom + 3 && r.bottom - k * 32 > b.top - 3)) k++;
      if (k) s.style.marginTop = -k * 32 + 'px';
      kutu.push({left:r.left, right:r.right, top:r.top - k * 32, bottom:r.bottom - k * 32}); });
  });
}
function dugme(a, s){ const id = s + '|' + a[0]; return `<button type="button" class="ajan" data-id="${esc(id)}" aria-pressed="${secili.includes(id)}"><b>${esc(a[0])}</b><span>${esc(a[1])}</span></button>`; }
function listeCiz(){
  const grup = (ad, l, s) => `<div class="ajgrup"><h3>${esc(ad)}</h3><div class="ajanlar">${l.map(a => dugme(a, s)).join('')}</div></div>`;
  $('#kadroliste').innerHTML = grup(sektor + ' için özel', SEK.get(sektor), sektor) + ORTAK.map(g => grup(g[0], g[1], '')).join('');
}
function durumCiz(uyari){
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
    if (n !== uzerinde){ uzerinde = n; sahneCiz(); }
  });
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(sahneCiz, 120); });
  document.fonts?.ready.then(sahneCiz);
}
