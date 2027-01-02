import {SEKTOR, ORTAK_ALAN, KOMUT, IZ, QUIZ} from './veri.js';
import {DEMO, kadroKur, kadroSektorSec, kadroSektoru, kadroAdlari} from './kadro.js?v=3';

const WA = '905415351229';
const TEMA = {pilates:'#F58FA6', avukat:'#8FB2E3', anaokulu:'#62CBA6'};
const ORNEK_KISI = {pilates:'Zeynep Hanım', avukat:'Mehmet Bey', anaokulu:'Canan Hanım'};
const VIDEO = {pilates:'https://d2ol7oe51mr4n9.cloudfront.net/user_3J15TAMGgWZ1uGCLpMstPVzZDlV/4abc2bcd-e492-4a27-900d-5b763935b58e.mp4', avukat:'https://d2ol7oe51mr4n9.cloudfront.net/user_3J15TAMGgWZ1uGCLpMstPVzZDlV/c7526d94-fda7-4f45-888d-fc102304cfb3.mp4', anaokulu:'https://d2ol7oe51mr4n9.cloudfront.net/user_3J15TAMGgWZ1uGCLpMstPVzZDlV/751e2074-897e-4c3b-907a-6374521d6c1e.mp4'};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const duz = s => s.toLocaleLowerCase('tr').replace(/[âîû]/g,c=>({â:'a',î:'i',û:'u'}[c])).replace(/[ığüşöç]/g,c=>({ı:'i',ğ:'g',ü:'u',ş:'s',ö:'o',ç:'c'}[c])).replace(/['’]/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();

/* ---------- durum ---------- */
const sakla = {
  al(k, d){ try{ const v = localStorage.getItem('dt_'+k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  yaz(k, v){ try{ localStorage.setItem('dt_'+k, JSON.stringify(v)); }catch(e){} }
};
const url = new URLSearchParams(location.search).get('s');
let sek = SEKTOR[url] ? url : (SEKTOR[sakla.al('sektor')] ? sakla.al('sektor') : 'pilates');
let girilen = sakla.al('bilgi', {});   // {pilates:{...}, avukat:{...}}
let quizSonuc = sakla.al('quiz', null); // {mesaj, gece, randevu, odeme, sosyal}
let degisen = new Set();

function deger(s = sek){
  const S = SEKTOR[s], v = {...S.varsayilan, ...(girilen[s] || {})};
  if (quizSonuc){ v.mesaj = quizSonuc.mesaj; v.randevu = quizSonuc.randevu; }
  const m = +v.mesaj || 20, r = +v.randevu || 20;
  const tavan = {pilates:[18,12], avukat:[7,6], anaokulu:[20,5]}[s];
  v.gece = Math.min(tavan[0], Math.max(2, Math.round(m * .3)));
  v.ogle = Math.min(tavan[0], Math.max(2, Math.round(m * .25)));
  v.gunders = Math.min(tavan[1], Math.max(1, Math.round(r / (s === 'pilates' ? 6 : 5))));
  v.deneme_s = 2;
  const kaynak = s === 'pilates' ? v.paket : s === 'anaokulu' ? v.aidat : '';
  const n = parseInt(String(kaynak).replace(/\./g,'').match(/\d{3,}/)?.[0] || '0', 10);
  v.ciro = n ? (n * 2).toLocaleString('tr-TR') + ' TL' : (s === 'avukat' ? '2 taksit' : '2 ödeme');
  v.ad = ORNEK_KISI[s];
  return v;
}
function doldur(metin, s = sek, isaretle = false){
  const v = deger(s);
  return metin.replace(/\{(\w+)\}/g, (_, k) => {
    const x = v[k] ?? '';
    return isaretle ? `<mark${degisen.has(k) ? ' class="yeni"' : ''}>${esc(x)}</mark>` : String(x);
  });
}

/* ---------- sektör seçici ---------- */
function seciciKur(){
  const el = $('#secenek');
  el.innerHTML = Object.entries(SEKTOR).map(([k, S]) => `<button type="button" role="radio" data-s="${k}" aria-checked="${k===sek}">${S.kisa}</button>`).join('');
  el.insertAdjacentHTML('beforeend', '<a href="#kadro" id="digersek">Diğer</a>');
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) sektorSec(b.dataset.s); });
  el.addEventListener('keydown', e => {
    if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
    const ks = Object.keys(SEKTOR), i = ks.indexOf(sek), n = ks[(i + (e.key==='ArrowRight'?1:-1) + ks.length) % ks.length];
    sektorSec(n); el.querySelector(`[data-s="${n}"]`).focus();
  });
}
/* demosu olmayan sektörlerde yalnızca kadro ve açılış değişir */
const demoMu = () => DEMO[sek] === kadroSektoru();
function digerCiz(){
  const d = !demoMu();
  document.querySelectorAll('#secenek button').forEach(b => b.setAttribute('aria-checked', !d && b.dataset.s === sek));
  document.body.classList.toggle('diger', d);
  $('#digersek').textContent = d ? kadroSektoru() : 'Diğer'; $('#digersek').classList.toggle('secik', d);
}
function kadroSektorDegisti(ad){
  const k = Object.keys(DEMO).find(x => DEMO[x] === ad);
  if (k) return sektorSec(k);
  kadroSektorSec(ad); digerCiz(); kapak(); waGuncelle();
}
function sektorSec(s, sohbetiKoru = false, kadroyuKoru = false){
  if (!kadroyuKoru) kadroSektorSec(DEMO[s]);
  sek = s; sakla.yaz('sektor', s);
  document.body.dataset.sektor = s;
  document.documentElement.style.setProperty('--s', TEMA[s]);
  digerCiz();
  degisen.clear();
  hepsiniCiz(sohbetiKoru);
}

/* ---------- kapak ---------- */
function kapak(){
  const S = SEKTOR[sek];
  $('#altsatir').textContent = `${demoMu() ? S.ad : kadroSektoru()} için yapay zekâ ekibi`;
  $('#giris').textContent = 'Mesajları, randevuları, ödemeleri ve paylaşımları takip ederler. Siz sadece onaylarsınız.';
  sigdir(); sonIs(true);
}
/* alt satır, başlıkla aynı genişliğe oturur (geniş ekran) */
function sigdir(){
  const p = $('#altsatir'); p.style.fontSize = '';
  if (!matchMedia('(min-width:900px)').matches) return;
  const h = [...document.querySelectorAll('h1 span')], g = h[1].getBoundingClientRect().right - h[0].getBoundingClientRect().left;
  p.style.fontSize = Math.min(50, parseFloat(getComputedStyle(p).fontSize) * g / p.getBoundingClientRect().width) + 'px';
}
addEventListener('resize', sigdir); document.fonts?.ready.then(sigdir);
/* sağ alttaki akış: örnek günün işleri sırayla */
let isNo = 0;
function sonIs(bas){
  const S = SEKTOR[sek]; if (bas) isNo = 1; else isNo = (isNo + 1) % S.gun.length;
  const [saat, id, m] = S.gun[isNo];
  $('#sonis-kim').textContent = `${saat} · ${S.ajan[id][0]}`;
  $('#sonis-ne').textContent = doldur(m);
}
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) setInterval(() => { if (!document.hidden && !$('#sonis').matches(':hover,:focus')) sonIs(); }, 5200);

/* ---------- video ---------- */
function video(){
  const v = $('#video'), src = VIDEO[sek];
  $('#vmetin').textContent = `${SEKTOR[sek].video.sorun[2]}. Ekibin bir gecesi, 30 saniyede.`;
  if (v.getAttribute('src') !== src){ v.src = src; v.load(); }
  izleOynat();
}
let gozcu;
function izleOynat(){
  const v = $('#video');
  if (gozcu) return;
  gozcu = new IntersectionObserver(es => es.forEach(e => { if (!v.getAttribute('src')) return; e.isIntersecting ? v.play().catch(()=>{}) : v.pause(); }), {threshold:.4});
  gozcu.observe(v);
}
$('#ses').addEventListener('click', e => { const v = $('#video'); v.muted = !v.muted; e.target.textContent = v.muted ? 'Sesi aç' : 'Sesi kapat'; e.target.setAttribute('aria-pressed', !v.muted); });

/* ---------- sohbet ---------- */
const anahtar = {}; // normalize edilmiş anahtarlar
for (const [k, S] of Object.entries(SEKTOR)) anahtar[k] = S.sss.map(q => q.k.map(duz));
const komutK = KOMUT.map(c => ({...c, k:c.k.map(duz)}));
const izK = Object.fromEntries(Object.entries(IZ).map(([k, a]) => [k, a.map(duz)]));

const GENEL = new Set(['ne kadar','kac para','ne zaman','saat','fark','sure','ucret','fiyat']);
function puanla(q, s){
  let en = {p:0, i:-1};
  anahtar[s].forEach((ks, i) => {
    let p = 0;
    for (const k of ks) if (q.includes(' ' + k)) p += GENEL.has(k) ? 1 : (k.length >= 6 ? 2 : 1) + (k.includes(' ') ? 1 : 0);
    if (p > en.p) en = {p, i};
  });
  return en;
}
function sektorIzi(q){
  let en = {s:null, p:0};
  for (const [s, ks] of Object.entries(izK)){ const p = ks.filter(k => q.includes(' ' + k)).length; if (p > en.p) en = {s, p}; }
  return en;
}
function cevapla(soru){
  const q = ' ' + duz(soru) + ' ';
  const kom = komutK.find(c => c.k.some(k => q.includes(' ' + k)));
  if (kom) return {tip:kom.tip, alt:kom.alt, s:sek};
  const iz = sektorIzi(q), burada = puanla(q, sek);
  if (iz.s && iz.s !== sek){
    const orada = puanla(q, iz.s);
    if (orada.p >= burada.p && orada.p > 0) return {tip:'sss', s:iz.s, i:orada.i, baska:true};
    if (burada.p === 0) return {tip:'baska', s:iz.s};
  }
  if (burada.p > 0) return {tip:'sss', s:sek, i:burada.i};
  return {tip:'yok', s:sek};
}
function balon(html, kim){
  const d = document.createElement('div');
  d.className = 'bal ' + kim;
  d.innerHTML = html;
  $('#akis').append(d); $('#akis').scrollTop = 1e6;
  return d;
}
function ajanEtiket(s, id){ return `<span class="kim">${SEKTOR[s].ajan[id][0]}</span>`; }
async function sor(soru){
  if (!soru.trim()) return;
  balon(esc(soru), 'ben');
  const y = balon('<span class="yaziyor" aria-label="yazıyor"><i></i><i></i><i></i></span>', 'o', 'resepsiyon');
  await new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion:reduce)').matches ? 50 : 650));
  const c = cevapla(soru), S = SEKTOR[c.s];
  let h = '';
  if (c.tip === 'sss'){
    const q = S.sss[c.i];
    h = ajanEtiket(c.s, 'resepsiyon') + (c.baska ? `<span class="uyari">Bu soru ${S.ad.toLocaleLowerCase('tr')} işine ait; o paketteki bilgilerle cevaplıyorum.</span>` : '') + esc(doldur(q.c, c.s));
    if (c.baska) h += `<br><button class="gec" type="button" data-gec="${c.s}">Sayfayı ${S.kisa} paketine çevir</button>`;
  } else if (c.tip === 'baska'){
    h = ajanEtiket(sek, 'resepsiyon') + `Bu soru ${S.ad.toLocaleLowerCase('tr')} işine benziyor. ${S.kisa} paketinde bu konuları cevaplıyoruz.<br><button class="gec" type="button" data-gec="${c.s}">${S.kisa} paketine geç</button>`;
  } else if (c.tip === 'sablon'){
    const ad = {mesaj:'mesaj',hatirlatma:'hatırlatma',kampanya: c.s==='avukat' ? 'bilgilendirme' : 'kampanya'}[c.alt];
    h = ajanEtiket(c.s, c.alt==='kampanya' ? 'pazarlama' : 'takip') + `İki ${ad} taslağı hazırladım, onaylarsanız gönderirim:` + S.sablon[c.alt].map(t => `<div class="kart">${esc(doldur(t, c.s))}</div>`).join('');
    if (c.alt==='kampanya' && S.kampanyaNotu) h += `<span class="uyari" style="margin-top:.5rem">${esc(S.kampanyaNotu)}</span>`;
  } else if (c.tip === 'ozet'){
    const son = S.gun[S.gun.length - 1];
    h = ajanEtiket(c.s, 'mudur') + esc(doldur(son[2], c.s));
  } else {
    h = ajanEtiket(sek, 'resepsiyon') + 'Bunu tam anlayamadım. Şunlardan birini mi soruyorsunuz?';
    const yakin = S.sss.slice(0, 3).map(q => `<button class="gec" type="button" data-sor="${esc(q.s)}">${esc(q.s)}</button>`).join(' ');
    h += '<br>' + yakin;
  }
  y.innerHTML = h; $('#akis').scrollTop = 1e6;
}
function sohbetKur(koru){
  const S = SEKTOR[sek];
  $('#pisim').textContent = deger().isletme + ' · ' + S.ajan.resepsiyon[0];
  if (!koru){
    $('#akis').innerHTML = '';
    balon(ajanEtiket(sek, 'resepsiyon') + esc(doldur(`Merhaba, ben {isletme} asistanıyım. ${S.kisiler[0].toLocaleUpperCase('tr') + S.kisiler.slice(1)} bana fiyat, randevu, adres gibi her şeyi sorabilir. Siz de deneyin.`)), 'o', 'resepsiyon');
  }
  const oner = [...S.sss.slice(0, 6).map(q => q.s), 'Hatırlatma mesajı yaz', S === SEKTOR.avukat ? 'Bilgilendirme duyurusu yaz' : 'Kampanya metni yaz', 'Bugün ne yaptınız?'];
  $('#oneri').innerHTML = oner.map(s => `<button type="button" data-sor="${esc(s)}">${esc(s)}</button>`).join('');
}
$('#form').addEventListener('submit', e => { e.preventDefault(); const i = $('#girdi'); sor(i.value); i.value = ''; });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sor]'); if (b) sor(b.dataset.sor);
  const g = e.target.closest('[data-gec]'); if (g){ sektorSec(g.dataset.gec, true); }
});

/* ---------- bir gününüz ---------- */
function bilgiForm(){
  const S = SEKTOR[sek], v = deger(), g = girilen[sek] || {};
  const alanlar = [...ORTAK_ALAN, ...S.alan];
  $('#bform').innerHTML = alanlar.map(a => `<label>${a.etiket}<input name="${a.id}" value="${esc(g[a.id] ?? '')}" placeholder="${esc(v[a.id] ?? '')}" autocomplete="off"></label>`).join('')
    + `<div class="tus"><button type="submit">Günümü güncelle</button><button type="button" class="ikinci" id="sifirla">Örneğe dön</button></div>`;
}
$('#bform').addEventListener('submit', e => {
  e.preventDefault();
  const yeni = {}; new FormData(e.target).forEach((val, k) => { if (String(val).trim()) yeni[k] = String(val).trim(); });
  const eski = girilen[sek] || {};
  degisen = new Set(Object.keys(yeni).filter(k => yeni[k] !== eski[k]));
  girilen[sek] = yeni; sakla.yaz('bilgi', girilen);
  cizelge(); sohbetKur(true); sablon(); waGuncelle();
  $('#gmetin').textContent = 'Gün sizin bilgilerinizle yeniden yazıldı. İşaretli yerler girdiğiniz bilgilerden geliyor.';
  $('#cizelge').scrollIntoView({behavior:'smooth', block:'start'});
});
document.addEventListener('click', e => {
  if (e.target.id !== 'sifirla') return;
  delete girilen[sek]; sakla.yaz('bilgi', girilen); degisen.clear();
  bilgiForm(); cizelge(); sohbetKur(true); sablon(); waGuncelle();
});
function cizelge(){
  const S = SEKTOR[sek];
  $('#cizelge').innerHTML = S.gun.map(([saat, id, m]) => `<li><time>${saat}</time><div><span class="kim">${S.ajan[id][0]}</span><p>${doldur(esc(m), sek, true)}</p></div></li>`).join('');
}

/* ---------- şablonlar ---------- */
let sekmeAktif = 'mesaj';
function sablon(){
  const S = SEKTOR[sek];
  const ad = {mesaj:'Mesaj', hatirlatma:'Hatırlatma', kampanya: sek==='avukat' ? 'Bilgilendirme' : 'Kampanya'};
  $('#sekme').innerHTML = Object.keys(ad).map(k => `<button type="button" role="tab" data-t="${k}" aria-selected="${k===sekmeAktif}">${ad[k]}</button>`).join('');
  const not = sekmeAktif==='kampanya' && S.kampanyaNotu ? `<p class="ipucu">${esc(S.kampanyaNotu)}</p>` : '';
  $('#sablon').innerHTML = not + S.sablon[sekmeAktif].map((t, i) => `<div class="metin"><p>${esc(doldur(t))}</p><button type="button" data-kopya="${i}">Kopyala</button></div>`).join('');
}
$('#sekme').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b){ sekmeAktif = b.dataset.t; sablon(); } });
$('#sablon').addEventListener('click', async e => {
  const b = e.target.closest('[data-kopya]'); if (!b) return;
  const t = doldur(SEKTOR[sek].sablon[sekmeAktif][+b.dataset.kopya]);
  try{ await navigator.clipboard.writeText(t); b.textContent = 'Kopyalandı'; }catch(err){ b.textContent = 'Kopyalanamadı'; }
  setTimeout(() => b.textContent = 'Kopyala', 1600);
});

/* ---------- quiz ---------- */
let qi = 0, qcev = {};
function saatHesapla(c){
  const mesaj = c.mesaj * 7 * 1.3 * .7 / 60;        // dakika başına mesaj, %70'i ekip üstlenir
  const randevu = c.randevu * 3 * .8 / 60;
  const gece = c.gece * 1.2;
  const odeme = c.odeme * 1.5;
  const sosyal = c.sosyal * 1.6;
  return Math.max(2, Math.round(mesaj + randevu + gece + odeme + sosyal));
}
function unvan(h){
  if (h < 6) return ['Düzenli Kaptan','İşler yolunda, ama ekip size yine de her hafta birkaç saat kazandırır.'];
  if (h < 12) return ['Çok Kollu Ahtapot','Mesaj, randevu, ödeme… Hepsine yetişiyorsunuz ama kollarınız yoruluyor.'];
  if (h < 20) return ['Gece Vardiyası Kahramanı','Mesai bitince ikinci vardiyanız başlıyor. O vardiyayı ekip devralsın.'];
  return ['Tek Kişilik Orkestra','Her enstrümanı siz çalıyorsunuz. Ekip gelsin, siz şefliğe geçin.'];
}
const sakin = matchMedia('(prefers-reduced-motion:reduce)');
let botZaman;
function bot(hal, yazi, sonra){
  clearTimeout(botZaman); $('#bot').dataset.hal = hal; $('#botdurum').textContent = yazi;
  if (sonra) botZaman = setTimeout(() => bot('bekle', 'Sizi dinliyor'), sonra);
}
const harfler = s => `<span class="gizli">${esc(s)}</span><span aria-hidden="true">${[...s].map((c, i) => `<i class="harf" style="--i:${i}">${esc(c)}</i>`).join('')}</span>`;
const tambur = n => [...String(n)].map((c, i) => `<span class="tambur" style="--n:${+c + 10};--i:${i}"><span>${Array.from({length:20}, (_, k) => `<i>${k % 10}</i>`).join('')}</span></span>`).join('');
function quiz(konus = true){
  const el = $('#quizk');
  if (qi >= QUIZ.length) return hesapla();
  const q = QUIZ[qi];
  el.innerHTML = `<div class="ilerle" aria-hidden="true">${QUIZ.map((_, i) => `<i class="${i<=qi?'dolu':''}"></i>`).join('')}</div><h3>${harfler(q.s)}</h3><div class="cevaplar">${q.a.map(([, t], i) => `<button type="button" data-c="${i}" style="--i:${i}">${esc(t)}</button>`).join('')}</div><p class="kucuk">Soru ${qi+1} / ${QUIZ.length}</p>`;
  if (konus) bot('konus', 'Soruyor', q.s.length * 16 + 200);
}
function hesapla(){
  const el = $('#quizk'), isler = ['Mesajlar sayılıyor','Randevular sıralanıyor','Ödemeler toplanıyor','Saatler hesaplanıyor'];
  bot('hesap', 'Hesaplıyor');
  el.innerHTML = `<div class="hesap" role="status"><span class="gizli">Hesaplanıyor</span>${isler.map((x, i) => `<p aria-hidden="true" style="--i:${i}"><span>${x}</span><i></i></p>`).join('')}</div>`;
  setTimeout(sonuc, sakin.matches ? 0 : 1700);
}
function sonuc(){
  const h = saatHesapla(qcev), [u, m] = unvan(h), el = $('#quizk');
  bot('bitti', 'Hesap tamam');
  el.innerHTML = `<div class="sonuc" tabindex="-1"><span class="saat"><span class="gizli">${h} saat</span><span aria-hidden="true">${tambur(h)}<em>saat</em></span></span><span class="unvan">${u}</span><p>${m} Haftada yaklaşık ${h} saat, yılda ${Math.round(h*48/8)} iş günü eder.</p><div class="tus"><a class="d koyu" data-wa href="#">Bu saatleri geri almak istiyorum</a><button class="d cizgi" type="button" id="tekrar">Yeniden çöz</button></div><p class="kucuk">"Bir gününüz" kısmı cevaplarınıza göre güncellendi.</p></div>`;
  quizSonuc = {...qcev, saat:h, unvan:u}; sakla.yaz('quiz', quizSonuc);
  degisen = new Set(['mesaj','gece','ogle','gunders']); cizelge(); waGuncelle();
  el.firstChild.focus({preventScroll:true});
}
$('#quizk').addEventListener('click', e => {
  if (e.target.id === 'tekrar'){ qi = 0; qcev = {}; quiz(); return; }
  const b = e.target.closest('[data-c]'); if (!b || b.disabled) return;
  Object.assign(qcev, QUIZ[qi].a[+b.dataset.c][2]); qi++;
  b.classList.add('secti'); document.querySelectorAll('.cevaplar button').forEach(x => x.disabled = true);
  bot('not', 'Not aldı');
  setTimeout(() => { quiz(); $('#quizk').querySelector('.cevaplar button')?.focus({preventScroll:true}); }, sakin.matches ? 0 : 380);
});

/* ---------- WhatsApp ---------- */
function waGuncelle(){
  const S = SEKTOR[sek], g = girilen[sek] || {};
  let t = `Merhaba İpekyolu Media, ${g.isletme ? g.isletme + ' (' + S.ad.toLocaleLowerCase('tr') + ')' : S.ad.toLocaleLowerCase('tr') + ' işletmem'} için Dijital Kadrom 15 dakikalık ücretsiz kurulum görüşmesi istiyorum.`;
  if (!demoMu()) t = `Merhaba İpekyolu Media, işletmem (${kadroSektoru()}) için Dijital Kadrom 15 dakikalık ücretsiz kurulum görüşmesi istiyorum.`;
  const kd = kadroAdlari(); if (kd.length) t += ` Seçtiğim dijital kadro: ${kd.join(', ')}.`;
  if (quizSonuc) t += ` Testte haftada ${quizSonuc.saat} saat çıktı.`;
  const href = `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; });
}

function hepsiniCiz(koru){ kapak(); video(); sohbetKur(koru); bilgiForm(); cizelge(); sablon(); waGuncelle(); }
seciciKur(); kadroKur({degisince:waGuncelle, sektorDegisti:kadroSektorDegisti});
kadroSektorSec(url || Object.values(DEMO).includes(kadroSektoru()) ? DEMO[sek] : kadroSektoru());
sektorSec(sek, false, true); quiz(false);
/* görünür olunca robot ilk soruyu sorar */
new IntersectionObserver((g, o) => { if (g[0].isIntersecting){ o.disconnect(); if (!qi) quiz(); } }, {threshold:.35}).observe($('#quiz'));
