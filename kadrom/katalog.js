/* Ajan kataloğu. Kaynak: ../js/paketler.js (ana sitedeki "Dijital kadronu seç"). Biri değişirse diğeri de güncellenir. */
export const ORTAK = [
  ['Müşteri ve satış', [['Karşılama görevlisi', 'İlk soruları yanıtlar, müşteriyi doğru kişiye yönlendirir.'], ['Teklif hazırlayıcı', 'Müşterinin isteğine göre fiyat teklifi taslağı hazırlar.'], ['Teklif takipçisi', 'Yanıt gelmeyen teklifleri listeler, hatırlatma mesajı yazar.'], ['Eski müşteri kazanıcı', 'Uzun süredir gelmeyen müşterilere dönüş mesajı hazırlar.'], ['Şikâyet çözücü', 'Şikâyeti özetler, nazik bir yanıt ve çözüm önerir.']]],
  ['Sosyal medya', [['İçerik üreticisi', 'Gönderi fikri ve metin yazar.'], ['Haftalık planlayıcı', 'Hangi gün ne paylaşılacağını planlar.'], ['Reels senaristi', 'Kısa videolar için sahne sahne senaryo yazar.'], ['Yorum ve DM yanıtlayıcı', 'Yorum ve mesajlara yanıt hazırlar.'], ['Özel gün takipçisi', 'Bayram ve özel günleri önceden hatırlatır, metnini yazar.'], ['Rakip gözcüsü', 'Rakiplerin herkese açık paylaşımlarını izler, özetler.']]],
  ['Para ve evrak', [['Tahsilat takipçisi', 'Geciken ödemeleri listeler, hatırlatma mesajı hazırlar.'], ['Gelir-gider takipçisi', 'Gelir ve giderleri düzenler, aylık özet çıkarır.'], ['Fatura ve fiş düzenleyici', 'Fatura ve fişleri tarihine ve türüne göre sıralar.'], ['Ödeme günü hatırlatıcı', 'Kira, fatura ve vergi günlerini önceden haber verir.'], ['Sözleşme ve form hazırlayıcı', 'Sözleşme ve formların ilk taslağını hazırlar.']]],
  ['Randevu ve operasyon', [['Randevu planlayıcı', 'Uygun saatleri bulur, randevuları düzenler.'], ['Randevu hatırlatıcı', 'Randevusu yaklaşan müşteriye hatırlatma hazırlar.'], ['Vardiya planlayıcı', 'Çalışanların haftalık vardiya çizelgesini hazırlar.'], ['Günlük iş takipçisi', 'Günün işlerini listeler, kalanları hatırlatır.']]],
  ['Google ve reklam', [['Google yorum yanıtlayıcı', 'Google yorumlarına uygun yanıtlar yazar.'], ['Google profil bakıcısı', 'İşletme profilinizdeki eksikleri bulur, güncelleme önerir.'], ['Blog yazarı', 'Siteniz için aranan konularda yazı hazırlar.'], ['Reklam metni yazarı', 'Reklamlar için başlık ve metin seçenekleri yazar.']]],
  ['Personel ve eğitim', [['İlan ve CV eleyici', 'İş ilanı yazar, başvuruları ölçütlerinize göre sıralar.'], ['Yeni personel eğitmeni', 'Yeni başlayanlar için eğitim notları ve sorular hazırlar.'], ['Patron raporcusu', 'İşletmenin gününü ya da haftasını kısa raporla özetler.']]],
  ['Stok ve satın alma', [['Stok gözcüsü', 'Azalan ürünleri fark eder, haber verir.'], ['Sipariş hazırlayıcı', 'Eksik ürünler için sipariş listesi hazırlar.'], ['Fiyat karşılaştırıcı', 'Tedarikçi fiyatlarını yan yana koyar.']]]
]

export const SEKTORLER = [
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
]
