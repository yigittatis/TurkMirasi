# Türk Mirası

- **Canlı site** · [https://yigittatis.github.io/TurkMirasi/](https://yigittatis.github.io/TurkMirasi/)
- **GitHub deposu** · [https://github.com/yigittatis/TurkMirasi](https://github.com/yigittatis/TurkMirasi)

## Projenin amacı

Türk Mirası, CEN303 Web Mobil Programlama final projesi kapsamında geliştirilen etkileşimli bir eğitim ve kültür platformudur. Türk tarihi, mitolojisi, kültürü, edebiyatı ve sanatını birbirine bağlı sergi sayfaları ve aranabilir kataloglarla tanıtır. Kaynak künyelerine içerik sayfalarından ulaşılabilir.

## Sayfalar ve işlevleri

Yayın manifestinde 842 HTML belgesi bulunur. Aşağıdaki sayılar ilgili veri dosyalarındaki kayıtları gösterir. Bir katalog kaydı, bir HTML sayfası veya birden çok sayfadan erişilen bir içerik olabilir.

| Sayfa | İşlevi |
| --- | --- |
| [Ana sayfa](index.html) | Koleksiyon vitrinleri, tarih şeridi, mitoloji sergileri, günün seçkisi ve makalelere giriş. |
| [Türk tarihi](tarih.html), [devletler ve semboller](tarih.html#devletler) | 20 tarih arşivi kaydı ve 18 devlet kaydı. Dönem, olay ve kişi sayfaları kronolojiye, devlet sergileri bayrak ve sembol açıklamalarına bağlanır. |
| [Türk komutanları](komutanlar.html) | 50 komutan profili. Dönem ve devlet filtreleri, biyografi sayfaları ve savaş bağlamları bulunur. |
| [Tarih atlası](atlas.html) | 18 dönem ve bu dönemlere bağlı 30 konum kaydı. Dönem seçimi, yakınlaştırma, kaydırma, işaretçiler ve bilgi paneliyle incelenir. |
| [Mitoloji](mitoloji.html), [destanlar](destanlar.html), [kültür](kultur.html) | 50 mitoloji, 23 destan ve 8 kültür kaydı. Figür, anlatı, simge, gelenek ve sanat sayfalarını kapsar. |
| [Göktürk alfabesi](gokturk-alfabesi.html), [Eski Türkçe sözlük](sozluk.html) | 10 alfabe kaydı ve ses eşleştirme alıştırması. Sözlükte 322 madde, günün kelimesi, arama, filtreler ve madde sayfaları bulunur. |
| [Türk sineması](sinema.html) | 139 film ve 749 oyuncu jenerik kaydı. Arama ve filtreler, film künyelerine, özetlere ve oyuncu listelerine erişim sağlar. |
| [Halk müziği](halk-muzigi.html) | 200 müzik kaydı. Eser ayrıntıları, icracı ve repertuvar künyeleri, varsa dinleme bağlantıları ile ozan ve çalgı sayfaları. |
| [Kitaplar](kitaplar.html) | 158 kitap ve 16 okuma koleksiyonu veya rehberi. Kitap ayrıntıları, kaynakça, favoriler ve tarayıcıda saklanan okuma durumu. |
| [Türk tarihçileri](tarihciler.html) | 25 profil. Uzmanlık filtresi, biyografi, yayın listeleri ve ilgili kitap bağlantıları. |
| [Makaleler ve arşiv araması](makaleler.html) | Koleksiyonlar arası arama, kategori filtreleri ve favoriler. Ortak dizine katalog kayıtları eklenerek sonuçlar oluşturulur. |
| [Bilgi yarışması](quiz.html) | 150 soruluk havuzdan zorluk seçimiyle 10, 20 veya 50 soru. Sonuç, yanlışların incelemesi ve yerel en iyi puan kaydı. |
| [Hakkında](hakkinda.html), [iletişim](iletisim.html) | Proje kapsamı ve kaynak yaklaşımı ile tarayıcıda alan bazlı doğrulama yapan iletişim formu. |

## Kullanılan teknolojiler

- **Tarayıcı** · HTML5 belge yapısını, CSS3 ortak görünümü ve kırılma noktalarını, saf JavaScript ise menüyü, koyu ve açık temayı, koleksiyonları ve etkileşimleri yönetir. Fetch API yerel JSON’u yükler. Tema tercihi, favoriler, kitap okuma durumu ve yarışma puanı `localStorage` ile aynı tarayıcı ve site kökeninde saklanır.
- **Geliştirme** · Git sürüm geçmişini tutar. Node.js yerel önizleme, veri üretimi, paket hazırlama ve doğrulama komutlarını çalıştırır. Chrome ve Lighthouse tarayıcı ile performans denetimlerinde kullanılır. Ön yüz, hazır çerçeve veya JavaScript kütüphanesi gerektirmez.

## CEN303 teknik gereksinim eşlemesi

Satırlar çalışma ağacındaki güncel dosyalara göre verilmiştir. Git deposu ve commit geçmişi için doğrudan Git komutu kullanılır.

| Gereksinim | Dosya ve satır | Teknik açıklama |
| --- | --- | --- |
| En az üç ayrı HTML sayfası | [index.html 60–76](index.html#L60-L76), [tarih.html 56–73](tarih.html#L56-L73), [iletisim.html 56–69](iletisim.html#L56-L69) | Ana sayfa, içerik listesi ve iletişim sayfası ayrı belgeler. |
| Ortak gezinme menüsü | [index.html 30–51](index.html#L30-L51), [tarih.html 26–47](tarih.html#L26-L47), [iletisim.html 26–47](iletisim.html#L26-L47) | 842 belgede aynı menü hedefleri bulunur. |
| Anlamsal HTML | [index.html 27–30](index.html#L27-L30), [60–61](index.html#L60-L61), [140](index.html#L140), [tarih/hun.html 86](tarih/hun.html#L86) | `header`, `nav`, `main`, `section`, `footer` ve içerik detayında `article`. |
| Meta viewport | [index.html 5](index.html#L5) | Cihaz genişliğini ve başlangıç ölçeğini tanımlar. |
| HTML form doğrulama nitelikleri | [iletisim.html 69–88](iletisim.html#L69-L88) | `required`, `type="email"`, `minlength` ve `maxlength`. |
| Anlamlı görsel alternatif metni | [index.html 64–66](index.html#L64-L66) | Ana kompozisyon ile Kayı tamgası ve Orhun yazısı açıklanır. |
| Tek ortak harici CSS | [index.html 12](index.html#L12), [tarih.html 10](tarih.html#L10), [iletisim.html 10](iletisim.html#L10) | Tüm belgeler `css/style.css` dosyasını yükler. |
| Flexbox | [css/style.css 113](css/style.css#L113) | Gezinme ve başlık eylemleri esnek satır kullanır. |
| CSS Grid | [css/style.css 169–173](css/style.css#L169-L173) | Koleksiyon düzeni ve kart sütunları ızgara ile kurulur. |
| En az iki medya kırılma noktası | [css/style.css 925–951](css/style.css#L925-L951) | 1100, 940 ve 640 px sınırlarında yerleşim değişir. |
| Açılır mobil menü | [iletisim.html 52](iletisim.html#L52), [js/main.js 69–93](js/main.js#L69-L93), [css/style.css 931–936](css/style.css#L931-L936) | Düğme görünürlüğü ve `aria-expanded` durumunu günceller. |
| CSS değişkenleri | [css/style.css 7–26](css/style.css#L7-L26) | `:root` renk ve tema değerlerini tanımlar. |
| Geçiş veya animasyon | [css/style.css 178](css/style.css#L178), [201](css/style.css#L201) | Kart görselinin dönüşümünde CSS geçişi kullanılır. |
| Hover | [css/style.css 78](css/style.css#L78) | İşaretçi bağlantının alt çizgi rengini değiştirir. |
| Focus | [css/style.css 81](css/style.css#L81), [103](css/style.css#L103) | Klavye odağı görünürdür ve atlama bağlantısı odakta açılır. |
| Harici JavaScript | [index.html 11–16](index.html#L11-L16), [iletisim.html 9–12](iletisim.html#L9-L12) | Uygulama mantığı yerel `.js` dosyalarından yüklenir. |
| Satır içi olay işleyicisi olmaması | [iletisim.html 69–91](iletisim.html#L69-L91), [js/form.js 25–39](js/form.js#L25-L39) | Form olayları betikte bağlanır. 842 HTML’de satır içi olay niteliği bulunmadı. |
| En az üç farklı olay | [js/main.js 75](js/main.js#L75), [js/form.js 25–31](js/form.js#L25-L31) | `addEventListener` ile `click`, `input` ve `submit` dinlenir. |
| Dinamik öğe üretimi | [js/main.js 120–125](js/main.js#L120-L125), [js/arsiv.js 101–109](js/arsiv.js#L101-L109) | `createElement` yardımcısı katalog verisinden kart bileşenleri üretir. |
| Arama veya filtreleme | [js/arsiv.js 196–228](js/arsiv.js#L196-L228), [261–264](js/arsiv.js#L261-L264) | Metin araması ve seçili filtrelerle sonuçlar yeniden hesaplanır. |
| `classList` ile görünüm değişimi | [js/main.js 69–75](js/main.js#L69-L75) | Gezinme menüsünün `open` sınıfı değiştirilir. |
| Fetch API ve `async/await` | [js/main.js 198–207](js/main.js#L198-L207), [217–227](js/main.js#L217-L227) | Yerel JSON isteği ve yanıt ayrıştırması beklenir. |
| Ücretsiz API veya yerel JSON | [js/main.js 198–205](js/main.js#L198-L205), [js/arsiv.js 10–16](js/arsiv.js#L10-L16), [data/filmler.json 1–8](data/filmler.json#L1-L8) | Uygulama aynı kökendeki `data/` dosyalarını kullanır. |
| Yükleniyor durumu | [js/main.js 222–224](js/main.js#L222-L224) | Kullanıcıya mesaj gösterilir ve liste meşgul olarak işaretlenir. |
| Hata ve yeniden deneme | [js/main.js 232–244](js/main.js#L232-L244) | Hata mesajı ve yeniden deneme düğmesi eklenir. |
| `localStorage` | [js/main.js 13–24](js/main.js#L13-L24), [57–63](js/main.js#L57-L63) | Tercihler JSON olarak okunur ve yazılır. |
| `preventDefault` ile form doğrulaması | [js/form.js 10–22](js/form.js#L10-L22), [30–37](js/form.js#L30-L37) | Gönderim olayı durdurulur ve alanlar ayrı ayrı doğrulanır. |
| Alan yanında hata mesajı | [iletisim.html 71–88](iletisim.html#L71-L88), [js/form.js 20–21](js/form.js#L20-L21) | Hata metni ilgili alanın yanındaki erişilebilir öğeye yazılır. |
| Başarı geri bildirimi | [iletisim.html 91](iletisim.html#L91), [js/form.js 38](js/form.js#L38) | Geçerli form için tarayıcı doğrulamasının başarılı olduğu bildirilir. |
| `textContent` ile güvenli metin | [js/main.js 120–125](js/main.js#L120-L125), [js/arsiv.js 198–201](js/arsiv.js#L198-L201), [240](js/arsiv.js#L240), [js/form.js 20](js/form.js#L20) | Metin DOM’a güvenli atanır. Arama girdisi karşılaştırmada kullanılır. |
| API anahtarlarının korunması | [js/main.js 198–206](js/main.js#L198-L206), [js/atlas.js 44–50](js/atlas.js#L44-L50) | Koşullu madde. Uygulama anahtar isteyen bir servis kullanmaz. |
| Hazır çerçeve veya kütüphane kullanmama | [index.html 11–16](index.html#L11-L16), [js/main.js 120–125](js/main.js#L120-L125) | Yerel betikler standart DOM API’leri kullanır. |
| Düzenli klasör yapısı | [preview.cjs 14–25](preview.cjs#L14-L25), [tools/7114-pages.cjs 1–3](tools/7114-pages.cjs#L1-L3) | `css/`, `js/`, `img/`, `data/` ve konu klasörleri ayrıdır. |
| Açıklayıcı değişken ve fonksiyon adları | [js/main.js 133–145](js/main.js#L133-L145), [198–207](js/main.js#L198-L207), [js/form.js 10–22](js/form.js#L10-L22) | `setSafeLink`, `fetchCollection` ve `validateField` yaptıkları işi belirtir. |
| GitHub deposu | [README.md 4](README.md#L4), [herkese açık depo](https://github.com/yigittatis/TurkMirasi) | Kaynaklar main dalında, yayın çıktısı gh-pages dalında. |
| Düzenli ve anlamlı commit mesajları | [Kaynak commitleri](https://github.com/yigittatis/TurkMirasi/commits/main/), [yayın commitleri](https://github.com/yigittatis/TurkMirasi/commits/gh-pages/) | Özgün altı geliştirme commiti kişisel e-posta gizliliği için yerelde korunur. Herkese açık bağımsız depoda doğrulanmış kaynak ekleme, üretim yayını ve README güncellemesi gerçek commitlerle kayıtlıdır. |

## Kullanılan API ve veri kaynakları

Uygulama aynı kökenden yerel dosya okumak için tarayıcının Fetch API’sini kullanır. Harici katalog API’si, API anahtarı ve form gönderim servisi kullanılmaz. `data/` altında 24 JSON dosyası bulunur. Çalışma sırasında okunan dosyalar ve kullanım alanları şöyledir.

| İşlev | Yerel JSON dosyaları |
| --- | --- |
| Arşiv ve ana sayfa | `indeks.json`, `filmler.json`, `turkuler.json`, `eski-turkce.json`, `komutanlar.json`, `rehberler.json`, `gunun-kitabi.json` |
| Tarih, mitoloji ve kültür | `ana-tarih.json`, `tarih.json`, `devletler.json`, `ana-mitoloji.json`, `mitoloji.json`, `kultur.json` |
| Atlas | `atlas.json`, `atlas-etiketler.json`, `atlas-alanlar.json`, `devletler.json`. İki yerel SVG katmanı da istekle yüklenir. |
| Kitap ve ilişkili profiller | `kitaplar.json`, `kitap-yazarlari.json`, `kitap-okumalari.json`, `tarihciler.json`, `komutanlar.json`, `devletler.json` |
| Öğrenme araçları | `alfabe.json` ve `quiz.json` |

`destanlar.json` ve `komutan-savaslari.json` statik içerik üretimi veya doğrulama için kullanılan kaynak verileridir. TRT, Smithsonian Folkways, yayıncılar, film festivalleri ve kütüphaneler ilgili kayıtlarda başvuru ya da dinleme bağlantısı olarak yer alır. Dış medya ve katalog bağlantılarının erişimi sağlayıcıya bağlıdır. Atlasın coğrafi zemini Natural Earth verisine dayanır. Göktürk yazı tipi lisansı proje içinde yer alır. [Natural Earth kullanım koşulları](https://www.naturalearthdata.com/about/terms-of-use/) · [Noto Sans Old Turkic lisansı](fonts/OFL-NotoSansOldTurkic.txt)

Osmanlı’nın 1 Ocak 1886 tarihli sınır katmanı, CShapes 2.0 verisinin atlas için uyarlanmış kesitidir. Kesit aynı CC BY-NC-SA 4.0 lisansıyla paylaşılır. [Atlas kaynakçası](atlas.html#L76) · [CShapes 2.0](https://icr.ethz.ch/data/cshapes/) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Ekran görüntüleri

Obsidian Archive ana sayfası, koyu tema ve iki tarayıcı genişliğinde.

[![Türk Mirası ana sayfası, 1440 piksel masaüstü görünümü](ekran-goruntuleri/7.11.5.B/chrome-4dcBlH/ana1440.jpg)](ekran-goruntuleri/7.11.5.B/chrome-4dcBlH/ana1440.jpg)

[![Türk Mirası ana sayfası, 390 piksel mobil görünüm](ekran-goruntuleri/7.11.5.B/chrome-4dcBlH/ana390.jpg)](ekran-goruntuleri/7.11.5.B/chrome-4dcBlH/ana390.jpg)

Site GitHub Pages üzerinde HTTPS ile ücretsiz, reklamsız ve eğitim amaçlı yayımlanmaktadır. Kaynak depo main dalında, yalnızca statik yayın dosyaları gh-pages dalında yer alır. Yukarıdaki iki ekran görüntüsü masaüstü ve mobil görünümü gösterir.

## Yerel çalıştırma

Node.js zaten yüklüyse proje kökünde şu komutu çalıştırın. Proje için paket kurulumu gerekmez.

```powershell
node preview.cjs 8818
```

Tarayıcıda [http://127.0.0.1:8818/](http://127.0.0.1:8818/) adresini açın. Sunucuyu durdurmak için `Ctrl+C` kullanın. Mevcut bir statik HTTP sunucusu veya VS Code Live Server da kullanılabilir. `index.html` dosyasını `file://` üzerinden açınca tarayıcının yerel Fetch kısıtları katalog, atlas veya yarışma verisinin yüklenmesini engelleyebilir.

## Yapay Zekâ Kullanımı ve Geliştirme Sürecindeki Katkılar

**Öğrenci katkıları.** Öğrenci projenin konusunu ve kapsamını belirledi, içerik kategorilerini seçti, görsel tasarım tercihlerini ve işlevsel gereksinimleri oluşturdu. Siteyi kullanıcı açısından inceleyerek eksiklikleri belirledi ve revizyonları yönlendirdi. Öğrenci manuel kodlama yapmadı.

**ChatGPT.** Proje planlaması, geliştirme stratejisinin oluşturulması, Codex’e verilen görev istemlerinin hazırlanması ve raporların değerlendirilmesi için kullanıldı.

**Codex.** HTML, CSS ve JavaScript kodunun geliştirilmesi, arayüz revizyonları, içerik araştırması, JSON verilerinin hazırlanması, hata giderme, performans optimizasyonu ve otomatik testler için kullanıldı. README ve teknik raporlar da Codex desteğiyle hazırlandı.

**ImageGen.** Ana sayfadaki bozkır sahnesi ve koleksiyonlar için temsili görseller üretmekte kullanıldı. Görsel künyeleri ve yeniden kullanım durumu ilgili sayfalarda belirtilir.

**Diğer yardım kaynakları.** Öğrencinin beyanına göre ChatGPT, Codex ve ImageGen dışında yapay zekâ aracı kullanılmadı. Eğitim videosu, hazır şablon veya başka projeden kod kullanılmadı. Üçüncü taraf veri kaynakları ve lisans atıfları ilgili içerik sayfalarında ve bu belgenin veri kaynakları bölümünde yer alır.
