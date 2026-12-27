/* Dijital Kadrom, sektör paketleri.
   Bütün işletme adları, kişiler ve rakamlar örnektir.
   Süslü parantezli alanlar {isletme} kullanıcının girdiği bilgiyle dolar. */

export const ORTAK_ALAN = [
  {id:'isletme', etiket:'İşletmenizin adı'},
  {id:'yetkili', etiket:'Size nasıl hitap edelim?'},
  {id:'semt', etiket:'Semt / şehir'},
  {id:'saat', etiket:'Çalışma saatleri'},
  {id:'tel', etiket:'WhatsApp numaranız'}
];

export const SEKTOR = {

/* ======================= PİLATES ======================= */
pilates:{
  ad:'Pilates stüdyosu', kisa:'Pilates', renk:'#FF6FA8', kisi:'üye', kisiler:'üyeler',
  varsayilan:{isletme:'Nefes Pilates', yetkili:'Elif Hanım', semt:'Çankaya, Ankara', saat:'hafta içi 07.00–21.00, cumartesi 09.00–15.00', tel:'0 5xx xxx xx xx',
    deneme:'ücretsiz', paket:'8 derslik paket 4.800 TL', kapasite:'6', mesaj:25, randevu:40},
  alan:[{id:'deneme', etiket:'Deneme dersi ücreti'},{id:'paket', etiket:'En çok satan paket ve fiyatı'},{id:'kapasite', etiket:'Bir derste kaç reformer var?'}],
  ajan:{
    mudur:['Stüdyo Müdürü','Günü özetler, işi ekibe dağıtır'],
    resepsiyon:['Resepsiyon','WhatsApp ve DM sorularını cevaplar'],
    takvim:['Ders Programı','Rezervasyon, iptal ve telafi'],
    kasa:['Kasa','Ödemeler, biten paketler, hatırlatma'],
    pazarlama:['Sosyal Medya','Haftalık paylaşım ve Reels fikri'],
    takip:['Üye Takibi','Gelmeyen üyeyi geri kazanır, yorum ister'],
    ekstra:['Eğitmen Koordinatörü','İzin, yerine bakacak eğitmen, ders sayısı']
  },
  sss:[
    {k:['fiyat','ucret','kac para','ne kadar','paket','aylik','tl','pahali'], s:'Fiyatlarınız nedir?', c:'En çok tercih edilen {paket}. Tek ders, 4, 8 ve 12 derslik paketlerimiz var; paket büyüdükçe ders başı ücret düşüyor. Size uygun paketi deneme dersinden sonra birlikte seçelim mi?'},
    {k:['deneme','deneme dersi','ilk ders','tanisma','ucretsiz','denemek','bedava'], s:'Deneme dersi var mı?', c:'Var, deneme dersimiz {deneme}. 50 dakika sürüyor; eğitmenimiz duruşunuza bakıp size uygun seviyeyi öneriyor. Bu hafta için boş saatleri göndermemi ister misiniz?'},
    {k:['hic yapmadim','yeni basla','baslangic','acemi','ilk kez','ilk defa','ilk kere','bilmiyorum','tecrube'], s:'Hiç pilates yapmadım, başlayabilir miyim?', c:'Elbette. Başlangıç seviyesindeki gruplarda reformeri tanıyarak başlıyoruz; yaylar hafif ayarlanıyor, eğitmen her hareketi gösteriyor. İlk 3-4 derste aleti rahatça kullanmaya başlarsınız.'},
    {k:['kac kisi','kisilik','grup','kalabalik','kapasite','birebir','ozel ders','duet'], s:'Dersler kaç kişilik?', c:'Grup derslerimiz en fazla {kapasite} kişilik, yani her reformerde bir kişi. İsterseniz birebir ya da iki kişilik düet ders de ayarlayabiliriz.'},
    {k:['sonuc','ne zaman','kac seans','kac derste','fark','etki'], s:'Kaç derste sonuç görürüm?', c:'Haftada 2-3 ders yapan üyelerimiz genelde ilk ayın sonunda duruş ve esneklikte fark hissediyor, 2-3 ay içinde vücutta sıkılaşmayı görüyor. Düzenli gelmek en önemli kısım.'},
    {k:['kilo','zayifla','kalori','yag','incel','sikilas'], s:'Pilates kilo verdirir mi?', c:'Pilates kasları güçlendirip vücudu sıkılaştırır, duruşu düzeltir. Kilo vermek için beslenme ve kardiyo ile birlikte düşünmek en doğrusu; eğitmenimiz hedefinize göre ders sıklığını önerebilir.'},
    {k:['bel','fitik','boyun','skolyoz','agri','sakat','ameliyat','diz','omurga'], s:'Bel fıtığım var, yapabilir miyim?', c:'Önce doktorunuzun onayını almanızı rica ederiz. Onaydan sonra eğitmenimize durumunuzu anlatın; başlangıçta birebir derslerle size uygun programı kuruyoruz.'},
    {k:['hamile','gebe','dogum sonrasi','lohusa','bebek'], s:'Hamileyken pilates yapabilir miyim?', c:'Doktorunuz onay verdiyse evet. Hamilelik ve doğum sonrası için ayrı, daha hafif bir program uyguluyoruz; ilk dersi birebir yapmanızı öneriyoruz.'},
    {k:['iptal','gelemeyece','erte','telafi','yetis','gec kal'], s:'Dersi iptal edersem ne olur?', c:'Dersten en az 12 saat önce haber verirseniz dersiniz yanmaz, telafi hakkınız kalır. Daha geç iptallerde ders paketinizden düşer. İptal için bu numaraya yazmanız yeterli.'},
    {k:['rezervasyon','yer ayir','randevu','kayit','nasil gel','yer var','bos yer','musait','saatler'], s:'Nasıl yer ayırtırım?', c:'Bu sohbetten yazmanız yeterli: gün ve saat söyleyin, boş reformer varsa hemen ayırırım ve size onay mesajı gelir. Ders saatlerimiz {saat}.'},
    {k:['ne giy','kiyafet','corap','havlu','getir','yanimda'], s:'Derse ne giymeliyim?', c:'Vücudu saran, rahat spor kıyafeti yeterli. Kaymaz tabanlı pilates çorabı öneriyoruz (stüdyoda da satıyoruz). Su şişenizi getirin, havlu bizden.'},
    {k:['ne kadar sur','dakika','sure','kac dk'], s:'Bir ders ne kadar sürüyor?', c:'Grup derslerimiz 50 dakika. Ders bitiminde 10 dakika ara olduğu için erken gelip rahatça hazırlanabilirsiniz.'},
    {k:['adres','nerede','konum','yol','park','otopark','metro'], s:'Stüdyonuz nerede?', c:'{isletme}, {semt} adresinde. Konumu WhatsApp\'tan hemen gönderebilirim; yakında ücretsiz park yeri de var.'},
    {k:['erkek','bay','kadin','karma'], s:'Erkekler de katılabiliyor mu?', c:'Evet, pilates herkes için. Karma gruplarımızın yanında sadece kadınlara özel saatlerimiz de var.'},
    {k:['dondur','tatil','sehir disi','uzat','sure dol','gecerlilik'], s:'Paketimi dondurabilir miyim?', c:'8 ve 12 derslik paketlerde bir kez, 2 haftaya kadar dondurma hakkınız var. Tatile çıkmadan önce yazmanız yeterli.'},
    {k:['reformer','mat','fark','aletli','aletsiz','cadillac'], s:'Reformer ile mat pilates farkı ne?', c:'Mat pilates vücut ağırlığıyla yapılır. Reformerde yaylı direnç var; hem destek alırsınız hem kasları daha hedefli çalıştırırsınız. Başlangıçta reformer genelde daha kolay öğrenilir.'},
    {k:['odeme','kart','taksit','havale','nakit','eft'], s:'Ödemeyi nasıl yapabilirim?', c:'Kredi kartı, havale ve nakit kabul ediyoruz. 8 ve 12 derslik paketlerde karta 3 taksit yapılabiliyor.'},
    {k:['hediye','arkadas','davet','getir','kampanya','indirim'], s:'Arkadaşımı getirirsem indirim var mı?', c:'Var. Arkadaşınızı getirdiğinizde o paket alırsa ikinize de birer ders hediye ediyoruz.'}
  ],
  sablon:{
    mesaj:[
      'Merhaba {ad} 🌿 {isletme} ailesine hoş geldiniz! Yarınki dersiniz için kaymaz çorabınızı unutmayın, su bizden. Herhangi bir sorunuz olursa bu numaradan yazabilirsiniz.',
      'Merhaba {ad}, deneme dersinize gelip bizi tanıdığınız için çok teşekkür ederiz. Eğitmenimizin önerisi haftada 2 ders. Size uygun gün ve saatleri yazarsanız paketinizi hemen hazırlayalım.'
    ],
    hatirlatma:[
      'Merhaba {ad}, yarın saat 18.30\'daki reformer dersinizi hatırlatırız. Gelemeyecekseniz 12 saat öncesine kadar yazarsanız dersiniz yanmaz. Görüşmek üzere! — {isletme}',
      'Merhaba {ad}, paketinizde son 1 dersiniz kaldı. Ritminizi bozmamak için yeni paketinizi şimdiden ayırtalım mı? Bu hafta yenileyenlere 1 ders hediye 🎁'
    ],
    kampanya:[
      '☀️ Sabahları kendinize ayırın! {isletme}\'de 07.00 ve 08.00 derslerinde bu ay ders başı %15 indirim. Yerinizi ayırtmak için bu mesaja "sabah" yazın.',
      '👯 Arkadaşını getir: Birlikte gelin, arkadaşınız paket alırsa ikinize de 1 ders hediye. Sadece bu ay, {semt} {isletme}\'de.'
    ]
  },
  gun:[
    ['07.00','takvim','Bugünün {gunders} dersini kontrol ettim. 07.00 dersinde 1 reformer boş; bekleme listesindeki Zeynep Hanım\'a teklif gönderdim.'],
    ['07.40','resepsiyon','Gece gelen {gece} mesajı cevapladım. 3 kişi deneme dersi istiyor, ikisi bugüne yazıldı.'],
    ['08.30','mudur','Günaydın {yetkili}. Bugün {gunders} ders, {deneme_s} deneme dersi, 2 ödeme hatırlatması var. Önemli tek konu: Ayşe Hoca öğleden sonra izinli.'],
    ['09.15','ekstra','Ayşe Hoca\'nın 17.00 dersi için Selin Hoca\'yı ayarladım, derse kayıtlı 5 üyeye bilgi verdim.'],
    ['11.00','kasa','Paketi biten 4 üyeye nazik bir yenileme mesajı gönderdim. 2\'si yeniledi: {ciro} tahsil edildi.'],
    ['12.30','pazarlama','Bu haftanın Reels fikri hazır: "Masa başında 30 saniyede omuz açma". Metni ve 3 kapak önerisini onayınıza bıraktım.'],
    ['14.00','resepsiyon','Öğle saatlerinde {ogle} soru geldi: fiyat, park yeri, bel fıtığı. Hepsine stüdyonun bilgisiyle cevap verdim.'],
    ['16.20','takip','3 haftadır gelmeyen 5 üyeye "Sizi özledik" mesajı attım. Biri yarın 19.30\'a yazıldı.'],
    ['18.00','takvim','Akşam derslerinde 2 iptal geldi, ikisini de telafiye çevirdim. 19.30 dersi tam dolu.'],
    ['20.30','takip','Bugün derse gelen ve memnun kalan 3 üyeye Google yorumu ricası gönderdim. 1 yeni 5 yıldızlı yorum geldi.'],
    ['21.10','mudur','Gün özeti: {mesaj} mesaj cevaplandı, {gunders} ders yapıldı, {ciro} tahsilat. Yarın için yapmanız gereken tek şey: Reels metnini onaylamak.']
  ],
  video:{sorun:['23.47','"Yarın 10\'da yer var mı?"','Siz uyurken mesajlar birikir'],cevap:['Resepsiyon cevapladı','Ders Programı yer ayırdı','Kasa paketi yeniledi'],ozet:'Günaydın! Gece 7 mesaj cevaplandı, 3 deneme dersi yazıldı.'}
},

/* ======================= AVUKAT ======================= */
avukat:{
  ad:'Avukatlık bürosu', kisa:'Avukat', renk:'#F2C14E', kisi:'müvekkil', kisiler:'müvekkiller',
  varsayilan:{isletme:'Örnek Hukuk Bürosu', yetkili:'Av. Deniz Hanım', semt:'Kızılay, Ankara', saat:'hafta içi 09.00–18.00', tel:'0 5xx xxx xx xx',
    alanlar:'aile, iş ve kira hukuku', ilk:'ücretli; ücret görüşme öncesinde bildirilir', online:'yapılabiliyor', mesaj:15, randevu:12},
  alan:[{id:'alanlar', etiket:'Çalıştığınız hukuk alanları'},{id:'ilk', etiket:'İlk görüşme ücreti nasıl?'},{id:'online', etiket:'Online görüşme yapıyor musunuz?'}],
  ajan:{
    mudur:['Büro Müdürü','Günü özetler, işi ekibe dağıtır'],
    resepsiyon:['Sekreterya','Gelen soruları ilk elden karşılar'],
    takvim:['Randevu ve Takvim','Görüşme, duruşma ve toplantı takvimi'],
    kasa:['Tahsilat','Vekâlet ücreti taksitleri ve masraf avansı'],
    pazarlama:['İçerik ve Google','Bilgilendirme yazısı, Google profili'],
    takip:['Müvekkil İletişimi','Dosya durumu bilgisi, belge talebi'],
    ekstra:['Süre ve Duruşma Takibi','Hak düşürücü süreler, duruşma hazırlığı']
  },
  sss:[
    {k:['ilk gorusme','gorusme ucret','danisma','danismanlik','ucretsiz','ne kadar','ucret','fiyat','kac para'], s:'İlk görüşme ücretli mi?', c:'Büromuzda ilk görüşme {ilk}. Avukatlık ücretleri Türkiye Barolar Birliği\'nin her yıl yayımladığı Avukatlık Asgari Ücret Tarifesi\'nin altında olamaz. Kısa bir ön bilgi için olayınızı özetlerseniz uygun avukatımızla randevu ayarlayalım.'},
    {k:['avukatlik ucret','vekalet ucret','dava ucret','sozlesme','taksit','pesin'], s:'Avukatlık ücreti nasıl belirleniyor?', c:'Ücret işin türüne, kapsamına ve süresine göre belirlenir ve yazılı avukatlık sözleşmesiyle netleşir. Tarifedeki asgari ücretin altında olamaz. Ödemeyi taksitlendirmek mümkün; ayrıntıları görüşmede konuşuruz.'},
    {k:['masraf','harc','gider','avans','bilirkisi','tebligat'], s:'Avukatlık ücreti dışında masraf var mı?', c:'Evet. Dava harcı, tebligat ve bilirkişi ücreti gibi yargılama giderleri avukatlık ücretinden ayrıdır. Bunlar için başta bir masraf avansı istenir ve harcanan her kalem size bildirilir.'},
    {k:['karsi taraf','karsi vekalet','kazanirsam','kim oder'], s:'Karşı taraf vekâlet ücreti kime kalır?', c:'Mahkemenin karşı tarafa yüklediği vekâlet ücreti, kanun gereği avukata aittir; sizin avukatınıza ödediğiniz sözleşme ücretinden ayrıdır. Görüşmede sözleşmenizde bunu da açıkça yazarız.'},
    {k:['belge','evrak','getir','yaninda','hazirla'], s:'İlk görüşmeye ne getirmeliyim?', c:'Kimliğinizi, konuyla ilgili tebligat ve zarfları (tarih önemli), sözleşme, senet, dekont ve yazışmaları getirin. Kısa bir olay özeti hazırlarsanız görüşme çok daha verimli geçer.'},
    {k:['vekaletname','noter','vekalet ver'], s:'Vekâletname nasıl çıkarılır?', c:'Kimliğinizle herhangi bir notere gidip avukatınız adına vekâletname çıkarırsınız; büromuzun bilgilerini size göndeririz. Yurt dışındaysanız konsolosluktan da verilebilir.'},
    {k:['yurt disi','yurtdisi','konsolos','almanya','gurbet'], s:'Yurt dışındayım, dava açabilir miyim?', c:'Evet. Bulunduğunuz ülkedeki Türk konsolosluğundan vekâletname verebilirsiniz. Görüşmeleri online yapar, belgeleri e-posta ile alırız.'},
    {k:['online','uzaktan','goruntulu','zoom','telefonla'], s:'Online görüşme yapıyor musunuz?', c:'Online görüşme {online}. Randevu saatinde size bir görüntülü görüşme bağlantısı gönderiyoruz.'},
    {k:['gizli','sir','kimse','duyar','paylas'], s:'Anlattıklarım gizli kalır mı?', c:'Evet. Avukatlık Kanunu gereği avukat, görevi nedeniyle öğrendiklerini açıklayamaz. Anlattıklarınız yalnızca dosyanız için kullanılır.'},
    {k:['ne kadar sur','kac yil','kac ay','sure','uzun'], s:'Davam ne kadar sürer?', c:'Süre davanın türüne, mahkemenin iş yüküne ve delillere göre değişir. Görüşmede dosyanıza bakıp gerçekçi bir takvim paylaşırız.'},
    {k:['garanti','kazanir','kesin','sonuc'], s:'Davayı kazanacağımın garantisini verir misiniz?', c:'Hiçbir avukat sonuç garantisi veremez; bu meslek kurallarına da aykırıdır. Size dosyanızın güçlü ve zayıf yanlarını açıkça anlatır, en doğru yolu birlikte seçeriz.'},
    {k:['takip','durum','ne oldu','asamasi','dosyam'], s:'Dosyamın durumunu nasıl takip ederim?', c:'Her önemli gelişmede (dilekçe, duruşma, karar) size yazılı bilgi veriyoruz. Ayrıca istediğiniz an bu numaradan sorabilirsiniz; Müvekkil İletişimi ajanımız güncel durumu iletir.'},
    {k:['sure kacir','suresi gecti','itiraz sure','gec kaldim','tebligat geldi'], s:'Bir tebligat geldi, ne yapmalıyım?', c:'Tebligattaki süreler çok önemlidir, bazıları hak düşürücüdür. Tebligatın fotoğrafını ve tarihini hemen gönderin; avukatımız aynı gün değerlendirsin.'},
    {k:['imkan','param yok','adli yardim','ucretsiz avukat','baro'], s:'Avukat tutacak maddi imkânım yok.', c:'Maddi durumu yeterli olmayanlar bağlı oldukları baronun Adli Yardım Bürosu\'na başvurabilir. Ceza dosyalarında baro tarafından müdafi de atanabilir.'},
    {k:['bosanma','nafaka','velayet','aile','anlasmali'], s:'Boşanma davası açmak istiyorum.', c:'Anlaşmalı ve çekişmeli boşanma, nafaka ve velayet konularında çalışıyoruz. Önce durumunuzu dinleyelim; anlaşmalı boşanmanın şartlarını ve süresini görüşmede anlatalım.'},
    {k:['kira','kiraci','tahliye','ev sahibi','artis'], s:'Kiracımla sorun yaşıyorum.', c:'Kira artışı, tahliye ve kira alacağı konularında yardımcı oluyoruz. Kira sözleşmenizi ve yazışmaları gönderirseniz ilk değerlendirmeyi yapalım. Birçok kira uyuşmazlığında önce arabuluculuğa gitmek zorunludur.'},
    {k:['isci','isten','kidem','ihbar','tazminat','maas','mesai','isveren'], s:'İşten çıkarıldım, tazminat alabilir miyim?', c:'Kıdem ve ihbar tazminatı, fazla mesai ve izin alacakları için iş hukuku alanında çalışıyoruz. İş davalarında dava öncesi arabuluculuk zorunludur; süreci baştan birlikte yürütürüz.'},
    {k:['arabulucu','arabuluculuk','zorunlu'], s:'Arabulucuya gitmem zorunlu mu?', c:'İş, ticari, kira ve tüketici uyuşmazlıklarının birçoğunda dava açmadan önce arabulucuya başvurmak zorunludur. Sizin konunuzun bu kapsamda olup olmadığını görüşmede netleştiririz.'},
    {k:['alan','hangi dava','uzman','ne bakiyor','hangi konu'], s:'Hangi alanlarda çalışıyorsunuz?', c:'{isletme} olarak {alanlar} alanlarında çalışıyoruz. Konunuzu kısaca yazarsanız hangi avukatımızın bakacağını söyleyeyim.'},
    {k:['adres','nerede','konum','adliye','randevu','saat','ulasim'], s:'Büronuz nerede, nasıl randevu alırım?', c:'Büromuz {semt}\'da, çalışma saatlerimiz {saat}. Bu sohbetten gün ve saat önerirseniz takvimimize göre randevunuzu hemen oluştururum.'}
  ],
  sablon:{
    mesaj:[
      'Sayın {ad}, büromuza gösterdiğiniz güven için teşekkür ederiz. Dosyanızla ilgili belgeleri bu numaraya iletebilirsiniz. Her önemli gelişmede size yazılı bilgi vereceğiz. — {isletme}',
      'Sayın {ad}, dosyanızda bugün dilekçemiz mahkemeye sunulmuştur. Bir sonraki adım karşı tarafın cevabıdır; yaklaşık 2 hafta içinde sizi tekrar bilgilendireceğiz.'
    ],
    hatirlatma:[
      'Sayın {ad}, yarın saat 10.30\'da büromuzdaki görüşmenizi hatırlatırız. Lütfen kimliğinizi ve tebligat evrakını yanınızda getiriniz. Adres: {semt}.',
      'Sayın {ad}, 14 Ocak tarihli duruşmanız saat 09.40\'ta Ankara Adliyesi\'ndedir. Avukatınızla 09.15\'te adliye girişinde buluşmanızı rica ederiz.'
    ],
    kampanya:[
      'Bilgilendirme: 2026 yılında kira artışlarında dikkat edilmesi gerekenleri kısa bir yazıda özetledik. Okumak isterseniz bu mesaja "kira" yazmanız yeterli. — {isletme}',
      'Bilgilendirme: İşten ayrılan çalışanların kıdem ve ihbar tazminatı hakları hakkında hazırladığımız rehber yayında. Merak ettiğiniz bir konu olursa bize yazabilirsiniz.'
    ]
  },
  kampanyaNotu:'Avukatlar için reklam yasağı olduğundan "kampanya" yerine bilgilendirme duyurusu hazırlanır; indirim ya da kazanç vaadi kullanılmaz.',
  gun:[
    ['08.30','ekstra','Bu hafta dolan 2 itiraz süresini ve yarınki 2 duruşmayı listeledim. En yakın süre perşembe: Yılmaz dosyasında istinaf.'],
    ['08.45','mudur','Günaydın {yetkili}. Bugün {gunders} görüşme, 1 duruşma var. Öncelik: Yılmaz dosyasının istinaf dilekçesi. Gece {gece} yeni başvuru geldi.'],
    ['09.10','resepsiyon','Gece gelen {gece} mesajı karşıladım. 2\'si kira, 1\'i iş hukuku; olay özetlerini aldım, dosya kartlarını açtım.'],
    ['10.00','takvim','Kira konusundaki başvuru için yarın 11.00\'e randevu oluşturdum, müvekkile adres ve getirmesi gereken belgeleri gönderdim.'],
    ['11.30','takip','3 müvekkile dosya durumu bilgisi gönderdim. Demir dosyası için eksik vekâletname istedim.'],
    ['13.00','kasa','Bu ay taksiti gelen 4 müvekkile nazik hatırlatma yaptım; 2\'si ödedi: {ciro} tahsil edildi. Masraf avansı azalan 1 dosyayı size bildirdim.'],
    ['14.30','resepsiyon','Öğleden sonra {ogle} soru geldi: ilk görüşme ücreti, online görüşme, arabuluculuk. Hepsine büronun bilgisiyle cevap verdim.'],
    ['15.45','pazarlama','"Kira artışında 5 soru" bilgilendirme yazısının taslağı hazır. Reklam yasağına uygun dille yazdım; onayınızı bekliyor.'],
    ['17.00','ekstra','Yarınki duruşma için dosya özeti, tanık listesi ve son dilekçeyi tek sayfada topladım.'],
    ['18.10','takip','Dosyası kapanan 2 müvekkile teşekkür mesajı ve Google yorumu ricası gönderdim.'],
    ['18.30','mudur','Gün özeti: {mesaj} mesaj karşılandı, {gunders} görüşme yapıldı, {ciro} tahsilat. Yarın sabah ilk iş: istinaf dilekçesine son göz atmak.']
  ],
  video:{sorun:['22.15','"Tebligat geldi, ne yapmalıyım?"','Mesai bitti, sorular bitmiyor'],cevap:['Sekreterya karşıladı','Süre Takibi süreyi işaretledi','Takvim randevuyu açtı'],ozet:'Günaydın! Gece 4 başvuru geldi, 1 acil süre işaretlendi.'}
},

/* ======================= ANAOKULU ======================= */
anaokulu:{
  ad:'Anaokulu', kisa:'Anaokulu', renk:'#49C7A0', kisi:'veli', kisiler:'veliler',
  varsayilan:{isletme:'Papatya Bahçesi Anaokulu', yetkili:'Ayşe Hanım', semt:'Yenimahalle, Ankara', saat:'hafta içi 07.30–18.30', tel:'0 5xx xxx xx xx',
    yas:'3-6 yaş (36-68 ay)', aidat:'aylık 16.500 TL (yemek dahil)', servis:'var, okula 5 km\'ye kadar', mesaj:30, randevu:10},
  alan:[{id:'yas', etiket:'Hangi yaş gruplarını alıyorsunuz?'},{id:'aidat', etiket:'Aylık ücret'},{id:'servis', etiket:'Servis var mı?'}],
  ajan:{
    mudur:['Müdür Yardımcısı','Günü özetler, işi ekibe dağıtır'],
    resepsiyon:['Veli Danışma','Kayıt ve okul sorularını cevaplar'],
    takvim:['Kayıt ve Görüşme','Okul gezisi ve veli görüşmesi takvimi'],
    kasa:['Aidat ve Tahsilat','Aidat hatırlatma, ödeme takibi'],
    pazarlama:['Sosyal Medya','Etkinlik paylaşımları, kayıt dönemi duyurusu'],
    takip:['Veli İletişimi','Duyuru, izin formu, memnuniyet'],
    ekstra:['Günlük Rapor','Yemek, uyku ve etkinlik özetini hazırlar']
  },
  sss:[
    {k:['yas','kac yas','kac ay','aylik cocuk','yasinda','kucuk','3 yas'], s:'Kaç yaşındaki çocukları alıyorsunuz?', c:'{yas} çocukları kabul ediyoruz. Özel anaokullarına 36-68 aylık çocuklar kaydolabiliyor; gruplarımızı yaşa göre ayırıyoruz.'},
    {k:['ucret','fiyat','aidat','ne kadar','kac para','aylik','yillik','pahali'], s:'Aylık ücretiniz ne kadar?', c:'Ücretimiz {aidat}. Kardeş indirimi ve peşin ödeme indirimi uyguluyoruz. Ayrıntıları okul gezisinde paylaşalım mı?'},
    {k:['kayit','nasil kayit','evrak','belge','basvuru','kontenjan','yer var'], s:'Kayıt için ne gerekiyor?', c:'Önce okulumuzu gezip öğretmenlerimizle tanışmanızı öneriyoruz. Kesin kayıtta çocuğunuzun kimlik bilgileri, aşı kartı fotokopisi ve sağlık beyan formu yeterli. Bu dönem kontenjanımızda yer var; gezi için gün ayarlayalım mı?'},
    {k:['gezi','gezmek','gormek','ziyaret','tanismak','gelebilir miyim'], s:'Okulu gezebilir miyim?', c:'Tabii, sizi bekleriz. Okul gezilerimiz hafta içi 10.00 ve 15.00\'te, yaklaşık 30 dakika sürüyor. Size uygun günü yazmanız yeterli.'},
    {k:['saat','kacta','acilis','kapanis','gec al','erken birak','tam gun','yarim gun'], s:'Okul saatleriniz nedir?', c:'Okulumuz {saat} açık. Tam gün ve yarım gün seçeneklerimiz var; geç alım gerekirse önceden haber vermeniz yeterli.'},
    {k:['servis','arac','ulasim','okula getir'], s:'Servis var mı?', c:'Servisimiz {servis}. Araçlarımızda hostes bulunuyor; aracın konumunu veliler anlık takip edebiliyor.'},
    {k:['yemek','beslenme','menu','kahvalti','ogle','alerji','diyet','vegan'], s:'Yemekler nasıl, menüyü görebilir miyim?', c:'Kahvaltı, öğle yemeği ve ikindi ara öğünü okulumuzda taze hazırlanıyor. Aylık menüyü her ay başında velilere gönderiyoruz. Alerjisi olan çocuklar için menüyü ayrıca düzenliyoruz; kayıtta mutlaka belirtin.'},
    {k:['uyku','uyuyor','uyumak','dinlenme','oglen uykusu'], s:'Öğle uykusu var mı?', c:'Evet, öğle yemeğinden sonra dinlenme saatimiz var. Uyumak istemeyen çocuklar sessiz etkinliklerle vakit geçiriyor.'},
    {k:['uyum','uyum hafta','agliyor','alisma','ilk gun','ayrilma','kaygi'], s:'Çocuğum ilk kez okula başlayacak, uyum nasıl oluyor?', c:'İlk hafta uyum haftası: çocuğunuz kısa sürelerle başlıyor, süre her gün biraz artıyor. İlk günlerde ağlamak çok doğal. Öğretmenimiz gün içinde size kısa bilgi veriyor.'},
    {k:['kamera','izle','canli','guvenlik','guvenli','giris'], s:'Okulda kamera var mı, güvenlik nasıl?', c:'Ortak alanlarda kamera sistemi ve kontrollü giriş var. Çocuklar yalnızca kayıtta bildirdiğiniz kişilere teslim ediliyor. Çocukların fotoğraflarını sadece izin verdiğiniz ölçüde paylaşıyoruz.'},
    {k:['ogretmen','egitim','sinif','kac kisi','kac cocuk','mezun'], s:'Sınıflar kaç kişilik, öğretmenler kim?', c:'Sınıflarımız en fazla 14 çocuktan oluşuyor; her sınıfta okul öncesi öğretmenliği mezunu bir öğretmen ve bir yardımcı var.'},
    {k:['ingilizce','yabanci dil','brans','muzik','dans','drama','satranc','etkinlik'], s:'İngilizce ve branş dersleri var mı?', c:'İngilizce, müzik, drama, jimnastik ve satranç derslerimiz haftalık programın içinde, ek ücret yok.'},
    {k:['hasta','ates','ilac','doktor','saglik','hemsire'], s:'Çocuğum okulda hastalanırsa ne oluyor?', c:'Ateş ya da halsizlik fark ettiğimizde sizi hemen arıyoruz. Doktor raporu olmadan ilaç vermiyoruz; ilaç gerekiyorsa yazılı talimatla veriyoruz.'},
    {k:['bez','tuvalet','alisik degil','lazimlik'], s:'Çocuğum henüz bez kullanıyor, sorun olur mu?', c:'Küçük yaş grubunda tuvalet eğitimine sizinle birlikte destek oluyoruz. Evdeki düzenle aynı yöntemi kullanmak için öğretmenimizle bir görüşme yapıyoruz.'},
    {k:['tatil','yaz','yariyil','resmi','acik mi'], s:'Yaz tatilinde açık mısınız?', c:'Evet, yaz döneminde yaz okulu programımız devam ediyor. Resmî tatillerde okulumuz kapalı oluyor; takvimi dönem başında paylaşıyoruz.'},
    {k:['rapor','ne yedi','bilgi','fotograf','gunluk','haber'], s:'Gün içinde çocuğumdan haber alabilir miyim?', c:'Her gün okul çıkışından önce çocuğunuzun ne yediğini, uyuyup uyumadığını ve hangi etkinliklere katıldığını kısa bir raporla gönderiyoruz.'},
    {k:['adres','nerede','konum','yol','park'], s:'Okulunuz nerede?', c:'{isletme}, {semt}\'da. Konumu hemen gönderebilirim; okulun önünde veli park alanı var.'}
  ],
  sablon:{
    mesaj:[
      'Sevgili {ad} 🌼 {isletme} ailesine hoş geldiniz! İlk hafta uyum haftamız; çocuğunuz kısa sürelerle başlayacak. Sorularınız için bu numaradan her zaman yazabilirsiniz.',
      'Sevgili {ad}, bugün Ece kahvaltısını bitirdi, öğle uykusunda 1 saat uyudu ve drama dersinde kaplumbağa oldu 🐢 Yarın yağmurluk getirmeyi unutmayın.'
    ],
    hatirlatma:[
      'Sevgili {ad}, ocak ayı aidatının son ödeme günü cuma. Ödemeyi yaptıysanız bu mesajı dikkate almayın. Teşekkür ederiz. — {isletme}',
      'Sevgili {ad}, perşembe günkü hayvanat bahçesi gezisi için izin formunu çarşamba akşamına kadar imzalayıp göndermenizi rica ederiz 🦒'
    ],
    kampanya:[
      '🌱 2026-2027 kayıtlarımız başladı! Ocak ayında okul gezisine gelen ailelere kayıt ücretinde %10 indirim. Gezi için bu mesaja "gezi" yazın. — {isletme}',
      '👫 Kardeş ve arkadaş indirimi: Kardeş kaydında %15, arkadaşını getiren ailelere 1 ay servis hediye. Ayrıntılar için bize yazın.'
    ]
  },
  gun:[
    ['07.30','takvim','Bugün 1 okul gezisi ve 1 veli görüşmesi var. Gezi ailesine konum ve otopark bilgisini gönderdim.'],
    ['07.45','resepsiyon','Gece gelen {gece} veli mesajını cevapladım: 2 kayıt sorusu, 1 servis saati, 1 menü sorusu.'],
    ['08.15','mudur','Günaydın {yetkili}. Bugün {gunders} gezi/görüşme, 2 aidat hatırlatması, perşembe gezisi için 6 eksik izin formu var.'],
    ['09.00','takip','Perşembe gezisi izin formunu imzalamayan 6 veliye hatırlatma gönderdim; 4\'ü imzaladı.'],
    ['10.30','pazarlama','Sabahki "Kış bahçesi" etkinliğinden paylaşım metni hazır. Sadece fotoğraf izni olan çocukların karelerini seçtim.'],
    ['12.00','kasa','Aidatı geciken 3 veliye nazik hatırlatma yaptım; 2\'si ödedi: {ciro} tahsil edildi.'],
    ['13.30','resepsiyon','Öğle saatlerinde {ogle} soru geldi: yaş grubu, uyum haftası, kamera. Hepsine okulun bilgisiyle cevap verdim.'],
    ['15.00','takvim','Kayıt için arayan 2 aileye cuma 10.00 okul gezisi ayarladım ve takvime ekledim.'],
    ['16.30','ekstra','Bugünün günlük raporları hazır: her çocuk için yemek, uyku ve etkinlik özeti. Öğretmen onayından sonra velilere gidecek.'],
    ['17.30','takip','Yeni kayıt olan 2 aileye hoş geldin mesajı ve ilk hafta bilgilendirmesi gönderdim.'],
    ['18.40','mudur','Gün özeti: {mesaj} veli mesajı cevaplandı, {gunders} gezi/görüşme yapıldı, {ciro} tahsilat. Yarın için tek iş: gezi listesini onaylamak.']
  ],
  video:{sorun:['21.30','"Servis yarın kaçta geliyor?"','Akşam yemeğinde bile veli mesajları'],cevap:['Veli Danışma cevapladı','Günlük Rapor hazırlandı','Aidat hatırlatması gitti'],ozet:'Günaydın! 12 veli mesajı cevaplandı, 2 okul gezisi ayarlandı.'}
}
};

/* Her sektörde ortak sorular (sahibin ekibe verdiği komutlar) */
export const KOMUT = [
  {tip:'sablon', alt:'hatirlatma', k:['hatirlatma','hatirlat','randevu mesaj','durusma mesaj','odeme mesaj']},
  {tip:'sablon', alt:'kampanya', k:['kampanya','indirim','duyuru','bilgilendirme','reklam','firsat']},
  {tip:'sablon', alt:'mesaj', k:['mesaj yaz','mesaj sablon','sablon','hos geldin','karsilama','tesekkur mesaj']},
  {tip:'ozet', k:['bugun ne yaptin','gun ozeti','ozet','neler yaptiniz','rapor ver','durum ne']}
];

/* Bir soru başka sektöre aitse bunu yakalayan sözcükler */
export const IZ = {
  pilates:['pilates','reformer','seans','mat pilates','egitmen','kalori','postur','duet','sikilas'],
  avukat:['avukat','dava','mahkeme','durusma','vekalet','bosanma','icra','miras','tahliye','tazminat','hukuk','arabulucu','tebligat','nafaka','velayet','kidem','istinaf','savci'],
  anaokulu:['anaokul','kres','cocug','cocuk','veli','servis','ogretmen','uyku','uyum hafta','bez','okul','sinif','aidat']
};

export const QUIZ = [
  {s:'Günde kaç WhatsApp ve DM mesajına cevap veriyorsunuz?', a:[['🙂','10\'dan az',{mesaj:8}],['😅','10–30 arası',{mesaj:20}],['🤯','30–60 arası',{mesaj:45}],['📵','Saymayı bıraktım',{mesaj:80}]]},
  {s:'Saat 22.00\'den sonra iş mesajlarına bakıyor musunuz?', a:[['😴','Asla, telefon kapalı',{gece:0}],['🌙','Ara sıra',{gece:1}],['🦉','Her gece',{gece:2}],['🛌','Yatakta bile',{gece:3}]]},
  {s:'Haftada kaç randevu, ders ya da görüşme ayarlıyorsunuz?', a:[['📅','20\'den az',{randevu:15}],['🗓️','20–50',{randevu:35}],['📆','50–100',{randevu:75}],['🌀','100\'ün üstünde',{randevu:120}]]},
  {s:'Ödemesi geciken müşterilere hatırlatmayı kim yapıyor?', a:[['🙋','Ben, her seferinde',{odeme:2}],['🧑‍💼','Bir çalışanım',{odeme:1}],['🙈','Kimse, unutuluyor',{odeme:2.5}],['✅','Gecikme pek olmuyor',{odeme:0.3}]]},
  {s:'Sosyal medyaya ne sıklıkla paylaşım yapıyorsunuz?', a:[['🫥','Neredeyse hiç',{sosyal:0.5}],['📸','Haftada 1–2',{sosyal:1.5}],['🎬','Her gün',{sosyal:4}],['😬','Yapmam lazım ama…',{sosyal:2}]]}
];
