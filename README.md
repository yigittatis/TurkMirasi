# Türk Mirası

- **Canlı site** · [https://yigittatis.github.io/TurkMirasi/](https://yigittatis.github.io/TurkMirasi/)
- **GitHub deposu** · [https://github.com/yigittatis/TurkMirasi](https://github.com/yigittatis/TurkMirasi)

## Projenin amacı

Türk Mirası, CEN303 Web Mobil Programlama dersi için geliştirilmiş bir eğitim sitesidir. Amacı Türk tarihi, mitolojisi, kültürü, edebiyatı ve sanatını kaynaklarıyla birlikte tanıtmaktır. Ziyaretçiler arama ve filtreleme yaparak ilgilendikleri konuları inceleyebilir.

## Sayfalar ve işlevleri

Sitede 842 HTML sayfası bulunur. Tablodaki diğer sayılar JSON dosyalarındaki içerik kayıtlarına aittir.

| Sayfa | İşlevi |
| --- | --- |
| [Ana sayfa](index.html) | Öne çıkan koleksiyonlar, tarih şeridi, günün seçkisi ve makaleler. |
| [Türk tarihi](tarih.html), [devletler ve semboller](tarih.html#devletler) | 20 tarih kaydı ve 18 devlet kaydı. Dönemler, kişiler, olaylar, bayraklar ve semboller. |
| [Türk komutanları](komutanlar.html) | 50 komutanın biyografisi ve savaşları. Dönem ve devlet filtreleri. |
| [Tarih atlası](atlas.html) | 18 dönem ve 30 konum. İnteraktif haritada dönem seçimi, yakınlaştırma, kaydırma ve işaretçiler. |
| [Mitoloji](mitoloji.html), [destanlar](destanlar.html), [kültür](kultur.html) | 50 mitoloji, 23 destan ve 8 kültür kaydı. |
| [Göktürk alfabesi](gokturk-alfabesi.html), [Eski Türkçe sözlük](sozluk.html) | 10 alfabe kaydı, ses eşleştirme alıştırması ve 322 sözlük maddesi. Arama, filtreler ve günün kelimesi. |
| [Türk sineması](sinema.html) | 139 film ve 749 oyuncu jenerik kaydı. Film arama, filtreler, künyeler ve özetler. |
| [Halk müziği](halk-muzigi.html) | 200 müzik kaydı. Eser, icracı, repertuvar, ozan ve çalgı bilgileri, varsa dinleme bağlantıları. |
| [Kitaplar](kitaplar.html) | 158 kitap ve 16 okuma koleksiyonu veya rehber. Kitap ayrıntıları, kaynakça, favoriler ve okuma durumu. |
| [Türk tarihçileri](tarihciler.html) | 25 tarihçi profili. Biyografi, uzmanlık filtresi, yayınlar ve ilgili kitaplar. |
| [Makaleler ve arşiv araması](makaleler.html) | Ortak arşivde arama, kategori filtreleri ve favoriler. |
| [Bilgi yarışması](quiz.html) | 150 soruluk havuzdan 10, 20 veya 50 soru. Zorluk seçimi, sonuçlar, yanlışlar ve en iyi puan. |
| [Hakkında](hakkinda.html), [iletişim](iletisim.html) | Proje ve kaynaklar hakkında bilgi. Tarayıcıda doğrulanan iletişim formu. |

## Kullanılan teknolojiler

- **HTML5, CSS3 ve JavaScript** sayfa yapısı, duyarlı tasarım ve etkileşimler için kullanılır. Hazır ön yüz kütüphanesi veya çerçevesi kullanılmaz.
- **JSON ve Fetch API** içerik verilerini yükler. `localStorage` tema tercihi, favoriler, kitap okuma durumu ve yarışma puanını tarayıcıda saklar.
- **Git, GitHub ve Node.js** sürüm yönetimi, yayınlama ve yerel çalıştırmada kullanılır. Chrome ve Lighthouse ile tarayıcı ve performans testleri yapıldı.

## CEN303 teknik gereksinim eşlemesi

Aşağıdaki dosya ve satır bağlantıları, CEN303 yönergesindeki teknik gereksinimlerin sitede nasıl karşılandığını gösterir.

| Gereksinim | Dosya ve satır | Teknik açıklama |
| --- | --- | --- |
| En az üç ayrı HTML sayfası | [index.html 60–76](index.html#L60-L76), [tarih.html 56–73](tarih.html#L56-L73), [iletisim.html 56–69](iletisim.html#L56-L69) | Ana sayfa, tarih listesi ve iletişim ayrı HTML belgeleridir. |
| Ortak gezinme menüsü | [index.html 30–51](index.html#L30-L51), [tarih.html 26–47](tarih.html#L26-L47), [iletisim.html 26–47](iletisim.html#L26-L47) | 842 sayfada aynı menü hedefleri kullanılır. |
| Anlamsal HTML | [index.html 27–30](index.html#L27-L30), [60–61](index.html#L60-L61), [140](index.html#L140), [tarih/hun.html 86](tarih/hun.html#L86) | `header`, `nav`, `main`, `section`, `article` ve `footer` etiketleri kullanılır. |
| Meta viewport | [index.html 5](index.html#L5) | Sayfa genişliği cihaza göre ayarlanır. |
| HTML form doğrulama nitelikleri | [iletisim.html 69–88](iletisim.html#L69-L88) | Alanlarda `required`, `type="email"`, `minlength` ve `maxlength` bulunur. |
| Anlamlı görsel alternatif metni | [index.html 64–66](index.html#L64-L66) | Ana görsel, Kayı tamgası ve Orhun yazısı `alt` metinleriyle açıklanır. |
| Tek ortak harici CSS | [index.html 12](index.html#L12), [tarih.html 10](tarih.html#L10), [iletisim.html 10](iletisim.html#L10) | 842 sayfa aynı `css/style.css` dosyasını yükler. |
| Flexbox | [css/style.css 113](css/style.css#L113) | Menü ve başlık düğmelerinin yerleşimi `display: flex` ile sağlanır. |
| CSS Grid | [css/style.css 169–173](css/style.css#L169-L173) | Koleksiyon ve kart sütunları `display: grid` ile düzenlenir. |
| En az iki medya kırılma noktası | [css/style.css 925–962](css/style.css#L925-L962) | 1100, 940 ve 640 px sınırlarında ekran genişliğine göre yerleşim değişir. |
| Açılır mobil menü | [iletisim.html 52](iletisim.html#L52), [js/main.js 69–93](js/main.js#L69-L93), [css/style.css 931–936](css/style.css#L931-L936) | Menü düğmesi `open` sınıfını ve `aria-expanded` değerini değiştirir. |
| CSS değişkenleri | [css/style.css 7–26](css/style.css#L7-L26) | `:root` altında ortak renk ve tema değişkenleri tanımlanır. |
| Geçiş veya animasyon | [css/style.css 178](css/style.css#L178), [201](css/style.css#L201) | Kart görsellerinde 480 ms geçiş ve üzerine gelince büyüme efekti vardır. |
| Hover | [css/style.css 78](css/style.css#L78) | Bağlantının üzerine gelindiğinde alt çizgi rengi değişir. |
| Focus | [css/style.css 81](css/style.css#L81), [103](css/style.css#L103) | Klavye odağında çerçeve görünür, atlama bağlantısı açılır. |
| Harici JavaScript | [index.html 11–16](index.html#L11-L16), [iletisim.html 9–12](iletisim.html#L9-L12) | Davranışlar harici `.js` dosyalarındadır. |
| Satır içi olay işleyicisi olmaması | [iletisim.html 69–91](iletisim.html#L69-L91), [js/form.js 25–39](js/form.js#L25-L39) | Olaylar JavaScript dosyalarında bağlanır. 842 HTML’de satır içi olay niteliği yoktur. |
| En az üç farklı olay | [js/main.js 75](js/main.js#L75), [js/form.js 25–31](js/form.js#L25-L31) | `click`, `input` ve `submit` olayları `addEventListener` ile dinlenir. |
| Dinamik öğe üretimi | [js/main.js 120–125](js/main.js#L120-L125), [js/arsiv.js 232–240](js/arsiv.js#L232-L240) | `createElement` ile oluşturulan kayıt kartları JSON listesinden ekrana eklenir. |
| Arama veya filtreleme | [js/arsiv.js 196–228](js/arsiv.js#L196-L228), [261–264](js/arsiv.js#L261-L264) | Arama metni ve seçilen filtrelerle sonuç listesi yenilenir. |
| `classList` ile görünüm değişimi | [js/main.js 69–75](js/main.js#L69-L75) | `classList.toggle` mobil menüyü açar ve kapatır. |
| Fetch API ve `async/await` | [js/main.js 198–207](js/main.js#L198-L207), [217–227](js/main.js#L217-L227) | JSON isteği ve yanıtın ayrıştırılması beklenir, sonra liste çizilir. |
| Ücretsiz API veya yerel JSON | [js/main.js 198–205](js/main.js#L198-L205), [js/arsiv.js 10–16](js/arsiv.js#L10-L16), [data/filmler.json 1–8](data/filmler.json#L1-L8) | Veriler `data/` klasöründen yüklenir. |
| Yükleniyor durumu | [js/main.js 222–224](js/main.js#L222-L224) | İstek sırasında yükleniyor mesajı ve `aria-busy` değeri gösterilir. |
| Hata ve yeniden deneme | [js/main.js 232–244](js/main.js#L232-L244) | İstek başarısızsa hata mesajı ve tekrar deneme düğmesi görünür. |
| `localStorage` | [js/main.js 13–24](js/main.js#L13-L24), [57–63](js/main.js#L57-L63) | Tercihler JSON olarak okunur ve kaydedilir. Örneğin tema tercihi sayfa yenilenince korunur. |
| `preventDefault` ile form doğrulaması | [js/form.js 7–22](js/form.js#L7-L22), [30–37](js/form.js#L30-L37) | Formdaki `noValidate`, gönderim öncesi otomatik tarayıcı doğrulamasını devre dışı bırakır. Böylece `submit` olayında `preventDefault()` ile gönderim durdurulur, HTML nitelikleri ve `ValidityState` kullanılarak alanlar kontrol edilir. |
| Alan yanında hata mesajı | [iletisim.html 71–88](iletisim.html#L71-L88), [js/form.js 20–21](js/form.js#L20-L21) | İlgili alanın yanındaki metne hata yazılır ve `aria-invalid` güncellenir. |
| Başarı geri bildirimi | [iletisim.html 91](iletisim.html#L91), [js/form.js 38](js/form.js#L38) | Geçerli alanlarda doğrulama mesajı gösterilir. Statik sitede mesaj iletilmez. |
| `textContent` ile güvenli metin | [js/main.js 120–125](js/main.js#L120-L125), [js/arsiv.js 198–211](js/arsiv.js#L198-L211), [240](js/arsiv.js#L240), [js/form.js 20](js/form.js#L20) | Arama girdisi filtrelemede kullanılır. DOM metni `textContent` ile yazılır. Kullanıcı girdisinde `innerHTML` kullanılmaz. |
| API anahtarlarının korunması | [js/main.js 198–206](js/main.js#L198-L206), [js/atlas.js 44–50](js/atlas.js#L44-L50) | Yönergenin koşullu maddesi. Site yerel JSON ve SVG dosyalarını okur, API anahtarı gerektiren servis kullanmaz. |
| Hazır çerçeve veya kütüphane kullanmama | [index.html 11–16](index.html#L11-L16), [js/main.js 120–125](js/main.js#L120-L125) | Saf JavaScript ve standart tarayıcı DOM API’leri kullanılır. |
| Düzenli klasör yapısı | [preview.cjs 22–29](preview.cjs#L22-L29), [tools/7114-pages.cjs 1–3](tools/7114-pages.cjs#L1-L3) | Stiller, betikler, görseller, veriler ve konu sayfaları ayrı klasörlerdedir. |
| Açıklayıcı değişken ve fonksiyon adları | [js/main.js 133–145](js/main.js#L133-L145), [198–207](js/main.js#L198-L207), [js/form.js 10–22](js/form.js#L10-L22) | `setSafeLink`, `fetchCollection` ve `validateField` gibi işlevi belli adlar kullanılır. |
| GitHub deposu | [README.md 4](README.md#L4), [herkese açık depo](https://github.com/yigittatis/TurkMirasi) | Kaynaklar `main`, yayına hazır dosyalar `gh-pages` dalındadır. |
| Düzenli ve anlamlı commit mesajları | [Kaynak commitleri](https://github.com/yigittatis/TurkMirasi/commits/main/), [yayın commitleri](https://github.com/yigittatis/TurkMirasi/commits/gh-pages/) | Altı özgün geliştirme commiti kişisel e-posta gizliliği için yereldedir. Herkese açık depoda gerçek kaynak, yayın ve README değişiklikleri açıklayıcı commitlerle kayıtlıdır. |

## Kullanılan API ve veri kaynakları

Site, Fetch API ile kendi `data/` klasöründeki JSON dosyalarını okur. Harici veri API’si ve API anahtarı kullanılmaz. Toplam 24 JSON dosyası vardır. Başlıca çalışma zamanı veri kaynakları aşağıdadır.

| İşlev | Yerel JSON dosyaları |
| --- | --- |
| Arşiv ve ana sayfa | `indeks.json`, `filmler.json`, `turkuler.json`, `eski-turkce.json`, `komutanlar.json`, `rehberler.json`, `gunun-kitabi.json` |
| Tarih, mitoloji ve kültür | `ana-tarih.json`, `tarih.json`, `devletler.json`, `ana-mitoloji.json`, `mitoloji.json`, `kultur.json` |
| Atlas | `atlas.json`, `atlas-etiketler.json`, `atlas-alanlar.json`, `devletler.json`. İki yerel SVG katmanı da istekle yüklenir. |
| Kitap ve ilişkili profiller | `kitaplar.json`, `kitap-yazarlari.json`, `kitap-okumalari.json`, `tarihciler.json`, `komutanlar.json`, `devletler.json` |
| Öğrenme araçları | `alfabe.json` ve `quiz.json` |

`destanlar.json` ve `komutan-savaslari.json` içerik üretimi ve doğrulamada kullanılır. TRT, Smithsonian Folkways, yayıncılar, film festivalleri ve kütüphanelerin bağlantıları kayıtların kaynakçalarında yer alır. Dış medya bağlantılarının erişimi sağlayıcıya bağlıdır. Atlasın harita zemini Natural Earth verisinden alınmıştır. Göktürk yazı tipinin lisansı projededir. [Natural Earth kullanım koşulları](https://www.naturalearthdata.com/about/terms-of-use/) · [Noto Sans Old Turkic lisansı](fonts/OFL-NotoSansOldTurkic.txt)

Atlasın 1 Ocak 1886 tarihli Osmanlı sınırı CShapes 2.0 verisinden uyarlanmıştır ve CC BY-NC-SA 4.0 lisansıyla paylaşılır. [Atlas kaynakçası](atlas.html#L76) · [CShapes 2.0](https://icr.ethz.ch/data/cshapes/) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Ekran görüntüleri

Ana sayfanın koyu temada masaüstü (1440 px) ve mobil (390 px) görünümleri.

[![Türk Mirası ana sayfası, 1440 piksel masaüstü görünümü](ekran-goruntuleri/7.11.5.B/chrome-4dcBlH/ana1440.jpg)](ekran-goruntuleri/7.11.5.B/chrome-4dcBlH/ana1440.jpg)

[![Türk Mirası ana sayfası, 390 piksel mobil görünüm](ekran-goruntuleri/7.11.5.B/chrome-4dcBlH/ana390.jpg)](ekran-goruntuleri/7.11.5.B/chrome-4dcBlH/ana390.jpg)

## Yayınlama

Site, GitHub Pages üzerinde ücretsiz ve HTTPS üzerinden yayımlanır. `main` dalında proje kaynakları ve bu README bulunur. `gh-pages` dalı, sitenin gerçek adresine göre hazırlanmış statik yayın dosyalarını içerir. Bu ayrım README ile geliştirme araçlarının canlı siteye dahil edilmesini önler. Site eğitim amaçlı ve reklamsızdır.

## Yerel çalıştırma

Node.js yüklüyse proje klasöründe aşağıdaki komutu çalıştırın. Ek paket kurulumu gerekmez.

```powershell
node preview.cjs 8818
```

Tarayıcıdan [http://127.0.0.1:8818/](http://127.0.0.1:8818/) adresini açın. Sunucuyu durdurmak için `Ctrl+C` kullanın. VS Code Live Server veya başka bir statik HTTP sunucusu da kullanılabilir. JSON dosyalarının yüklenebilmesi için siteyi yerel HTTP sunucusuyla açmak gerekir.

127.0.0.1 adresi yalnızca yerel sunucu çalışırken erişilebilir. Siteyi herhangi bir kurulum yapmadan incelemek için README'nin başındaki canlı site bağlantısını kullanabilirsiniz.

## Yapay zekâ kullanımı ve kendi katkım

Projenin konusunu, içerik kapsamını, tasarımını ve işlevlerini belirledim. Kodların geliştirilmesi, düzenlenmesi ve test edilmesi Codex kullanılarak gerçekleştirildi. Siteyi kullanıcı açısından inceleyerek eksiklikleri tespit ettim ve gerekli revizyonları yönlendirdim.

- **ChatGPT** planlama ve teknik yönlendirme için kullanıldı.
- **Codex** kod geliştirme, düzenleme, veri hazırlama, test, hata giderme ve dokümantasyon için kullanıldı.
- **ImageGen** temsili görsellerin üretiminde kullanıldı. Görsel künyeleri ve kullanım durumları ilgili içerik sayfalarında belirtilir.

ChatGPT, Codex ve ImageGen dışında başka bir yapay zekâ aracı, eğitim videosu, hazır şablon veya başka projeden kod kullanmadım. Üçüncü taraf veri kaynakları ve lisansları ilgili sayfalarda ve yukarıdaki kaynaklar bölümünde belirtilmiştir.
