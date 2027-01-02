/* İpekyolu Media — paketlerin açılır ayrıntıları: avantajlar, dijital kadro seçimi, dahil olan / olmayan.
   Kart yazıları ve fiyatlar CRM'den gelir; buradaki ayrıntılar paket adına göre ilgili karta eklenir. */
(function () {
  'use strict';

  var SON = 'Domain ve hosting yenilemesi (ilk yıldan sonra)';
  var EK = 'Yeni modül, yeni sayfa grubu ve sonradan istenen ek özellikler (ayrıca fiyatlandırılır)';

  var PAKET = {
    varlik: {
      dahil: ['İşletmeye özel, mobil uyumlu web sitesi', 'Yönetici hesabı ve yönetim paneli', 'Randevu ve rezervasyon sistemi', 'İşletmeye özel hesaplama araçları', '1 yıl domain, 1 yıl hosting ve SSL kurulumu', '3 revizyon ve teslimden sonra 3 ay danışmanlık'],
      haric: [SON, 'SMS ve e-posta bildirim servislerinin ücretleri', 'Ücretli eklenti ve lisanslar', EK],
      not: 'Randevu, hesaplama aracı ve diğer özel özelliklerin kapsamı proje başında netleştirilir.'
    },
    tanitim: {
      dahil: ['İşletmeye özel, mobil uyumlu web sitesi', 'WhatsApp, sosyal medya ve Google Haritalar yönlendirmeleri', 'Randevu taleplerinin WhatsApp’a hazır mesajla iletilmesi', '1 yıl domain, 1 yıl hosting ve SSL kurulumu', '2 revizyon ve teslimden sonra 2 ay danışmanlık'],
      haric: [SON, 'Ücretli eklenti, lisans, SMS ve e-posta servisleri', EK],
      not: 'Bu pakette yönetici hesabı, yönetim paneli ve randevu sistemi yoktur. Bunlar için Dijital Varlık paketine bakabilirsiniz.'
    },
    kadro: {
      avantaj: [
        ['İşletmenize göre kadro', ['Ortak ajanlar ve sektörünüze özel ajanlar arasından 5 ajan seçersiniz', 'Seçtiğiniz ajanlar işletmenize göre yapılandırılır']],
        ['Tekrar eden işlere destek', ['İlk sorular, randevu hatırlatmaları ve tahsilat takibi gibi işlerde yardımcı olur', 'Sosyal medya metinlerini, teklifleri ve raporları hazırlar']],
        ['Kontrol sizde', ['Ajanlar yalnızca izin verdiğiniz hesaplara erişir', 'Önemli işlemlerde son onayı siz verirsiniz']],
        ['Kurulum ve destek bizden', ['Kurulumu uzaktan bağlantıyla yaparız, başlangıçta yanınızda oluruz', '5 revizyon hakkı ve 5 ay danışmanlık desteği']]
      ],
      dahil: ['İşletmeye özel, mobil uyumlu web sitesi ve yönetim paneli', 'Seçtiğiniz 5 ajanın yapılandırılması ve entegrasyonu', 'Claude altyapısının kurulumu ve başlangıç desteği', '1 yıl domain, 1 yıl hosting ve SSL kurulumu', '5 revizyon ve teslimden sonra 5 ay danışmanlık'],
      haric: ['Claude üyeliği (yaklaşık 20 USD): hesap işletmenizin adına açılır, ücretini işletmeniz öder', 'SMS, e-posta ve ajanların bağlandığı diğer ücretli servisler', SON, EK],
      not: 'Ajanların yapabilecekleri, kullanılan platformlara ve verdiğiniz hesap izinlerine bağlıdır. Önemli işlemlerde insan onayı öneririz.'
    },
    eticaret: {
      avantaj: [
        ['Ödeme altyapısı', ['İşletmenize uygun ödeme kuruluşu ve sanal POS için yönlendirme', 'Ödeme kuruluşu başvuru sürecinde rehberlik', 'Ödeme altyapısının sitenize bağlanması için kurulum desteği', 'Havale/EFT gibi alternatif ödeme yöntemlerinin ayarlanması']],
        ['Ürün içerik desteği', ['Ürün görsellerini hazırlama ve iyileştirme desteği', 'Yapay zekâ destekli ürün görselleri', 'Ürün tanıtım, banner ve kampanya görselleri', 'Ürün tanıtım videosu oluşturma desteği', 'Anlaşılır ve satış odaklı ürün açıklamaları için destek']],
        ['Şirketleşme ve yurt dışı satış', ['Türkiye’de şahıs veya limited şirket seçenekleri için yönlendirme', 'Yurt dışında şirket kurma süreçleri hakkında genel bilgi', 'Yurt dışına satışa başlangıç danışmanlığı', 'Ödeme alma, operasyon ve satış kanallarını değerlendirme desteği']],
        ['Yönetilebilir mağaza', ['Ürün, kategori, stok, fiyat ve siparişler tek panelde', 'Kampanya ve indirim yönetimi', 'Müşteri ve sipariş süreçlerinin düzenli takibi', 'Mağazayı kendi ekibinizle yürütebileceğiniz altyapı']]
      ],
      dahil: ['İşletmeye özel, mobil uyumlu e-ticaret sitesi', 'Ürün, stok, sipariş ve kampanya yönetim paneli', 'Ödeme altyapısı ve sanal POS için kurulum desteği', 'Ürün görseli ve video desteği (adet ve format proje başında belirlenir)', 'Şirketleşme ve yurt dışı satış için yönlendirme', '1 yıl domain, 1 yıl hosting ve SSL kurulumu', '3 revizyon ve teslimden sonra 3 ay danışmanlık'],
      haric: ['Şirket kuruluşu ve resmî işlem masrafları', 'Muhasebeci (mali müşavir), vergi ve hukuk giderleri', 'Ödeme kuruluşu ve sanal POS komisyonları', 'Kargo ücretleri', 'SMS ve e-posta bilgilendirme servislerinin ücretleri', 'Ücretli eklenti, lisans ve abonelikler', 'Fiziksel ürün çekimi, stüdyo, model ve mekân giderleri', SON, EK],
      not: 'Şirket kuruluşu konusundaki desteğimiz bilgilendirme ve yönlendirmedir. Resmî işlemleri yetkili mali müşavirler, hukukçular ve ilgili kurumlar yürütür.'
    }
  };

  var ORTAK = [
    ['Müşteri ve satış', [['Karşılama görevlisi', 'İlk soruları yanıtlar, müşteriyi doğru kişiye yönlendirir.'], ['Teklif hazırlayıcı', 'Müşterinin isteğine göre fiyat teklifi taslağı hazırlar.'], ['Teklif takipçisi', 'Yanıt gelmeyen teklifleri listeler, hatırlatma mesajı yazar.'], ['Eski müşteri kazanıcı', 'Uzun süredir gelmeyen müşterilere dönüş mesajı hazırlar.'], ['Şikâyet çözücü', 'Şikâyeti özetler, nazik bir yanıt ve çözüm önerir.']]],
    ['Sosyal medya', [['İçerik üreticisi', 'Gönderi fikri ve metin yazar.'], ['Haftalık planlayıcı', 'Hangi gün ne paylaşılacağını planlar.'], ['Reels senaristi', 'Kısa videolar için sahne sahne senaryo yazar.'], ['Yorum ve DM yanıtlayıcı', 'Yorum ve mesajlara yanıt hazırlar.'], ['Özel gün takipçisi', 'Bayram ve özel günleri önceden hatırlatır, metnini yazar.'], ['Rakip gözcüsü', 'Rakiplerin herkese açık paylaşımlarını izler, özetler.']]],
    ['Para ve evrak', [['Tahsilat takipçisi', 'Geciken ödemeleri listeler, hatırlatma mesajı hazırlar.'], ['Gelir-gider takipçisi', 'Gelir ve giderleri düzenler, aylık özet çıkarır.'], ['Fatura ve fiş düzenleyici', 'Fatura ve fişleri tarihine ve türüne göre sıralar.'], ['Ödeme günü hatırlatıcı', 'Kira, fatura ve vergi günlerini önceden haber verir.'], ['Sözleşme ve form hazırlayıcı', 'Sözleşme ve formların ilk taslağını hazırlar.']]],
    ['Randevu ve operasyon', [['Randevu planlayıcı', 'Uygun saatleri bulur, randevuları düzenler.'], ['Randevu hatırlatıcı', 'Randevusu yaklaşan müşteriye hatırlatma hazırlar.'], ['Vardiya planlayıcı', 'Çalışanların haftalık vardiya çizelgesini hazırlar.'], ['Günlük iş takipçisi', 'Günün işlerini listeler, kalanları hatırlatır.']]],
    ['Google ve reklam', [['Google yorum yanıtlayıcı', 'Google yorumlarına uygun yanıtlar yazar.'], ['Google profil bakıcısı', 'İşletme profilinizdeki eksikleri bulur, güncelleme önerir.'], ['Blog yazarı', 'Siteniz için aranan konularda yazı hazırlar.'], ['Reklam metni yazarı', 'Reklamlar için başlık ve metin seçenekleri yazar.']]],
    ['Personel ve eğitim', [['İlan ve CV eleyici', 'İş ilanı yazar, başvuruları ölçütlerinize göre sıralar.'], ['Yeni personel eğitmeni', 'Yeni başlayanlar için eğitim notları ve sorular hazırlar.'], ['Patron raporcusu', 'İşletmenin gününü ya da haftasını kısa raporla özetler.']]],
    ['Stok ve satın alma', [['Stok gözcüsü', 'Azalan ürünleri fark eder, haber verir.'], ['Sipariş hazırlayıcı', 'Eksik ürünler için sipariş listesi hazırlar.'], ['Fiyat karşılaştırıcı', 'Tedarikçi fiyatlarını yan yana koyar.']]]
  ];

  var SEKTOR = [
    ['Hukuk ve mali işler', [
      ['Hukuk', [['Duruşma ve süre takipçisi', 'Duruşma ve süreleri listeler, önceden hatırlatır.'], ['Dilekçe taslakçısı', 'Avukatın inceleyeceği dilekçe taslağı hazırlar.'], ['Dosya özetleyicisi', 'Uzun dosyaları kısa ve düzenli özetler.'], ['İçtihat araştırmacısı', 'Konuyla ilgili kararları arar, kaynağıyla listeler.'], ['Müvekkil bilgilendiricisi', 'Dosyadaki gelişmeyi sade bir dille müvekkile yazar.']]],
      ['Muhasebeci', [['Beyanname takvimcisi', 'Beyanname günlerini takip eder, hatırlatır.'], ['Eksik evrak isteyici', 'Eksik evrakları belirler, mükelleften ister.'], ['Mükellef bilgilendirici', 'Mükelleflere ödeme ve tarih bilgisi hazırlar.'], ['Mevzuat takipçisi', 'Mevzuat değişikliklerini izler, özetler.'], ['Bordro hazırlayıcı', 'Bordro bilgilerini toplar, kontrole hazır hâle getirir.']]],
      ['Sigortacı', [['Poliçe yenileme takipçisi', 'Süresi dolacak poliçeleri önceden haber verir.'], ['Teklif karşılaştırıcısı', 'Sigorta tekliflerini yan yana koyar.'], ['Hasar dosyası takipçisi', 'Hasar dosyalarının aşamasını ve eksik evrakını izler.']]]
    ]],
    ['Çocuk ve eğitim', [
      ['Anaokulu', [['Veli bülteni yazarı', 'Haftalık veli bültenini hazırlar.'], ['Günlük rapor hazırlayıcısı', 'Öğretmen notlarından günlük veli raporu yazar.'], ['Etkinlik planlayıcısı', 'Yaş grubuna uygun etkinlik planı önerir.'], ['Yemek listesi hazırlayıcısı', 'Aylık yemek listesi taslağı hazırlar.'], ['Kayıt takipçisi', 'Kayıt görüşmesi yapılan aileleri takip eder.']]],
      ['Kurs ve etüt', [['Devamsızlık takipçisi', 'Devamsızlıkları listeler, veliye mesaj hazırlar.'], ['Sınav analizcisi', 'Sınav sonuçlarından eksik konuları çıkarır.'], ['Ödev hazırlayıcı', 'Konuya ve seviyeye göre ödev hazırlar.']]],
      ['Bebek ve oyuncak mağazaları', [['Hediye önericisi', 'Bütçeye ve yaşa göre hediye önerir.'], ['Yaşa göre ürün önericisi', 'Çocuğun yaşına uygun ürünleri sıralar.'], ['Ürün açıklaması yazarı', 'Ürünler için anlaşılır açıklamalar yazar.'], ['Garanti ve iade takipçisi', 'Garanti ve iade taleplerini takip eder.']]]
    ]],
    ['Emlak, turizm ve etkinlik', [
      ['Emlakçı', [['İlan yazarı', 'Ev bilgilerinden ilan metni hazırlar.'], ['Alıcı ve ev eşleştiricisi', 'Alıcının isteğine uyan evleri listeler.'], ['Yer gösterme planlayıcısı', 'Yer gösterme randevularını sıraya koyar.'], ['Kira yenileme takipçisi', 'Yenilenecek kira sözleşmelerini önceden haber verir.']]],
      ['Otel ve tur', [['Rezervasyon yanıtlayıcı', 'Rezervasyon sorularına yanıt hazırlar.'], ['Çok dilli misafir asistanı', 'Misafir sorularını farklı dillerde yanıtlar.'], ['Gezi programcısı', 'Misafirin süresine göre gezi programı önerir.']]],
      ['Düğün salonu', [['Tarih ve kapora takipçisi', 'Dolu tarihleri ve alınan kaporaları takip eder.'], ['Davetli listesi düzenleyicisi', 'Davetli listesini ve masa düzenini hazırlar.'], ['Tedarikçi koordinatörü', 'Çiçek, müzik ve ikram gibi tedarikçi işlerini takip eder.']]]
    ]],
    ['Sağlık ve güzellik', [
      ['Diş kliniği', [['Kontrol hatırlatıcısı', 'Kontrol zamanı gelen hastaları listeler.'], ['Tedavi planı anlatıcısı', 'Hekimin planını hastanın anlayacağı dille yazar.'], ['Laboratuvar takipçisi', 'Laboratuvardaki işlerin teslim gününü izler.'], ['Taksit takipçisi', 'Yaklaşan ve geciken taksitleri listeler.']]],
      ['Estetik kliniği', [['Ön görüşme hazırlayıcısı', 'Görüşme öncesi bilgileri toplar, özetler.'], ['İşlem sonrası takipçisi', 'İşlem sonrası arama ve kontrol günlerini hatırlatır.'], ['Yabancı hasta yazışmacısı', 'Yabancı hastalarla yazışmaları kendi dillerinde hazırlar.']]],
      ['Veteriner', [['Aşı takvimcisi', 'Aşı zamanı gelen hayvanları listeler.'], ['Pet sahibi bilgilendiricisi', 'Bakım ve kontrol bilgilerini sahibine yazar.'], ['Mama ve ilaç stokçusu', 'Azalan mama ve ilaçları haber verir.']]],
      ['Kuaför ve güzellik merkezi', [['Seans takipçisi', 'Müşterinin kalan seanslarını takip eder.'], ['Paket bitiş hatırlatıcı', 'Paketi biten müşteriye yenileme mesajı hazırlar.'], ['Boş koltuk doldurucu', 'Boş saatler için uygun müşterilere davet hazırlar.']]],
      ['Pilates ve spor salonları', [['Ders programcısı', 'Haftalık ders programını hazırlar.'], ['Deneme dersi takipçisi', 'Deneme dersine gelenleri takip eder.'], ['Üyelik yenileyicisi', 'Üyeliği bitecekleri listeler, yenileme mesajı yazar.']]]
    ]],
    ['Otomotiv', [
      ['Lastikçi', [['Mevsim lastiği hatırlatıcı', 'Lastik değişim zamanı gelince müşteriye haber hazırlar.'], ['Lastik oteli takipçisi', 'Saklanan lastiklerin yerini ve sahibini takip eder.'], ['Ebat ve stok bulucu', 'Araca uygun ebadı ve stoktaki lastiği bulur.']]],
      ['Yıkama ve kaplama', [['Sıra yöneticisi', 'Gün içindeki araç sırasını düzenler.'], ['Abonelik takipçisi', 'Abone müşterilerin kalan haklarını izler.'], ['Bakım hatırlatıcı', 'Kaplama bakım zamanını hatırlatır.']]],
      ['Servis', [['Araç geçmişi tutucu', 'Aracın geçmiş işlemlerini düzenli tutar.'], ['Parça takipçisi', 'Beklenen parçaların durumunu izler.'], ['Aracınız hazır habercisi', 'Araç hazır olunca müşteri mesajını hazırlar.']]],
      ['Galeri', [['İlan yazarı', 'Araç bilgilerinden ilan metni hazırlar.'], ['Alıcı eşleştirici', 'Alıcının isteğine uyan araçları listeler.'], ['Ekspertiz özetleyici', 'Ekspertiz raporunu sade bir dille özetler.']]]
    ]],
    ['Yeme-içme ve market', [
      ['Market', [['Son kullanma tarihi gözcüsü', 'Tarihi yaklaşan ürünleri haber verir.'], ['Haftalık indirim hazırlayıcı', 'Haftanın indirim listesini ve metnini hazırlar.'], ['Veresiye takipçisi', 'Veresiye hesaplarını düzenler, hatırlatma yazar.'], ['Raf etiketi hazırlayıcı', 'Ürün ve fiyat etiketlerini hazırlar.']]],
      ['Restoran ve kafe', [['Menü yazarı', 'Ürünler için menü açıklamaları yazar.'], ['Rezervasyon takipçisi', 'Rezervasyonları düzenler, hatırlatma hazırlar.'], ['Porsiyon maliyetçisi', 'Malzeme fiyatlarından porsiyon maliyetini hesaplar.']]]
    ]],
    ['Usta ve teknik servis', [
      ['Tadilat, klima ve tesisat', [['Keşif planlayıcı', 'Keşif randevularını bölgeye göre sıralar.'], ['Metraj ve teklifçi', 'Ölçülerden metraj ve teklif taslağı çıkarır.'], ['Periyodik bakım hatırlatıcı', 'Bakım zamanı gelen müşterileri listeler.'], ['Garanti takipçisi', 'Yapılan işlerin garanti sürelerini izler.']]]
    ]],
    ['Kurumlar', [
      ['Sendika', [['Üye soruları yanıtlayıcı', 'Üyelerin sık sorularına yanıt hazırlar.'], ['Toplu sözleşme özetleyici', 'Sözleşme maddelerini sade bir dille özetler.'], ['Duyuru yazarı', 'Üyelere gidecek duyuru metinlerini yazar.'], ['Toplantı tutanakçısı', 'Toplantı notlarını tutanağa dönüştürür.']]],
      ['Vakıf ve dernek', [['Bağışçı teşekkürcüsü', 'Bağışçılara teşekkür mesajı hazırlar.'], ['Proje ve hibe yazarı', 'Proje ve hibe başvurusu taslağı yazar.'], ['Gönüllü koordinatörü', 'Gönüllülerin görev ve günlerini düzenler.'], ['Etkinlik duyurucusu', 'Etkinlik duyurularını hazırlar.'], ['Faaliyet raporcusu', 'Yapılan çalışmaları rapora dönüştürür.']]]
    ]]
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ul(a, c) { return '<ul class="' + c + '">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function tur(ad) { return /kadro/i.test(ad) ? 'kadro' : /ticaret/i.test(ad) ? 'eticaret' : /varl[ıi]k/i.test(ad) ? 'varlik' : /tan[ıi]t[ıi]m/i.test(ad) ? 'tanitim' : null; }
  function ajan(a, yer) {
    return '<button type="button" class="aj" aria-pressed="false" data-id="' + esc(yer + '|' + a[0]) + '"><b>' + esc(a[0]) + '</b><span>' + esc(a[1]) + '</span></button>';
  }
  function grup(ad, liste, yer) {
    return '<div class="ajg"><h5>' + esc(ad) + '</h5><div class="ajl">' + liste.map(function (a) { return ajan(a, yer); }).join('') + '</div></div>';
  }

  var GOVDE = {
    avantaj: function (p) {
      return '<div class="av">' + p.avantaj.map(function (g) { return '<div><h5>' + esc(g[0]) + '</h5>' + ul(g[1], 'pd__l') + '</div>'; }).join('') + '</div>';
    },
    kadro: function () {
      return '<p class="pd__t">En fazla 5 ajan seçin. Karar veremezseniz görüşmede birlikte belirleriz.</p>' +
        '<label class="ajs" for="aj-sek">Sektörünüz<select id="aj-sek"><option value="">Seçiniz</option>' +
        SEKTOR.map(function (g, i) {
          return '<optgroup label="' + esc(g[0]) + '">' + g[1].map(function (s, j) { return '<option value="' + i + '-' + j + '">' + esc(s[0]) + '</option>'; }).join('') + '</optgroup>';
        }).join('') + '</select></label><div id="aj-oz" aria-live="polite"></div>' +
        '<h4 class="ajh">Her işletmeye uygun ajanlar</h4>' + ORTAK.map(function (g) { return grup(g[0], g[1], ''); }).join('') +
        '<div class="ajb"><p role="status" id="aj-say">0 / 5 ajan seçildi</p><a class="btn btn--silk btn--sm" id="aj-tek" href="#teklif">Bu kadroyla teklif iste</a></div>' +
        '<p class="pd__t"><a href="/kadrom/">Dijital Kadrom’u canlı deneyin →</a></p>';
    },
    kapsam: function (p) {
      return '<div class="kp"><div><h5>Pakete dahil, bizden</h5>' + ul(p.dahil, 'pd__l pd__l--v') + '</div><div><h5>Pakete dahil değil, işletmenize ait</h5>' + ul(p.haric, 'pd__l pd__l--y') + '</div></div><p class="pd__t">' + esc(p.not) + '</p>';
    }
  };
  var ADLAR = { avantaj: 'Avantajları incele', kadro: 'Dijital kadronu seç', kapsam: 'Neler dahil, neler değil?' };
  var BASLIK = { avantaj: 'Avantajlar', kadro: 'Dijital kadronu seç', kapsam: 'Neler dahil, neler değil?' };

  window.ipkPaketler = function () {
    var acik = null, secili = [];

    function kapat(odak) {
      if (!acik) return;
      acik.panel.hidden = true; acik.btn.setAttribute('aria-expanded', 'false');
      if (odak) { acik.btn.focus({ preventScroll: true }); acik.btn.scrollIntoView({ block: 'center' }); }
      acik = null;
    }
    document.querySelectorAll('#paketler .pk__c').forEach(function (kart) {
      var ad = kart.querySelector('h3').textContent, t = tur(ad), p = PAKET[t];
      if (!p) return;
      var kutu = document.createElement('div'), son = kart;
      kutu.className = 'pk__x';
      ['avantaj', 'kadro', 'kapsam'].forEach(function (k) {
        if ((k === 'avantaj' && !p.avantaj) || (k === 'kadro' && t !== 'kadro')) return;
        if (k === 'kadro') { /* seçim robotlu kadro sayfasında yapılır */
          var y = document.createElement('a');
          y.href = '/kadrom/#kadro'; y.textContent = ADLAR[k]; kutu.appendChild(y);
          return;
        }
        var id = 'pd-' + t + '-' + k, b = document.createElement('button'), d = document.createElement('div');
        b.type = 'button'; b.textContent = ADLAR[k]; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', id);
        d.className = 'pd'; d.id = id; d.hidden = true; d.setAttribute('role', 'region'); d.setAttribute('aria-label', ad + ': ' + BASLIK[k]);
        d.innerHTML = '<div class="pd__h"><div><p class="pk__k">' + esc(ad) + '</p><h4>' + BASLIK[k] + '</h4></div><button type="button" class="pd__x">Kapat</button></div>' + GOVDE[k](p);
        son.insertAdjacentElement('afterend', d); son = d;
        d.querySelector('.pd__x').addEventListener('click', function () { kapat(true); });
        b.addEventListener('click', function () {
          var ayni = acik && acik.btn === b; kapat(false); if (ayni) return;
          d.hidden = false; b.setAttribute('aria-expanded', 'true'); acik = { panel: d, btn: b };
          d.scrollIntoView({ block: 'start' });
        });
        kutu.appendChild(b);
      });
      kart.insertBefore(kutu, kart.querySelector('.pk__go'));
    });

    var kp = document.getElementById('pd-kadro-kadro');
    if (!kp) return;
    var say = kp.querySelector('#aj-say'), oz = kp.querySelector('#aj-oz');
    function ciz(uyari) {
      kp.querySelectorAll('.aj').forEach(function (b) { b.setAttribute('aria-pressed', String(secili.indexOf(b.dataset.id) > -1)); });
      say.textContent = uyari || (secili.length + ' / 5 ajan seçildi');
    }
    kp.addEventListener('click', function (e) {
      var b = e.target.closest('.aj'); if (!b) return;
      var i = secili.indexOf(b.dataset.id);
      if (i > -1) secili.splice(i, 1);
      else if (secili.length >= 5) return ciz('5 ajan doldu. Önce birini kaldırın.');
      else secili.push(b.dataset.id);
      ciz();
    });
    kp.querySelector('#aj-sek').addEventListener('change', function () {
      var v = this.value.split('-'), s = v.length === 2 ? SEKTOR[v[0]][1][v[1]] : null;
      oz.innerHTML = s ? '<h4 class="ajh">Sektörünüze özel ajanlar</h4>' + grup(s[0], s[1], s[0]) : '';
      ciz();
    });
    kp.querySelector('#aj-tek').addEventListener('click', function () {
      var sel = document.getElementById('f-hz'), ms = document.getElementById('f-ms');
      var ad = kp.previousElementSibling; while (ad && !ad.matches('.pk__c')) ad = ad.previousElementSibling;
      if (ad) sel.value = ad.querySelector('h3').textContent;
      var diger = ms.value.replace(/^Seçtiğim dijital kadro:.*\n?/, '');
      if (secili.length) ms.value = 'Seçtiğim dijital kadro: ' + secili.map(function (x) { x = x.split('|'); return x[1] + (x[0] ? ' (' + x[0] + ')' : ''); }).join(', ') + '\n' + diger;
      else ms.value = diger;
    });
  };
})();
