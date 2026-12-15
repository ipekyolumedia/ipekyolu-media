/* İpekyolu Media — politika sayfası. Metinler CRM yönetim panelinden (Yönetim → Ajans sitesi → Politikalar) gelir.
   CRM'e ulaşılamazsa aşağıdaki başlangıç metinleri gösterilir. */
(function () {
  'use strict';
  var DEFAULTS = [
    { title: 'KVKK Metni', slug: 'kvkk-metni', body: "İpekyolu Media olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu sıfatıyla, bize ilettiğiniz kişisel verileri hukuka ve dürüstlük kurallarına uygun, belirli, açık ve meşru amaçlarla, bu amaçlarla bağlantılı, sınırlı ve ölçülü şekilde işliyoruz.\n\nKişisel verileriniz yalnızca işlendikleri amaç için gerekli olan süre boyunca saklanır; sürenin sonunda silinir, yok edilir veya anonim hâle getirilir. Verilerinizin güvenliği için gerekli teknik ve idari tedbirleri alırız.\n\nKanunun 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, şartları oluştuğunda silinmesini veya yok edilmesini isteme, bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, otomatik sistemlerle analiz sonucu aleyhinize bir sonuç çıkmasına itiraz etme ve kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.\n\nBaşvurularınızı sitemizdeki iletişim kanalları üzerinden bize iletebilirsiniz." },
    { title: 'Aydınlatma Metni', slug: 'aydinlatma-metni', body: "Veri sorumlusu: İpekyolu Media\n\nİşlenen kişisel veriler: Talep formu aracılığıyla paylaştığınız ad soyad, işletme / marka adı, e-posta adresi, telefon numarası, hizmet ihtiyacı ve mesaj içeriği.\n\nİşleme amaçları: Talebinizi değerlendirmek, size dönüş yapmak, teklif hazırlamak ve hizmet sürecini yürütmek.\n\nHukuki sebep: KVKK m.5/2-c (bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması) ve m.5/2-f (veri sorumlusunun meşru menfaati) ile gerektiğinde açık rızanız.\n\nToplama yöntemi: Sitemizdeki talep formu ve formun yönlendirdiği WhatsApp mesajı üzerinden elektronik ortamda.\n\nAktarım: Talebiniz WhatsApp (Meta Platforms) üzerinden iletildiğinden, verileriniz bu hizmet sağlayıcının sunucularında işlenebilir. Bunun dışında verileriniz, kanuni zorunluluklar hariç üçüncü kişilerle paylaşılmaz.\n\nHaklarınız: KVKK'nın 11. maddesindeki haklarınızı kullanmak için sitemizdeki iletişim kanallarından bize başvurabilirsiniz." },
    { title: 'Gizlilik Politikası', slug: 'gizlilik-politikasi', body: "İpekyolu Media olarak ziyaretçilerimizin gizliliğine önem veriyoruz. Bu site, talep formuna yazdığınız bilgileri sunucularında saklamaz; form, mesajınızı sizin onayınızla WhatsApp üzerinden bize iletir.\n\nSitemizde reklam veya takip amaçlı çerez kullanılmamaktadır. Sitenin çalışması için gerekli teknik kayıtlar (ör. güvenlik amaçlı erişim kayıtları) barındırma hizmeti tarafından tutulabilir.\n\nBize ilettiğiniz bilgiler yalnızca talebinize dönüş yapmak ve hizmet sunmak için kullanılır. Kişisel verilerinizin işlenmesine ilişkin ayrıntılar için KVKK Metni'ni ve Aydınlatma Metni'ni inceleyebilirsiniz." }
  ];
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function render() {
    var c = window.IPK_CONTENT;
    var list = c && Array.isArray(c.policies) ? c.policies : DEFAULTS;
    var want = new URLSearchParams(location.search).get('p') || '';
    var p = null;
    list.forEach(function (x) { if (x.slug === want) p = x; });
    var h = document.getElementById('pol-t'), b = document.getElementById('pol-b'), nav = document.getElementById('pol-nav');
    if (p) {
      h.textContent = p.title;
      document.title = p.title + ' — İpekyolu Media';
      b.innerHTML = String(p.body || '').split(/\n\s*\n/).map(function (par) {
        return '<p>' + esc(par.trim()).replace(/\n/g, '<br>') + '</p>';
      }).join('');
    } else {
      h.textContent = 'Politika bulunamadı';
      b.innerHTML = '<p>Aradığınız politika kaldırılmış ya da adı değişmiş olabilir. Aşağıdaki listeden seçebilirsiniz.</p>';
    }
    nav.innerHTML = list.map(function (x) {
      return '<a href="politika.html?p=' + encodeURIComponent(x.slug) + '"' + (p && x.slug === p.slug ? ' aria-current="page"' : '') + '>' + esc(x.title) + '</a>';
    }).join('');
    var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
  }
  if (window.ipkContent) window.ipkContent(render); else render();
})();
