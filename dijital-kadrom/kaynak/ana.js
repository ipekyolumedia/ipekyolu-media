import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';
import {yayKur} from './yay.js';import {AJAN,BILGI} from './bilgi.js';import {anla,sirala} from './anla.js';
gsap.registerPlugin(ScrollTrigger);
const $=i=>document.getElementById(i),el=(t,c,m)=>{const e=document.createElement(t);if(c)e.className=c;if(m!=null)e.textContent=m;return e};
const SES_VAR=false; // ElevenLabs kayıtları ses/<id>.mp3 olarak eklenince true
const sakin=matchMedia('(prefers-reduced-motion: reduce)').matches,genis=matchMedia('(min-width:1000px)').matches;
const IDLER=Object.keys(AJAN),bul=id=>BILGI.find(b=>b.id===id);

/* 3D yay */
let yay=null;try{yay=yayKur($('tuval'),IDLER.map(i=>AJAN[i].renk))}catch(e){document.documentElement.classList.add('uc-yok')}
let lenis=null;
if(!sakin){lenis=new Lenis({lerp:.11,anchors:false});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.lagSmoothing(0)}
let konusma=0,yayKonum=()=>{};
const HERO=genis?{k:1,x:.02,y:-.3,o:.5,rx:-.7,ry:.3}:{k:1,x:0,y:-.075,o:.76*Math.min(1,innerHeight/innerWidth/2.08),rx:-.6,ry:.3};
const DEMO=genis?{x:-.58,y:-.36,o:.34,rx:-.45,ry:.3,sonuk:.8}:{x:.62,y:.74,o:.3,rx:-.4,ry:.3,sonuk:.6};
gsap.ticker.add(t=>{lenis&&lenis.raf(t*1000);if(!yay||document.hidden)return;
  konusma*=.985;let v=konusma>.02?konusma*(.55+.45*Math.sin(t*13)*Math.sin(t*4.1)):0;if(SES_VAR&&analiz&&calan)v=duzey();
  yayKonum();yay.ses(sakin?0:v);yay.ciz(sakin?0:t)});
addEventListener('resize',()=>yay&&yay.boyut());
function git(id){const e=$(id==='demo'&&!genis?'konsol':id);lenis?lenis.scrollTo(e,{offset:id==='demo'&&!genis?-14:0,duration:1.1}):e.scrollIntoView()}
document.querySelectorAll('[data-git]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();git(a.dataset.git);if(a.dataset.git==='demo'&&genis)setTimeout(()=>$('yaz').focus({preventScroll:true}),1000)}));

/* konsol */
let ajan='mudur',son=null,mesgul=null;
const cubuk=$('ajanlar'),akis=$('akis'),oneri=$('oneri');
IDLER.forEach(i=>{const b=el('button',null,AJAN[i].ad);b.type='button';b.style.setProperty('--r',AJAN[i].renk);b.dataset.a=i;b.title=AJAN[i].is;b.onclick=()=>{sec(i);oner()};cubuk.append(b)});
function sec(i){ajan=i;$('konsol').style.setProperty('--r',AJAN[i].renk);
  [...cubuk.children].forEach(b=>{const o=b.dataset.a===i;b.setAttribute('aria-pressed',o);if(o){const x=b.offsetLeft-(cubuk.clientWidth-b.offsetWidth)/2;cubuk.scrollTo({left:x,behavior:sakin?'auto':'smooth'})}});
  yay&&!gunde&&yay.sec(IDLER.indexOf(i))}
const soruldu=new Set();
function oner(liste){
  const c=liste||BILGI.filter(b=>b.a===ajan&&b.g&&!soruldu.has(b.id)&&b.id!==son?.id).slice(0,5);
  oneri.textContent='';c.forEach(b=>{const d=el('button',null,ETIKET[b.id]||ilk(b.o[0]));d.type='button';d.onclick=()=>sor(d.textContent,b);oneri.append(d)});oneri.scrollLeft=0}
const ETIKET={oncelik:'İlk ne yapayım?',ozet:'Bugün durum ne?',ay:'Bu ay nasıl gidiyor?',hafta:'Bu hafta nasıldı?',dun:'Dün nasıl geçti?',kacan:'Neyi kaçırıyorum?',ekipman:'Reformer bakımı ne zaman?',buyume:'Yeni üye nasıl bulurum?',ekip:'Ekipte kimler var?',saatler:'Kaça kadar açığız?',hedef:'Hedefe ne kadar kaldı?',
bugunders:'Bugün hangi dersler var?',iptal:'Bugünkü iptalleri söyle',bosyer:'Bugün nerede boş yer var?',yarin:'Yarın kim ders veriyor?',yarinbos:'Yarın boş yer var mı?',bekleme:'Kim sıra bekliyor?',izin:'İzinli eğitmen var mı?',ensakin:'En boş saatim hangisi?',doluluk:'En dolu saat hangisi?',yeniders:'Yeni ders açalım mı?',telafi:'Telafi hakkı olan kim?',ayiptal:'Bu ay kaç iptal oldu?',siradaki:'Sıradaki ders ne?',ozelders:'Özel ders var mı?',egitmenpuan:'Hangi hocanın dersi daha dolu?',rezervasyon:'Birini derse yaz',
denemeay:'Bu ayki deneme derslerini çıkar',denemeuye:'Denemeden kim üye oldu?',aranacak:'Kimi aramalıyım?',denemegelmeyen:'Denemeye kim gelmedi?',denemehafta:'Haftaya deneme var mı?',donusum:'Denemelerin kaçı üye oluyor?',kaynak:'Bizi nereden buluyorlar?',denemefiyat:'Deneme dersi kaç para?',
biten:'Kimin paketi bitiyor?',gelmeyen:'Uzun süredir kim gelmiyor?',donduran:'Donduran var mı?',uyesayi:'Kaç üyem var?',ayrilan:'Bu ay kim ayrıldı?',dogum:'Doğum günü olan var mı?',sadik:'En düzenli gelen kim?',yenileme:'Kaç kişi yeniledi?',paketler:'Paketler kaç para?',memnuniyet:'Şikâyet var mı?',
odeyen:'Bu ay kimler ödedi?',geciken:'Kim ödemedi?',gelir:'Bu ay ne kadar girdi?',kar:'Bu ay ne kaldı?',gider:'En çok nereye harcıyoruz?',hakedis:'Eğitmenlere ne ödeyeceğim?',haftaodeme:'Bu hafta ne ödemem var?',bugunkasa:'Bugün kaç para girdi?',odemeyontem:'Kart mı, nakit mi?',muhasebe:'Mali müşavire ne göndereceğim?',
paylasim:'Bu hafta ne paylaşalım?',reels:'Reels fikri ver',kampanya:'Boş saatler için kampanya yaz',yorum:'Yeni yorum var mı?',istatistik:'En çok ne izlendi?',takipci:'Kaç takipçimiz var?',dm:'Cevap bekleyen mesaj var mı?',rakip:'Rakipler ne kadar alıyor?',reklam:'Reklam verelim mi?',website:'Siteye kaç kişi girdi?',kurumsal:'Şirketlere teklif hazırla'};
const ilk=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);
function gorsel([tip,d,birim]){
  const k=el('div','g g-'+tip);
  if(tip==='sayi')d.forEach(([a,b])=>{const x=el('div');x.append(el('b',null,b),el('span',null,a));k.append(x)});
  if(tip==='liste'){const sat=([a,b])=>{const x=el('div');x.append(el('span',null,a),el('b',null,b));return x};const kisa=d.length>6?5:d.length;d.slice(0,kisa).forEach(z=>k.append(sat(z)));
    if(kisa<d.length){const b=el('button','hepsi',(d.length-kisa)+' kişi daha göster');b.type='button';b.onclick=()=>b.replaceWith(...d.slice(kisa).map(sat));k.append(b)}}
  if(tip==='program')d.forEach(([a,b,n])=>{const x=el('div'),y=el('i');y.setAttribute('role','img');y.setAttribute('aria-label',n+' / 5 dolu');for(let j=0;j<5;j++)y.append(el('u',j<n?'d':''));x.append(el('b',null,a),el('span',null,b),y);k.append(x)});
  if(tip==='cubuk'){const mx=birim==='%'?100:Math.max(...d.map(x=>x[1]));d.forEach(([a,b])=>{const x=el('div'),y=el('i'),z=el('u');z.style.width=b/mx*100+'%';y.append(z);x.append(el('span',null,a),y,el('b',null,birim==='%'?'%'+b:b.toLocaleString('tr')+birim));k.append(x)})}
  return k}
function asagi(e){const y=e?e.offsetTop-14:akis.scrollHeight;akis.scrollTo({top:y,behavior:sakin?'auto':'smooth'})}
function balon(c,giris,sorulan){
  const a=AJAN[c.a],m=el('article','cevap');m.style.setProperty('--r',a.renk);
  const h=el('header');h.append(el('i'),el('b',null,a.unvan));m.append(h);
  if(giris)m.append(el('p','giris',giris));
  const p=el('p','soz');c.s.split(' ').forEach((w,i)=>{if(i)p.append(' ');p.append(el('span',null,w))});m.append(p);
  if(c.g)m.append(gorsel(c.g));if(c.t)m.append(taslak(c));
  akis.append(m);
  if(!sakin){gsap.from(p.children,{opacity:.08,duration:.35,stagger:Math.min(.035,1/p.children.length)});
    const g=m.querySelector('.g');if(g){gsap.from(g.children,{opacity:0,y:10,duration:.4,stagger:.04,delay:.25});gsap.from(g.querySelectorAll('.g-cubuk u'),{scaleX:0,duration:.8,ease:'power3.out',stagger:.05,delay:.3})}}
  konusma=1;return m}
function taslak(c){const t=el('div','taslak');t.append(el('small',null,'Gönderilmeyi bekleyen mesaj'),el('p',null,c.t));
  const b=el('button',null,'Onayla');b.type='button';b.onclick=()=>{b.replaceWith(el('em',null,'Onayladınız. Demo olduğu için kimseye gitmedi.'))};t.append(b);return t}
function sor(metin,hazir){
  metin=metin.trim();if(!metin)return;
  if(mesgul){clearTimeout(mesgul.t);mesgul.e.remove()}
  $('durum').textContent='';
  const q=el('p','soru',metin);akis.append(q);
  const r=hazir?{tip:'cevap',c:hazir}:anla(metin,{son,ajan});
  const hedef=r.c?r.c.a:'mudur';if(r.tip!=='mesaj')sec(hedef);
  const bek=el('div','bekle');bek.style.setProperty('--r',AJAN[hedef].renk);bek.append(el('i'),el('i'),el('i'));akis.append(bek);asagi(q);
  mesgul={e:bek,t:setTimeout(()=>{bek.remove();mesgul=null;cevapla(r,q,metin)},sakin?0:520)};
}
function cevapla(r,q,metin){
  if(r.tip==='mesaj'){const c=r.c;balon({a:c.a,s:'Mesaj hazır. Okuyun, uygunsa onaylayın.',t:c.t});asagi(q);return}
  if(r.tip==='yok'){
    balon({a:'mudur',s:r.disi?'O konu benim alanım değil, ben stüdyonun işine bakıyorum. İsterseniz şunlardan devam edelim.':'Sorunuzu tam anlayamadım, biraz daha açar mısınız? Şunlardan birini soruyor olabilirsiniz.'});oner(r.oneri);asagi(q);return}
  const c=r.c;soruldu.add(c.id);son=c;
  balon(c,r.tip==='yakin'?'Sanırım bunu soruyorsunuz:':'');sesCal(c.id);
  let l=null;if(r.tip==='yakin'){l=r.oneri.filter(x=>x!==c);l=l.concat(BILGI.filter(b=>b.a===c.a&&b.g&&!soruldu.has(b.id)&&!l.includes(b)).slice(0,3))}
  oner(l);asagi(q)}
$('form').onsubmit=e=>{e.preventDefault();const y=$('yaz');sesAc();sor(y.value);y.value='';if(!genis)y.blur()};

/* ses kaydı çalma */
let ctx,analiz,tmp,calan=false;const ses=new Audio();
function sesAc(){if(!SES_VAR||ctx)return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();analiz=ctx.createAnalyser();analiz.fftSize=512;tmp=new Uint8Array(512);ctx.createMediaElementSource(ses).connect(analiz);analiz.connect(ctx.destination)}catch(e){}}
function duzey(){analiz.getByteTimeDomainData(tmp);let s=0;tmp.forEach(v=>{const d=(v-128)/128;s+=d*d});return Math.min(1,Math.sqrt(s/512)*5)}
function sesCal(id){if(!SES_VAR)return;sesAc();ses.src='ses/'+id+'.mp3';ses.onplaying=()=>calan=true;ses.onended=ses.onerror=()=>calan=false;ses.play().catch(()=>{})}

/* mikrofon */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let tani=null;
$('mik').onclick=()=>{sesAc();
  if(!SR){$('durum').textContent='Bu tarayıcı sesli soruyu desteklemiyor. Chrome veya Safari\'de açın ya da yazın.';$('yaz').focus();return}
  if(tani){tani.stop();return}
  ses.pause();calan=false;const r=tani=new SR();let s='',h='';r.lang='tr-TR';r.interimResults=true;
  const ac=v=>{$('konsol').classList.toggle('dinliyor',v);$('mik').setAttribute('aria-pressed',v);$('yaz').placeholder=v?'Dinliyorum…':'Stüdyonuzu sorun'};
  r.onstart=()=>{$('durum').textContent='';ac(true)};
  r.onresult=e=>{s='';for(const x of e.results)s+=x[0].transcript;$('yaz').value=s;konusma=.7};
  r.onerror=e=>h=e.error;
  r.onend=()=>{tani=null;ac(false);$('yaz').value='';if(s)return sor(s);$('durum').textContent=/not-allowed|service/.test(h)?'Mikrofon izni kapalı. Tarayıcı ayarından izin verin ya da yazın.':'Sesinizi duyamadım. Mikrofona basıp tekrar deneyin.'};
  try{r.start()}catch(e){tani=null;ac(false)}};

/* bir gün */
const GUN=[
 ['07.45','mudur','Günün özeti hazır','9 ders, 2 iptal, 8 geciken ödeme. Kahveniz bitmeden neye bakacağınızı biliyorsunuz.','#FFC9B5','#1A1033'],
 ['10.15','program','İptalin yerine kişi bulundu','18.00 dersi boşaldı. Bekleme listesindeki Naz Hanım\'a gidecek mesaj onayınızı bekliyor.','#A9D4FF','#1A1033'],
 ['12.30','sosyal','Öğlen boşluğu için kampanya','Arkadaşını getir metni yazıldı. Fiyat düşmeden 6 yer dolabilir.','#FFE27A','#1A1033'],
 ['15.00','deneme','Aranacak altı kişi','Denemeye gelip karar veremeyenler sıralandı. İlk sırada Buse Hanım var.','#FFB067','#1A1033'],
 ['17.30','kasa','Nazik hatırlatmalar','Geciken 8 ödeme için mesajlar hazır. Kime gideceğine siz karar veriyorsunuz.','#FF7F66','#1A1033'],
 ['21.00','uyelik','Yarın için her şey yerinde','Paketi biten 7 üyenin yenileme mesajı hazır. Işıkları kapatabilirsiniz.','#130B2B','#F3EEFF']];
let gunde=false,adim=-1;
function adimla(n){if(n===adim)return;adim=n;const g=GUN[n],kok=$('gun');
  kok.style.setProperty('--z',g[4]);kok.style.setProperty('--m',g[5]);kok.style.setProperty('--r',AJAN[g[1]].renk);
  $('saat').textContent=g[0];$('gkim').textContent=AJAN[g[1]].unvan;$('gbas').textContent=g[2];$('gmetin').textContent=g[3];
  if(!sakin)gsap.fromTo('#gic > *',{y:18,opacity:0},{y:0,opacity:1,duration:.5,stagger:.05,ease:'power3.out',overwrite:true});
  if(gunde&&yay){yay.sec(IDLER.indexOf(g[1]));konusma=.8}}
adimla(0);

if(yay){
  yay.sec(-1);
  // kaydırma konumuna bağlı duruşlar: [öğe, sayfanın üstünden pay (ekran oranı), duruş]
  const tam=o=>({k:1,x:0,y:0,o:.6,rx:-.5,ry:.3,rz:0,sonuk:0,kay:0,...o});
  const h=tam(HERO),m=tam(DEMO),g0=tam({k:0,y:genis?.36:.3,o:genis?.95:1.5,rx:.25,ry:-.18,rz:.05,kay:.4167}),g1={...g0,kay:-.4167};
  const alt=tam({x:genis?.52:0,y:-2.8,o:.5}),bitis=tam({x:genis?.52:0,y:genis?0:.46,o:genis?.64:.8,rx:-.75,ry:.2});
  let kare=[];
  const olc=()=>{const H=innerHeight,u=i=>$(i).getBoundingClientRect().top+scrollY,gu=u('gun'),ka=u('kadro'),so=u('son');
    kare=[[0,h],[u('demo')-H*.95,h],[u('demo')-H*.2,m],[gu-H*.9,m],[gu-H*.05,g0],[gu,g0],[ka-H,g1],[ka-H*.55,{...g1,y:2.7}],[ka-H*.54,alt],[so-H*.8,alt],[so-H*.05,bitis],[so+H*2,bitis]];
    for(let i=1;i<kare.length;i++)kare[i][0]=Math.max(kare[i][0],kare[i-1][0]+1)};
  const giris={o:sakin?1:.1,rz:sakin?0:-2.2};if(!sakin)gsap.to(giris,{o:1,rz:0,duration:1.8,ease:'expo.out'});
  yayKonum=()=>{const y=lenis?lenis.animatedScroll:scrollY;let i=1;while(i<kare.length-1&&y>kare[i][0])i++;const [a,A]=kare[i-1],[b,B]=kare[i];let q=Math.min(1,Math.max(0,(y-a)/(b-a)));if(i!==6)q=q*q*(3-2*q);
    for(const n in A)yay.d[n]=A[n]+(B[n]-A[n])*q;yay.d.o*=giris.o;yay.d.rz+=giris.rz};
  olc();ScrollTrigger.addEventListener('refresh',olc);
  ScrollTrigger.create({trigger:'#demo',start:'top 60%',onEnter:()=>sec(ajan),onLeaveBack:()=>yay.sec(-1)});
  ScrollTrigger.create({trigger:'#son',start:'top 80%',onEnter:()=>yay.sec(-1)});
}
ScrollTrigger.create({trigger:'#gun',start:'top 45%',end:'bottom 60%',onToggle:s=>{gunde=s.isActive;if(gunde&&yay)yay.sec(IDLER.indexOf(GUN[adim][1]));else if(s.progress<.5)sec(ajan)}});
ScrollTrigger.create({trigger:'#gun',start:'top top',end:'bottom bottom',onUpdate:s=>adimla(Math.min(5,Math.round(s.progress*5)))});
if(!sakin){gsap.from('h1 span',{yPercent:110,duration:1.1,stagger:.09,ease:'expo.out'});gsap.from('.alt > *',{opacity:0,y:20,duration:.9,delay:.5,stagger:.1,ease:'power3.out'})}

/* açılış konuşması */
sec('mudur');yay&&yay.sec(-1);
balon({a:'mudur',s:'Günaydın. Bugün 9 ders var, 45 yerin 36\'sı dolu. İki iptal ve 8 geciken ödeme var. Hangisinden başlayalım?',g:bul('ozet').g});konusma=0;
oner(['iptal','geciken','denemeay','odeyen','oncelik','paylasim'].map(bul));
document.fonts?.ready.then(()=>ScrollTrigger.refresh());
window.__dt={anla,sor,yay,git,durum:()=>({son:son?.id,ajan})};
