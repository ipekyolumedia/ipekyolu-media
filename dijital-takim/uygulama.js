(function(){
'use strict';
var T=window.TAKIM,$=function(i){return document.getElementById(i)};
var secili=0,sonCevap=null,sakin=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* metin eşleştirme */
function duz(s){return ' '+s.toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/â/g,'a').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()+' '}
function bul(metin){
  var m=duz(metin),en=null,puan=0;
  T.forEach(function(a,ai){a.cevaplar.forEach(function(c){
    if(duz(c.q)===m){en={ai:ai,c:c};puan=99;return}
    var p=0,ok=c.k.every(function(g){
      var uz=0;g.split('|').forEach(function(w){if(m.indexOf(' '+w)>-1)uz=Math.max(uz,w.length)});
      p+=uz?2+uz/10:0;return uz>0});
    if(!ok)return;
    if(ai===secili)p+=.5;
    if(p>puan){puan=p;en={ai:ai,c:c}}
  })});
  return en;
}

/* ses */
var ctx,analiz,tampon,ses=new Audio(),sentez=false,konusuyor=false,sira=0;
ses.preload='auto';
function sesHazirla(){
  if(ctx){if(ctx.state!=='running')ctx.resume();return}
  var C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  try{ctx=new C();analiz=ctx.createAnalyser();analiz.fftSize=512;tampon=new Uint8Array(512);
    ctx.createMediaElementSource(ses).connect(analiz);analiz.connect(ctx.destination);ctx.resume()}catch(e){analiz=null}
}
function sus(){sira++;ses.pause();if(window.speechSynthesis)speechSynthesis.cancel();konusuyor=sentez=false}
function soyle(c){
  sus();sesHazirla();var n=sira;
  ses.src='ses/'+c.id+'.mp3';
  ses.onplaying=function(){if(n===sira)konusuyor=true};
  ses.onended=function(){if(n===sira)konusuyor=false};
  var y=false;function yedek(){if(y||n!==sira)return;y=true;cihazSesi(c,n)}
  ses.onerror=yedek;
  var p=ses.play();if(p)p.catch(function(e){if(e.name==='NotSupportedError')yedek()});
}
function cihazSesi(c,n){
  if(!window.speechSynthesis)return;
  var v=speechSynthesis.getVoices().filter(function(x){return /^tr/i.test(x.lang)})[0],u=new SpeechSynthesisUtterance(c.s);
  u.lang='tr-TR';if(v)u.voice=v;
  u.onstart=function(){if(n===sira)konusuyor=sentez=true};
  u.onend=u.onerror=function(){if(n===sira)konusuyor=sentez=false};
  speechSynthesis.speak(u);
}
function siddet(t){
  if(!konusuyor)return 0;
  if(sentez||!analiz)return .35+.3*Math.abs(Math.sin(t*9)*Math.sin(t*3.7));
  analiz.getByteTimeDomainData(tampon);var s=0;for(var i=0;i<512;i++){var d=(tampon[i]-128)/128;s+=d*d}
  return Math.min(1,Math.sqrt(s/512)*5);
}

/* arayüz */
T.forEach(function(a,i){
  var b=document.createElement('button');b.type='button';b.textContent=a.ad;b.style.setProperty('--r',a.renk);
  b.setAttribute('aria-label',a.unvan);b.onclick=function(){sus();sec(i);$('cevap').hidden=true;$('durum').textContent=''};$('bar').appendChild(b)});
function sec(i){
  if(i!==secili)hiz-=sakin?0:520;
  secili=i;var a=T[i];
  document.documentElement.style.setProperty('--yay',a.renk);
  [].forEach.call($('bar').children,function(b,j){b.setAttribute('aria-pressed',j===i)});
  $('unvan').textContent=a.unvan;$('is').textContent=a.is;
  var s=$('sorular');s.textContent='';
  a.cevaplar.forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c.q;b.dataset.id=c.id;
    b.onclick=function(){goster(i,c,c.q)};s.appendChild(b)});
  uyan();
}
function goster(i,c,soru){
  sec(i);sonCevap=c;
  $('cevap').hidden=false;$('soru').textContent=soru;$('soz').textContent=c.s;
  var l=$('liste');l.textContent='';
  (c.l||[]).forEach(function(r){var d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=r[0];v.textContent=r[1];d.append(t,v);l.appendChild(d)});
  $('taslak').hidden=!c.t;$('taslakMetin').textContent=c.t||'';$('onay').textContent='';$('onayla').hidden=false;
  [].forEach.call($('sorular').children,function(b){if(b.dataset.id===c.id)b.setAttribute('aria-current','true')});
  $('durum').textContent='';soyle(c);
  var y=$('kizak').getBoundingClientRect().top;
  if(y<0||y>innerHeight*.55)$('demo').scrollIntoView({behavior:sakin?'auto':'smooth',block:'start'});
}
function cevapla(metin){
  metin=metin.trim();if(!metin)return;
  var r=bul(metin);
  if(r)goster(r.ai,r.c,metin);else goster(0,window.BILMIYORUM,metin);
}
$('onayla').onclick=function(){this.hidden=true;$('onay').textContent='Onaylandı. Demo olduğu için kimseye mesaj gitmedi.'};
$('tekrar').onclick=function(){if(sonCevap)soyle(sonCevap)};
$('form').onsubmit=function(e){e.preventDefault();var y=$('yaz');sesHazirla();cevapla(y.value);y.value='';y.blur()};

/* mikrofon */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,tani=null;
$('mik').onclick=function(){
  sesHazirla();
  if(!SR){$('durum').textContent='Bu tarayıcı sesli soruyu desteklemiyor. Sayfayı Chrome veya Safari\'de açın ya da sorunuzu yazın.';return}
  if(tani){tani.stop();return}
  sus();var r=tani=new SR(),son='',hata='';
  r.lang='tr-TR';r.interimResults=true;r.maxAlternatives=1;
  r.onstart=function(){$('mik').setAttribute('aria-pressed','true');$('mikYazi').textContent='Dinliyorum, bitince basın';$('durum').textContent=''};
  r.onresult=function(e){son='';for(var i=0;i<e.results.length;i++)son+=e.results[i][0].transcript;$('durum').textContent=son};
  r.onerror=function(e){hata=e.error};
  r.onend=function(){tani=null;$('mik').setAttribute('aria-pressed','false');$('mikYazi').textContent='Sesli sor';
    if(son)return cevapla(son);
    $('durum').textContent=/not-allowed|service/.test(hata)?'Mikrofon izni kapalı. Tarayıcı ayarından izin verin ya da sorunuzu yazın.':'Sesinizi duyamadım. Mikrofona basıp tekrar deneyin.'};
  try{r.start()}catch(e){tani=null;$('durum').textContent='Mikrofon açılamadı. Sorunuzu yazabilirsiniz.'}
};

/* yaylar: seçili yay kızağa bağlı, konuşan sesle titreşir */
var cv=$('yaylar'),g=cv.getContext('2d'),W=0,H=150,dpr=1,konum=0,hiz=0,once=0,donuyor=false,seviye=0;
function boyut(){dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;cv.width=W*dpr;cv.height=H*dpr;uyan()}
function yay(x,boy,renk,gen,sarim,titre,t){
  var bas=8,son=boy-14,n=sarim*20,i,k,yy,xx;
  for(var kat=0;kat<2;kat++){ /* önce arka, sonra ön sarımlar */
    g.beginPath();var acik=false;
    for(i=0;i<=n;i++){k=i/n;var ac=k*sarim*Math.PI*2,on=Math.cos(ac)>=0;
      if(on!==(kat===1)){acik=false;continue}
      var sal=titre*Math.sin(k*Math.PI)*Math.sin(t*38+k*9)*13;
      yy=bas+(son-bas)*k;xx=x+Math.sin(ac)*gen+sal;
      if(acik)g.lineTo(xx,yy);else{g.moveTo(xx,yy);acik=true}}
    g.strokeStyle=kat?renk:'#5F6E76';g.lineWidth=kat?4:3;g.lineCap='round';g.stroke();
  }
  g.strokeStyle='#3d4c53';g.lineWidth=3;
  g.beginPath();g.moveTo(x,0);g.lineTo(x,bas);g.moveTo(x,son);g.lineTo(x,boy-6);g.stroke();
  g.beginPath();g.arc(x,boy-3,5,-Math.PI/2,Math.PI*.9);g.stroke();
}
function kare(ms){
  var t=ms/1000,dt=Math.min(.033,t-once||.016);once=t;
  hiz+=(-170*konum-9*hiz)*dt;konum=Math.max(-75,konum+hiz*dt);
  var h=siddet(t);seviye+=(h-seviye)*.3;
  var kayma=konum+(sakin?0:seviye*7)-7;
  $('kizak').style.transform='translateY('+kayma.toFixed(2)+'px)';
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  var kol=W/6,gen=Math.min(12,kol*.2);
  T.forEach(function(a,i){var x=kol*(i+.5);
    if(i===secili)yay(x,H+kayma+3,a.renk,gen,9,sakin?0:seviye,t);
    else yay(x,64,a.renk,gen,8,0,t)});
  if(konusuyor||Math.abs(hiz)>.4||Math.abs(konum)>.2||seviye>.01)requestAnimationFrame(kare);else donuyor=false;
}
function uyan(){if(!donuyor&&g){donuyor=true;once=performance.now()/1000;requestAnimationFrame(kare)}}
ses.addEventListener('playing',uyan);
setInterval(function(){if(konusuyor)uyan()},200);
addEventListener('resize',boyut);
sec(0);boyut();
window.__dt={bul:bul};
})();
