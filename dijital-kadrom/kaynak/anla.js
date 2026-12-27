import {BILGI,KISI} from './bilgi.js';
export const duz=s=>s.toLocaleLowerCase('tr').replace(/[âîû]/g,c=>({â:'a',î:'i',û:'u'}[c])).replace(/[ığüşöç]/g,c=>({ı:'i',ğ:'g',ü:'u',ş:'s',ö:'o',ç:'c'}[c])).replace(/['’]/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
// aynı anlama gelen söyleyişler tek kavrama iner; sıra önemli
const KAVRAM=[
 [/\b(yeni )?(musteri|uye|kisi)\w* (daha )?(nasil )?(cek|bul|artir|getir|kazan|gelir)\w*|\bbuyu\w*|\bsube\w*/g,' BUYUME '],
 [/\b(kart|nakit|havale|eft)\w*/g,' YONTEM '],
 [/\bbos (gec|kal)(iyor|en|an)\w*/g,' SAKIN '],
 [/\bdoldur\w*|\bdolmuyor\w*|\bdolmayan\w*/g,' DOLDUR '],
 [/\binsta\w*/g,' INSTAGRAM '],
 [/\bara(yay|yip|yal|yac|mal|sam)\w*|\btelefon et\w*/g,' ARAMA '],
 [/\b(is|gorev)(ler\w*|im|lerim)?\b|\byapmam\b|\byapilacak\w*|\boncelik\w*|\bacil\w*/g,' GOREV '],
 [/\bkac(a|tan) (sat|ver)\w*/g,' NEKADAR '],
 [/\bgec (kalan|kaldi|kalmis|odeyen|ode)\w*( odeme\w*)?|\b(odeme|para)(si|sini|yi|lar\w*)? (yapma\w+|verme\w+|gecik\w*)|\bodeme(yen|di|mis|yip)\w*|\bgecik\w*|\bborc\w*|\balaca[gk]\w*|\bodenme(yen|di|mis)\w*|\btahsil edeme\w*|\bvermeyen\w*/g,' GECIK '],
 [/\bodeme\w* yap(an|ti|mis)\w*|\bodeyen\w*|\bode(di|mis)\w*|\byatir(an|di|mis)\w*/g,' ODEDI '],
 [/\bodeyece\w*|\bodenece\w*|\bodemem\b|\bodemelerim\w*|\bfatura\w*|\bkira(yi|m|miz|si|nin)?\b/g,' ODENECEK '],
 [/\b(uzun|kac|iki|2|haftadir|zamandir|suredir)\w*( \w+)? (gelmeyen|gelmiyor|ugrama)\w*|\bortadan kayb\w*|\bkaybol\w*|\baksat\w*|\bdevamsiz\w*|\bugrama\w*|\bkop(an|mak|uyor)\w*/g,' DEVAMSIZ '],
 [/\bgeleme\w*|\biptal\w*|\bvazgec\w*/g,' IPTAL '],
 [/\bgelme(yen|di|mis|yece)\w*|\bgelmiyor\w*|\beken\w*|\bkacir(an|di)\w*/g,' GELMEDI '],
 [/\bdeneme\w*|\bdeneyen\w*|\bilk ders\w*|\btanisma ders\w*/g,' DENEME '],
 [/\bkararsiz\w*|\bkarar vereme\w*|\bdusunen\w*|\bpotansiyel\w*|\bkaydolmayan\w*|\b(uye|kayit) olma(yan|di|mis)\w*/g,' KARARSIZ '],
 [/\buye ol(du|an|mus)\w*|\bkaydol\w*|\bkayit ol\w*|\byeni uye\w*|\byeni kayit\w*|\byeni gelen\w*/g,' YENIUYE '],
 [/\btelafi\w*/g,' TELAFI '],[/\bbekle(yen|me|yenler|iyor)\w*|\bbekliyor\w*|\bsirada\b|\byedek\w*/g,' BEKLEME '],
 [/\bizin\w*|\byerine kim\w*|\bhastalan\w*/g,' IZIN '],
 [/\bhoca\w*|\begitmen\w*|\bogretmen\w*|\bantrenor\w*|\bpersonel\w*|\bcalisan\w*/g,' EGITMEN '],
 [/\bmaas\w*|\bhakedis\w*|\bprim\w*/g,' HAKEDIS '],
 [/\bdondur\w*|\bdonmus\w*|\bara ver\w*/g,' DONDUR '],
 [/\bdogum gun\w*|\bkutla\w*/g,' DOGUM '],
 [/\b(ayril|birak)\w*|\bkaybet\w*|\bterk\w*/g,' AYRILAN '],
 [/\buyelig\w*|\buyelik\w*|\bpaket\w*/g,' PAKET '],
 [/\bbit(iyor|en|ecek|ti|mek)\w*|\bdolan\w*|\bdoluyor\w*|\baz kal\w*|\bsuresi dol\w*|\byenileme zaman\w*|\byenilenece\w*/g,' BITEN '],
 [/\byenile\w*/g,' YENILE '],
 [/\buye\w*|\bogrenci\w*|\bmusteri\w*|\bdanisan\w*/g,' UYE '],
 [/\bmusait\w*|\bbos\w*|\bkontenjan\w*|\byer (var|kal|aci|ayir)\w*|\bacik yer\w*/g,' BOS '],
 [/\bkalabalik\w*|\bdolu\w*|\byogun\w*|\bpopuler\w*|\btercih\w*/g,' DOLU '],
 [/\bsakin\w*|\btutmuyor\w*/g,' SAKIN '],
 [/\bcevre\w*( studyo\w*)?|\brakip\w*|\bdiger studyo\w*|\bbaska studyo\w*|\bcevredeki studyo\w*|\bpiyasa\w*|\bpazar\b/g,' RAKIP '],
 [/\bkar(imiz|im|i|li|dayiz)?\b|\belimde\w*|\bnet\b|\bzarar\w*|\bne kal(di|iyor)\w*|\bgelir gider\w*/g,' KAR '],
 [/\bgider(ler\w*|imiz|i)?\b|\bmasraf\w*|\bharc[ai]\w*|\btasarruf\w*/g,' GIDER '],
 [/\bciro\w*|\bgelir(imiz|im|ler\w*)?\b|\bkazan\w*|\bhasilat\w*|\btahsilat\w*|\bpara gir\w*|\bkasaya\b/g,' GELIR '],
 [/\breels\w*|\bvideo\w*|\bcekelim\w*|\btiktok\w*/g,' VIDEO '],
 [/\bpaylas\w*|\bpost\w*|\bicerik\w*|\bstory\w*|\bhikaye\w*|\bgonderi\w*/g,' PAYLAS '],
 [/\byorum\w*|\bpuan\w*|\byildiz\w*/g,' YORUM '],
 [/\bizlen\w*|\btuttu\b|\bbegenil\w*|\betkilesim\w*|\bistatistik\w*/g,' IZLENME '],
 [/\btakipci\w*/g,' TAKIPCI '],[/\bkampanya\w*|\bindirim\w*|\bpromosyon\w*|\bduyuru\w*/g,' KAMPANYA '],[/\breklam\w*/g,' REKLAM '],
 [/\bbugun\w*/g,' BUGUN '],[/\byarin\w*/g,' YARIN '],[/\bdun(ku|un)?\b/g,' DUN '],[/\bhaftaya\b|\bgelecek hafta\w*|\bonumuzdeki hafta\w*/g,' HAFTAYA '],
 [/\bfiyat\w*|\bucret\w*|\bkac para\b|\bne kadar(a|dir)?\b|\bkac lira\b|\bkac tl\b/g,' NEKADAR '],
 [/\bders\w*|\bseans\w*|\bgrup\w*/g,' DERS '],[/\brandevu\w*|\brezervasyon\w*/g,' RANDEVU '],
 [/\bstudyo\w*/g,' STUDYO ']
];
const BOS=new Set('biraz bana bize bir bi su bu o da de mi mu misin musun lutfen soyle soyler goster gosterir ver verir misiniz musunuz var ve ile icin icinde ya hani acaba peki sen siz ben biz benim bizim cok daha tane olan olarak listele cikar cikart bak bakar bilgi hakkinda istiyorum isterim ne hangi hangisi nedir neler'.split(' '));
const ZAYIF=new Set('kac kim kimler kimin kimi nasil neden nerede ne zaman hafta ay saat gun en toplam'.split(' '));
let SOZLUK=null;
const yakinMi=(a,b)=>{if(Math.abs(a.length-b.length)>1||a===b)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y||x===y.slice(1)||x.slice(1)===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))};
const SEL=/^(merhaba\w*|selam\w*|gunaydin|iyi (gunler|aksamlar)|alo|hey|peki|ya|tamam)( |$)/;
function parca(s){
  let h=duz(s);const h2=h.replace(SEL,'');if(h2.length>5)h=h2;
  if(SOZLUK)h=h.split(' ').map(w=>w.length<4||SOZLUK.has(w)?w:([...SOZLUK].find(x=>x.length>3&&x[0]===w[0]&&yakinMi(w,x))||w)).join(' ');
  let m=' '+h+' ';KAVRAM.forEach(([r,y])=>{m=m.replace(r,y)});
  const o=new Map();
  m.trim().split(/\s+/).forEach(w=>{if(!w||BOS.has(w))return;const kv=/^[A-Z]/.test(w);const st=kv?w:w.slice(0,5);const a=kv?2.4:ZAYIF.has(w)?.55:1;o.set(st,Math.max(o.get(st)||0,a))});
  return o;
}
const uclu=s=>{const m='  '+duz(s)+' ',o=new Set();for(let i=0;i<m.length-2;i++)o.add(m.slice(i,i+3));return o};
const IDF=new Map(),ORN=[];
BILGI.forEach(b=>{b.o.forEach(q=>ORN.push({b,v:parca(q),u:uclu(q),d:duz(q)}));const g=new Set();b.o.forEach(q=>parca(q).forEach((_,t)=>g.add(t)));g.forEach(t=>IDF.set(t,(IDF.get(t)||0)+1))});
SOZLUK=new Set();ORN.forEach(x=>x.d.split(' ').forEach(w=>SOZLUK.add(w)));
IDF.forEach((n,t)=>IDF.set(t,Math.log(1+BILGI.length/n)));
const idf=t=>IDF.get(t)??3.2;
function cos(a,b){let u=0,x=0,y=0;a.forEach((w,t)=>{const q=w*idf(t);x+=q*q;if(b.has(t))u+=q*b.get(t)*idf(t)});b.forEach((w,t)=>{const q=w*idf(t);y+=q*q});return x&&y?u/Math.sqrt(x*y):0}
function kapsam(a,b){let u=0,x=0;a.forEach((w,t)=>{const q=w*idf(t);x+=q;if(b.has(t))u+=q});return x?u/x:0}
const dice=(a,b)=>{let n=0;a.forEach(t=>b.has(t)&&n++);return 2*n/(a.size+b.size)};
const EK='(in|un|nin|nun|i|u|yi|yu|si|a|e|ya|ye|da|de|dan|den|ta|te|la|le|yla|yle|ne|na)?';
const ADLAR=KISI.map(p=>[new RegExp('\\b'+duz(p.ad)+EK+'\\b'),p]);
// 'gul', 'nur', 'ece' gibi adlar sıradan kelime değil; 'ipek' marka adıyla karışmasın
export function kisiBul(q){const m=duz(q);if(/ipek ?yolu|gecen ayla/.test(m))return null;const r=ADLAR.find(([x])=>x.test(m));return r?r[1]:null}

export function sirala(q,ajan){
  const v=parca(q),u=uclu(q),d=duz(q),en=new Map();
  ORN.forEach(x=>{let p=x.d===d?2:(.74*cos(v,x.v)+.26*dice(u,x.u))*(kapsam(v,x.v)<.42?.72:1);if(ajan&&x.b.a===ajan)p+=.02;if(p>(en.get(x.b)?.p||0))en.set(x.b,{b:x.b,p})});
  return [...en.values()].sort((a,b)=>b.p-a.p);
}
// bağlam: {son: son cevap, ajan}
export function anla(q,bag={}){
  const d=duz(q),son=bag.son;
  if(!d)return null;
  if(son&&son.t&&/^(tamam |evet |olur |ona |onlara |hadi )*(mesaj\w* )?(yaz\w*|gonder\w*|at\w*|onayla\w*|hazirla\w*)( mesaj\w*)?$|^(evet|olur|yazalim|gonderelim)( \w+)?$|^(ona|onlara) \w*( ?mesaj)? ?\w+$/.test(d))return{tip:'mesaj',c:son};
  const gun=/^(peki |ya )*(yarin|dun|bugun|bu hafta|haftaya|bu ay)( nasil| ne| durum ne| neler var)?$/.exec(d);
  if(gun&&son){const p=son.a==='program'||son.a==='mudur',h={yarin:son.id==='bosyer'?'yarinbos':'yarin',dun:'dun',bugun:p?(son.id==='yarinbos'?'bosyer':'bugunders'):son.a==='kasa'?'bugunkasa':'ozet','bu hafta':son.a==='kasa'?'haftaodeme':'hafta',haftaya:'denemehafta','bu ay':son.a==='kasa'?'gelir':son.a==='deneme'?'denemeay':son.id==='iptal'?'ayiptal':'ay'}[gun[2]];
    return{tip:'cevap',c:BILGI.find(b=>b.id===h)}}
  const p=kisiBul(q);if(p)return{tip:'cevap',c:p};
  if(/\b(hava (nasil|durumu)|mac\w*|(dolar|euro) (kac|ne|kuru)\w*|altin (kac|fiyat)|secim\w*|siyaset\w*|fikra\w*|saka\b|pizza\w*|yemek tarif\w*|burc\w*|film\w*|sarki\w*)\b/.test(d))return{tip:'yok',disi:true,oneri:['ozet','iptal','geciken'].map(i=>BILGI.find(b=>b.id===i)),p:0};
  const s=sirala(q,bag.ajan);
  if(s[0]&&s[0].p>=.48)return{tip:'cevap',c:s[0].b,p:s[0].p};
  if(s[0]&&s[0].p>=.33)return{tip:'yakin',c:s[0].b,oneri:s.slice(0,3).map(x=>x.b),p:s[0].p};
  return{tip:'yok',oneri:['ozet','iptal','geciken'].map(i=>BILGI.find(b=>b.id===i)),p:s[0]?.p||0};
}
