import {SEKTOR, ORTAK_ALAN, KOMUT, IZ, QUIZ} from './veri.js';

const WA = '905415351229';
const RENK = {mudur:'#FFB627',resepsiyon:'#4C7DFF',takvim:'#A66BFF',kasa:'#1FC98B',pazarlama:'#FF6FB1',takip:'#FF8A3D',ekstra:'#5BD1E6'};
const SIRA = ['mudur','resepsiyon','takvim','kasa','pazarlama','takip','ekstra'];
const ORNEK_KISI = {pilates:'Zeynep Hanım', avukat:'Mehmet Bey', anaokulu:'Canan Hanım'};
const VIDEO = {pilates:'https://d2ol7oe51mr4n9.cloudfront.net/user_3J15TAMGgWZ1uGCLpMstPVzZDlV/f11f018a-7e6e-41a3-b742-21973ffd03a8.mp4', avukat:'https://d2ol7oe51mr4n9.cloudfront.net/user_3J15TAMGgWZ1uGCLpMstPVzZDlV/42b8b20b-745b-4eee-884d-997984a78b2c.mp4', anaokulu:'https://d2ol7oe51mr4n9.cloudfront.net/user_3J15TAMGgWZ1uGCLpMstPVzZDlV/9d356436-c64f-4a5d-8cd7-e7c5cc7fd4ca.mp4'};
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
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) sektorSec(b.dataset.s); });
  el.addEventListener('keydown', e => {
    if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
    const ks = Object.keys(SEKTOR), i = ks.indexOf(sek), n = ks[(i + (e.key==='ArrowRight'?1:-1) + ks.length) % ks.length];
    sektorSec(n); el.querySelector(`[data-s="${n}"]`).focus();
  });
}
function sektorSec(s, sohbetiKoru = false){
  sek = s; sakla.yaz('sektor', s);
  document.body.dataset.sektor = s;
  document.documentElement.style.setProperty('--s', SEKTOR[s].renk);
  document.querySelectorAll('#secenek button').forEach(b => b.setAttribute('aria-checked', b.dataset.s === s));
  degisen.clear();
  hepsiniCiz(sohbetiKoru);
}

/* ---------- kartlar ---------- */
function kartlar(){
  const S = SEKTOR[sek];
  $('#giris').textContent = `${S.ad} için yedi kişilik yapay zekâ ekibi. Mesajları, randevuları, ödemeleri ve paylaşımları takip ederler; siz sadece onaylarsınız.`;
  $('#kartlar').innerHTML = SIRA.map((id, i) => {
    const [ad, is] = S.ajan[id];
    const bas = ad.split(/\s+/).filter(w => w !== 've').map(w => w[0]).join('').slice(0,2).toLocaleUpperCase('tr');
    return `<article class="yaka" style="--a:${RENK[id]};--r:${(i%2?1:-1)*(.6+i%3*.4)}deg;--d:${-i*.7}s"><div class="bas"><span class="ikon" aria-hidden="true">${bas}</span><h3>${ad}</h3></div><p>${is}</p>${id==='ekstra'?'<span class="ek">sektöre özel</span>':''}</article>`;
  }).join('');
}

/* ---------- video ---------- */
function video(){
  const v = $('#video'), src = VIDEO[sek], t = $('.telefon');
  $('#vmetin').textContent = `${SEKTOR[sek].video.sorun[2]}. Ekibin bir gecesi, 30 saniyede.`;
  if (!src){ t.classList.add('bos'); v.removeAttribute('src'); v.load(); return; }
  t.classList.remove('bos');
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
function balon(html, kim, ajan){
  const d = document.createElement('div');
  d.className = 'bal ' + kim;
  if (ajan) d.style.setProperty('--a', RENK[ajan]);
  d.innerHTML = html;
  $('#akis').append(d); $('#akis').scrollTop = 1e6;
  return d;
}
function ajanEtiket(s, id){ return `<span class="kim"><i></i>${SEKTOR[s].ajan[id][0]}</span>`; }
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
  y.style.setProperty('--a', RENK[c.tip==='ozet' ? 'mudur' : c.tip==='sablon' ? (c.alt==='kampanya'?'pazarlama':'takip') : 'resepsiyon']);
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
  $('#cizelge').innerHTML = S.gun.map(([saat, id, m]) => `<li style="--a:${RENK[id]}"><time>${saat}</time><div><span class="kim">${S.ajan[id][0]}</span><p>${doldur(esc(m), sek, true)}</p></div></li>`).join('');
}

/* ---------- şablonlar ---------- */
let sekmeAktif = 'mesaj';
function sablon(){
  const S = SEKTOR[sek];
  const ad = {mesaj:'Mesaj', hatirlatma:'Hatırlatma', kampanya: sek==='avukat' ? 'Bilgilendirme' : 'Kampanya'};
  $('#sekme').innerHTML = Object.keys(ad).map(k => `<button type="button" role="tab" data-t="${k}" aria-selected="${k===sekmeAktif}">${ad[k]}</button>`).join('');
  const not = sekmeAktif==='kampanya' && S.kampanyaNotu ? `<p class="ipucu">${esc(S.kampanyaNotu)}</p>` : '';
  $('#sablon').innerHTML = not + S.sablon[sekmeAktif].map((t, i) => `<div class="metin"><div class="ust2"><span>${i+1}. örnek</span><button type="button" data-kopya="${i}">Kopyala</button></div><p>${esc(doldur(t))}</p></div>`).join('');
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
  if (h < 6) return ['🧭','Düzenli Kaptan','İşler yolunda, ama ekip size yine de her hafta birkaç saat kazandırır.'];
  if (h < 12) return ['🐙','Çok Kollu Ahtapot','Mesaj, randevu, ödeme… Hepsine yetişiyorsunuz ama kollarınız yoruluyor.'];
  if (h < 20) return ['🦉','Gece Vardiyası Kahramanı','Mesai bitince ikinci vardiyanız başlıyor. O vardiyayı ekip devralsın.'];
  return ['🎻','Tek Kişilik Orkestra','Her enstrümanı siz çalıyorsunuz. Ekip gelsin, siz şefliğe geçin.'];
}
function quiz(){
  const el = $('#quizk');
  if (qi >= QUIZ.length){
    const h = saatHesapla(qcev), [e, u, m] = unvan(h);
    el.innerHTML = `<div class="sonuc"><span class="emoji" aria-hidden="true">${e}</span><span class="saat">${h} saat</span><span class="unvan">${u}</span><p>${m} Haftada yaklaşık ${h} saat, yılda ${Math.round(h*48/8)} iş günü eder.</p><div class="tus"><a class="wa" data-wa href="#">Bu saatleri geri almak istiyorum</a><button class="tekrar" type="button" id="tekrar">Yeniden çöz</button></div><p class="kucuk" style="color:#5B4F8E">"Bir gününüz" kısmı cevaplarınıza göre güncellendi.</p></div>`;
    quizSonuc = {...qcev, saat:h, unvan:u}; sakla.yaz('quiz', quizSonuc);
    degisen = new Set(['mesaj','gece','ogle','gunders']); cizelge(); waGuncelle();
    return;
  }
  const q = QUIZ[qi];
  el.innerHTML = `<div class="ilerle" aria-hidden="true">${QUIZ.map((_, i) => `<i class="${i<=qi?'dolu':''}"></i>`).join('')}</div><h3>${esc(q.s)}</h3><div class="cevaplar">${q.a.map(([e, t], i) => `<button type="button" data-c="${i}"><span aria-hidden="true">${e}</span>${esc(t)}</button>`).join('')}</div><p class="kucuk" style="margin-top:auto;padding-top:1rem;color:#5B4F8E">Soru ${qi+1} / ${QUIZ.length}</p>`;
}
$('#quizk').addEventListener('click', e => {
  if (e.target.id === 'tekrar'){ qi = 0; qcev = {}; quiz(); return; }
  const b = e.target.closest('[data-c]'); if (!b) return;
  Object.assign(qcev, QUIZ[qi].a[+b.dataset.c][2]); qi++; quiz();
  $('#quizk').querySelector('button')?.focus({preventScroll:true});
});

/* ---------- WhatsApp ---------- */
function waGuncelle(){
  const S = SEKTOR[sek], g = girilen[sek] || {};
  let t = `Merhaba İpekyolu Media, ${g.isletme ? g.isletme + ' (' + S.ad.toLocaleLowerCase('tr') + ')' : S.ad.toLocaleLowerCase('tr') + ' işletmem'} için Dijital Kadrom 15 dakikalık ücretsiz kurulum görüşmesi istiyorum.`;
  if (quizSonuc) t += ` Testte haftada ${quizSonuc.saat} saat çıktı.`;
  const href = `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; });
}

function hepsiniCiz(koru){ kartlar(); video(); sohbetKur(koru); bilgiForm(); cizelge(); sablon(); waGuncelle(); }
seciciKur(); sektorSec(sek); quiz();
