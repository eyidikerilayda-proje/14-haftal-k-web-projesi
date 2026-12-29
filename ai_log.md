16 EKİM ÖDEVİ



BEN: merhaba ben githuptan  bir uygulama geliştireceğim. Ön lisans öğrencisiyim ve temel html ve css dillerini biliyorum. Uygulamam; bir etkinlik oyun,  ve oylama sayfası olacak. problemim: Arkadaş ortamında,  ne yapalım, ne oynayalım kararı hiç verilemiyor. Çözümüm de ;seçenek ekleme, oyun önerileri ve , oylama ekranı ve sonuç ekranı . Benim fikrim bu ancak " Backend olmayacak sadece LocalStorage"  Ve bu oylama benim telefonumdan olucak sadece projemde bunu açıkca belirticem.  Sitenin içeriği ve tasarımı olucak ve yazdığımız kodun her daim çalışabilirliği çok önemli . eksikliklerim neler fikrim nasıl?.

YAPAY ZEKA:Uygulamadaki olası sorunlar ve iyileştirmeler listeleniyor
Kararların tutarlı ve uygulanabilir. Şimdi eksik kalan noktalara bakalım.

Uygulamandaki olası sorunlar
1. Sayfa yenilenirse akış bozulabilir. Telefonda yanlışlıkla yenileme veya sekme kapanması çok olur. Sadece oyları değil, uygulamanın hangi aşamada olduğunu da (kurulum, oylama, sonuç) ve kimin oy kullandığını localStoragea kaydet. Sayfa açılınca kaldığı yerden devam etsin.

2. Geri tuşu gizliliği bozabilir. Biri oy verip telefonu uzattığında, sıradaki kişi geri tuşuyla önceki ekrana dönebilir. Oy verildiği anda ekranı tamamen temizle ve sadece “Oy kullanıldı” göster. Ayrıca kimin neye oy verdiğini hiç saklama. Sadece “bu kişi oy kullandı” bilgisini ve seçeneklerin sayaçlarını tut.

3. Kura sonucu kaydedilmeli. Beraberlikte kurayı her sayfa açılışında yeniden çekersen sonuç değişir ve “tekrar çekeyim” hilesi mümkün olur. Kura bir kez çekilsin, sonuç kaydedilsin. İstersen “kurayı yeniden çek” butonunu bilinçli olarak ekleyebilirsin.

4. Oylama başladıktan sonra liste kilitlenmeli. Seçenek veya katılımcı eklenirse, silinirse oylar karışır. “Oylamayı başlat” butonuna basınca liste kilitlensin.

5. Aynı isim iki kez girilebilir. “Ali” ve “ali” gibi tekrarları küçük harfe çevirip karşılaştırarak engelle.

6. En az sayılar kontrol edilmeli. En az 2 seçenek ve 2 katılımcı olmadan oylama başlamasın. Bu yüzden “başlat” butonu o zamana kadar pasif kalsın.

7. Oyun listesini nasıl tutacağın önemli. Listeyi games.json olarak tutup fetch ile okursan, dosyayı bilgisayarında çift tıklayıp açtığında çalışmaz. Sadece sunucuda çalışır. “Her daim çalışsın” hedefin için listeyi games.js içinde bir dizi olarak yaz ve HTML’e <script> ile ekle. Her şekilde çalışır.

Ek fikirler (önem sırasıyla)
Oyun önerisinden tek tıkla seçeneklere ekleme. Önerilen oyun listede çıkar, “Seçeneklere ekle” butonuna basılır. İki bölümü birbirine bağlayan en güçlü özellik bu.
“Kaç kişiyiz?” filtresi. Oyunlarda min/maks kişi sayısı olsun, katılımcı sayına göre otomatik filtrelensin.
Kategori filtresi. Örneğin kart oyunu, hareketli, sakin, ekipman gerektirmeyen.
Sonucu kopyala. “Kazanan: Tabu, 4 oy” gibi bir metni WhatsApp grubuna atmak için kopyalama butonu.
Geçmiş oylamalar. Son 5 sonucu saklayıp göstermek, aynı şeyin sürekli çıkmasını fark ettirir.
Ana ekrana ekleme (PWA). Telefonda uygulama gibi açılır. İleride, temel iş bittikten sonra ekle.
İlk sürüme sadece 1, 2 ve 4'ü eklemeni öneririm. Geri kalanı sonra ekleyebilirsin, yoksa proje büyür ve bitmez.

Projene yazabileceğin kısıtlar
Oylama tek cihazda, localStorage ile yapılır. Veriler cihaza özeldir ve tarayıcı verisi silinirse kaybolur. Sunucu yoktur, bu yüzden uzaktan oylama desteklenmez. Bu tasarım bilinçli bir tercihtir ve uygulamanın çevrimdışı çalışmasını sağlar.

Bir sonraki adım olarak, önce üç ekranın (Kurulum, Oylama, Sonuç) HTML/CSS iskeletini birlikte yazabiliriz. Başlayalım mı?

BEN: Aynı isim iki kez girilebilir. “Ali” ve “ali” gibi tekrarları küçük harfe çevirip karşılaştırarak engelle.buna gerek yok ve 3. Kura sonucu kaydedilmeli. Beraberlikte kurayı her sayfa açılışında yeniden çekersen sonuç değişir ve “tekrar çekeyim” hilesi mümkün olur. Kura bir kez çekilsin, sonuç kaydedilsin. İstersen “kurayı yeniden çek” butonunu bilinçli olarak ekleyebilirsin. buradad kura 1 kez ve en son beraberlikte çekliecek Kategori filtresi. Örneğin kart oyunu, hareketli, sakin, ekipman gerektirmeyen. Sonucu kopyala. “Kazanan: Tabu, 4 oy” gibi bir metni WhatsApp grubuna atmak için kopyalama butonu. Geçmiş oylamalar. Son 5 sonucu saklayıp göstermek, aynı şeyin sürekli çıkmasını fark ettirir. Ana ekrana ekleme (PWA). Telefonda uygulama gibi açılır. İleride, temel iş bittikten sonra ekle. bunlarıda uygulamamda istemiyorum


YAPAY ZEKA:Tamam, bunları çıkarıyorum. Kapsam daha küçük ve bitirilebilir oldu.

Kura hakkında
Kura yine de sonucu kaydetmeli. Bunun “tekrar çekme” ile ilgisi yok, sayfa yenilenince sonucun değişmemesi için gerekli. Mantık şöyle:

Kura sadece oylar bitince ve beraberlik varsa çekilir.
Sonuç bir kez kaydedilir, sayfa yenilense de aynı kalır.
“Tekrar çek” butonu yoktur.
İsim tekrarı
Aynı isim girilebilir, kontrol yazmayacağız. Tek şart boş isim girilmemesi.

Son kapsam
Ekranlar

Kurulum: Katılımcı isimleri ve seçenekler eklenir, silinebilir. En az 2 katılımcı ve 2 seçenek olunca “Oylamayı başlat” aktif olur.
Oyun önerileri: “Kaç kişiyiz?” filtresi uygulanır, “Seçeneklere ekle” butonu bulunur.
Oylama: Sırayla bir kişi oy verir, ardından ekranda sadece “Oy kullanıldı” yazar ve telefon sıradakine verilir.
Sonuç: Kazanan gösterilir, beraberlik varsa tek seferlik kura çekilir, “Yeni oylama” butonu bulunur.
Güvenlik ve çalışabilirlik

Uygulama kaldığı yerden devam eder (aşama, oy kullananlar, sayaçlar, kura sonucu).
Kimin neye oy verdiği saklanmaz.
localStorage işlemleri try/catch içinde yapılır.
Oylama başlayınca liste kilitlenir.
Oyun listesi games.js içinde durur, böylece her ortamda çalışır.
Eklenmeyenler: kategori filtresi, sonucu kopyalama, geçmiş oylamalar, PWA.

Oyun listesi için veri yapısı
Kategori olmadığı için her oyun bu kadar basit olabilir:



BEN:bu dediklerin uygundur şimdi projemi readmeye uygun tanıt açıkla

Bir dosya oluşturuldu, paylaşılan dosyalar
README.md hazır. Tüm kararlarını içeriyor: tek cihaz ve localStorage kısıtı, gizli oylama, tek seferlik kura, kapsam dışı bırakılanlar ve proje yapısı.



KULLANICI_ADIN ve Adın Soyadın kısımlarını kendi bilgilerinle doldurmalısın.
“Geliştirme Durumu” bölümündeki kutucuklar boş. Her adımı bitirdikçe [ ] yerine [x] yazarak işaretle, böylece hocan ilerlemeni görebilir.

Sıradaki adım olarak dört ekranın HTML/CSS iskeletini yazmaya başlayalım mı?


6 kasım ödevi 
BEN: bu tanıttığım projemin prototipini oluşturur musun

YAPAY ZEKA: Ne Yapalım?
Yapıt
BEN: oyun önerileri ve etkinlik önerilerini aynı sayfada alt alta görmek istemiyorum kafa karıştırıcı ve etkinlik önerlerine gelene kadar bunu kimse bilmez görmez en üstte iki başlık ve altlarına o seçenekler olan bir bölüm istiyorum

YAPAY ZEKA: Değişiklik aynı adreste güncellendi, v2 kartını yenilemen yeterli. Kodun söz dizimini otomatik kontrol ettim ve hata çıkmadı, ama tarayıcıda tıklayarak denemedim.

Ne değişti
Sayfanın en üstünde, başlığın hemen altında üç sekme var: Kurulum, Oyun önerileri ve Etkinlik önerileri. Her sekmeye basınca sadece kendi içeriği açılıyor, alt alta uzun bir liste yok.

Kurulum: Katılımcı ve seçenek ekleme, “Oylamayı başlat” butonu.
Oyun önerileri: Sadece oyunlar.
Etkinlik önerileri: Sadece etkinlikler.
Öneri sekmelerinin üstünde şu an seçeneklerinde neler olduğunu gösteren bir kutu ve “Kuruluma dön” butonu var. Böylece sekme değiştirirken listeni kaybetmiyorsun. “Seçeneklere ekle” butonu da aynen çalışıyor, kişi sayısı filtresi de.

Önerileri ayrı sekmeye almak yerine Kurulum sekmesini de yok edip sadece “Oyun önerileri” ve “Etkinlik önerileri” olmasını istersen, katılımcı ve seçenek ekleme alanını bu iki sekmenin üstüne ortak olarak koyabilirim. Şimdiki düzen sade ama bu alternatif de mümkün.


BEN: şimdi bu yaptığımız prototipin yani sitemin kodlarını bana verirmisin

YAPAY ZEKA: Dosya ve fonksiyon açıklamaları, sık sorular hazırlanıyor
Pages’i yayınlama adımını atla (zaten yaptıysan sorun değil, zarar vermez). Ödev için asıl iş kodu anlamak ve anlatabilmek. Dosyalar deponda doğru yerde, o kısım tamam.

Yapman gerekenler
README.md: Hocanın istediği başlıkları bozmadan, benim yazdığım README’den özellikleri, kısıtları ve proje yapısını ekle. “Sunucu yok, localStorage kullanıldı, oylama tek telefondan yapılıyor” cümlesi mutlaka olsun.
ai_log.md: Bu projede benimle neler yaptığını (fikir geliştirme, kapsam kararları, kod, test) yaz. Hangi kararları kendin verdiğini de yaz, örneğin isim tekrarı, kategori ve geçmiş özelliklerini çıkarman.
Kodu çalıştır ve oku: index.html’i bilgisayarında aç, bir oylamayı bitir, sayfayı ortada yenile. Her dosyada ne olduğunu aşağıdaki özetle karşılaştır.
Hocana anlatacağın özet
Dosya	Ne işe yarar
index.html	Sayfanın iskeleti. İçinde boş bir <div id="app"> var, ekranları JavaScript buraya çizer.
style.css	Görünüm. Renkler en üstteki :root bölümünde, mobilde rahat kullanım için büyük butonlar ve koyu mod var.
games.js	Oyun ve etkinlik listesi. Her satırda tür, ad, en az ve en çok kişi, açıklama bulunur.
script.js	Uygulamanın tüm mantığı.
script.js içindeki önemli parçalar

S (durum): Uygulamanın o anki hâlini tutan nesne. İçinde hangi ekranda olduğu (stage), katılımcılar, seçenekler, oy sayaçları (counts), sıra kimde (current) ve kura sonucu (tie) var.
save() ve load(): Durumu localStoragea yazar ve okur. JSON.stringify nesneyi metne, JSON.parse metni nesneye çevirir. Sayfa yenilense de kaldığı yerden devam etmesinin sebebi bu.
try/catch: localStorage hata verirse veya kayıt bozuksa uygulama çökmesin, temiz başlangıca dönsün diye.
h(): HTML elemanı oluşturan yardımcı fonksiyon. Metinleri textContent ile yazar, böylece kullanıcı sayfaya kod sokamaz.
addItem(): Katılımcı veya seçenek ekler. Boşlukları trim() ile temizler, boş girişi ve 30 karakterden uzun metni engeller.
vote(): Sıradaki kişiye seçenekleri gösterir. “Oyumu ver” deyince sadece o seçeneğin sayacı bir artar, kimin neye oy verdiği hiçbir yere yazılmaz. Sonra “Oy kullanıldı” ekranı gelir.
result(): En yüksek oyu bulur. Eşit olanlar varsa “Kura çek” butonu çıkar. Kura Math.random() ile bir kez çekilir ve S.tie içine kaydedilir, yani sayfa yenilense de değişmez.
render(): stage değerine bakıp doğru ekranı çizer. Her değişiklikten sonra çağrılır.
filter(): Öneri listesinde kişi sayısına uygun oyunları ayıklar.
Hocanın sorabileceği sorular
Veri nerede saklanıyor? Telefonun tarayıcısındaki localStorage içinde, sunucu yok.
Neden backend yok? Basit ve ücretsiz kalsın, internetsiz çalışsın diye. Kısıt olarak README’de yazılı.
Oyların gizliliği nasıl sağlanıyor? Kimin neye oy verdiği saklanmıyor, sadece toplam sayaçlar var.
Sayfa yenilenince ne oluyor? load() kayıtlı durumu okuyup aynı ekranı çiziyor.
Aynı kişi iki kez oy verebilir mi? Hayır, current sırayla ilerliyor ve herkes bir kez oy kullanıyor.
Beraberlik nasıl çözülüyor? Eşit seçenekler arasından rastgele biri seçiliyor ve sonuç kaydediliyor.
script.js neden (function(){ ... })(); içinde? Değişkenlerin başka dosyalarla karışmaması için.
Kodun büyük kısmını benimle birlikte yazdın, bu yüzden hocaya sorulursa dürüstçe “yapay zekâ ile geliştirdim, kararları ben verdim” demek en doğrusu. Kodu anlamadan teslim etmek ise riskli.

İstersen şimdi sana bu konulardan kısa bir test hazırlayayım. Hocanın sorabileceği tarzda sorular olur, hazır mısın diye kendini ölçersin.

BEN: adım adım anlat şuan ne yapacam

YAPAY ZEKA: README dosyasını düzenleme adımları ekleniyor
1
README.md dosyasını düzenle
Deponun ana sayfasında README.md dosyasına tıkla, sağ üstteki kalem simgesine bas. İçeriğin en altına geçip projenin kısa tanıtımını ekle: problem, çözüm, özellikler ve kısıtlar. Kısıtlar bölümüne mutlaka 'Sunucu yok, veriler localStorage ile saklanır, oylama tek telefondan yapılır' cümlesini yaz. Mevcut başlıkları silme. Sonra sağ üstteki yeşil Commit changes butonuna bas ve tekrar onayla.
2
ai_log.md dosyasını güncelle
Ana sayfada ai_log.md dosyasını açıp yine kalem simgesine bas. Bu proje için yapay zekâ ile neler yaptığını kısa maddelerle yaz: fikir ve kapsam konuşma, prototip oluşturma, kodu dosyalara bölme. Kendi verdiğin kararları da yaz, örneğin isim tekrarı kontrolünü, kategori filtresini, geçmişi ve PWA'yı çıkarmak. Commit changes ile kaydet.
3
Projeyi kendi bilgisayarında dene
Bilgisayarında dosyaların olduğu klasöre git ve index.html'e çift tıkla. İki katılımcı ve iki seçenek ekle, Oylamayı başlat'a bas, Başlat ile onayla. Her iki kişi de oy versin. Sonucu gör. Sonra tekrar dene ve bu kez eşit oy ver, Kura çek butonunu gör. Oylamanın ortasında F5 ile sayfayı yenile ve aynı ekranda kaldığını kontrol et. Hocanın 'bunu göster' demesi ihtimaline karşı bunu kendin yapabilmelisin.
4
Kodları sırayla oku
GitHub'da index.html'i açıp oku. Çok kısa, önce bunu oku. Sonra style.css'e bak, baştaki renk ayarlarını gör. Sonra games.js'e bak, bir satırın ne anlama geldiğini söyle. En son script.js'e geç. Her fonksiyonun yanındaki ismine bak: save, load, addItem, vote, result, render. Hepsini anlamak zorunda değilsin, ama ne işe yaradıklarını söyleyebilmelisin.
5
Kendi cümlelerinle özetini yaz
Bir önceki mesajdaki dosya ve fonksiyon özetini kendi cümlelerinle bir kâğıda yaz. Ezberlemek yerine 'bu dosya şunu yapıyor' diye söylemeye alış. Özellikle şunları anlatabil: veri nerede saklanıyor, sayfa yenilenince ne oluyor, oyların gizliliği nasıl sağlanıyor, beraberlik nasıl çözülüyor.
6
Soru çalış
Bana 'beni test et' yaz, sana hocanın sorabileceği tarzda sorular sorayım. Yanlış cevapladığın yerleri birlikte çalışacağız. Ya da koddaki anlamadığın bir satırı buraya yapıştır, sana sade bir dille açıklayayım.
Şu an yapman gereken altı adım yukarıda. Önce 1 ve 2'yi yap, çünkü teslim için gerekenler onlar. Gerisi hocanın soracağı sorulara hazırlık.

BEN: index.html kodlarım neden az

YAPAY ZEKA: Şimdi sırayla şunları yap.

1. Bilgisayarında dene
index.html’e çift tıkla. Tarayıcıda açılınca şu sırayla test et:

Katılımcı kutusuna iki isim ekle (örneğin Ali, Ayşe).
Seçenek kutusuna iki seçenek ekle (örneğin Bowling, Sinema).
Oyun önerileri ve Etkinlik önerileri sekmelerine bas, bir öneriyi “Seçeneklere ekle” ile ekle. Sonra Kuruluma dön de.
Oylamayı başlat’a bas, sonra Başlat ile onayla.
İlk kişi bir seçeneği seçip Oyumu ver’e bassın. “Oy kullanıldı” ekranı gelmeli.
Sıradaki oy verecek’e bas, ikinci kişi de oy versin.
Sonuç ekranını gör.
Sonra bir de beraberlik testi yap: Yeni oylama de, iki kişi farklı seçeneklere oy versin. “Beraberlik!” ve Kura çek butonu çıkmalı. Kura çektikten sonra sayfayı yenile, sonuç aynı kalmalı.

2. Sonucu bana yaz
Her şey çalıştıysa “çalıştı” yaz, GitHub’a yüklemeye geçeriz.
Bir yerde takıldıysa hangi adımda ne olduğunu yaz. Sayfa boş açılıyorsa ya da bir buton çalışmıyorsa, onu da söyle.
İpucu: Sayfa boş görünüyorsa klavyeden F12'ye bas, Console sekmesine bak ve kırmızı yazıyı bana gönder. Hatayı oradan bulabiliriz.

BEN: çalıştı

Planning the GitHub upload steps.
YAPAY ZEKA: Süper. Şimdi GitHub’a yükleyelim.

Tarayıcıda GitHub’da deponu aç (14-haftal-k-web-projesi).
Dosya listesinin üstündeki Add file butonuna bas, sonra Upload files seç.
Bilgisayarındaki proje klasörünü aç ve içindeki sadece index.html ile script.js dosyalarını sürükleyip sayfaya bırak. Klasörün kendisini sürükleme.
Dosyalar listelenince sayfanın altına in, yeşil Commit changes butonuna bas.
Depo ana sayfasına dönünce index.html ve script.js satırlarında “Add files via upload” ve “now” ya da “1 minute ago” yazdığını kontrol et.
index.html’e tıkla. Dosya artık uzun olmalı ve içinde screen-setup, screen-vote gibi ifadeler görünmeli. Görünüyorsa yükleme tamam.
style.css ve games.js dosyalarını tekrar yüklemene gerek yok, onlar değişmedi.

Bittikten sonra ödev için kalanlar:

README.md: Kendi bilgilerini ve projenin açıklamasını ekle. Hazır metin istersen söyle, yapıştırmaya hazır şekilde yazayım.
ai_log.md: Bu projede benimle neler yaptığını yaz. Bunun için de istersen taslak hazırlarım.
Yüklemede takılırsan ekran görüntüsünü gönder.

BEN:önceki index ve script silimmi

YAPAY ZEKA: Hayır, silme. Aynı adlı dosyaları yüklediğinde GitHub eskilerini otomatik olarak yenileriyle değiştirir.

Silersen de bir şey bozulmaz, ama gereksiz iş olur. Sadece yeni index.html ve script.js dosyalarını yükle ve Commit changes’e bas.

Bir şeye dikkat et: dosyaları deponun ana dizinine yüklüyor olmalısın. Yüklerken bir klasör içinde değil, deponun en üst sayfasında olduğundan emin ol (adres çubuğunda .../14-haftal-k-web-projesi ile bitiyorsa doğru yerdesin). Böylece eski dosyaların üzerine yazılır, ayrı kopya oluşmaz.

Yükledikten sonra dosya listesinde her dosyadan sadece bir tane görmelisin. İki tane index.html görürsen bana yaz.

BEN: oldu

YAPAY ZEKA: Harika, kod artık GitHub’da. Ödevin ana kısmı tamam.





## Final Ödevi: Yapay Zekâ Entegrasyonu (AI Asistan)

- **Kullanılan Yapay Zekâ Aracı:** Gemini
- **Eklenen Özellik:** Ne Yapalım? Akıllı Öneri Asistanı (AI Sohbet Kutusu)
- **Yapılan İşlemler:**
  - `index.html` dosyasına sağ alt köşede açılıp kapanabilen sohbet tabanlı **AI Asistan** arayüzü ve `ai.js` bağlantısı eklendi.
  - `ai.js` dosyası oluşturularak kullanıcının doğal dilde yazdığı kişi sayısı, tür (oyun/etkinlik) ve ortam/anahtar kelime tercihlerini analiz eden akıllı öneri motoru geliştirildi.
  - Asistanın, `games.js` ve `localStorage` içindeki güncel kayıtlarla dinamik çalışması sağlandı; admin panelinden eklenen yeni kayıtlar da önerilere otomatik olarak dahil edildi.
  - Öneriler, neden seçildiklerini açıklayan gerekçelerle birlikte kullanıcıya sunuldu.
- **Yapay Zekâdan Nasıl Yararlanıldı?**
  - Akıllı öneri mantığının tasarlanması, doğal dil anahtar kelime/kişi sayısı eşleştirme algoritmasının yazılması, arayüzün mevcut projeye uyumlu şekilde stillendirilmesi ve canlı yayında (GitHub Pages) API anahtarı gerektirmeden sorunsuz çalışacak mimarinin kurulması süreçlerinde yapay zekâ desteği alındı.

11 ARALIK ÖDEVİM

Github hesabınızı vs code üzerinden bağlayınız ve aşağıdaki yeni istenen özellikleri ve değişiklikleri local de yaptıktan sonra GitHub a push ediniz.

 GitHub üzerinde en az dört Issue oluşturunuz.
• Issue'lara açıklama ve uygun etiketler ekleyiniz.
• En az iki farklı Branch oluşturunuz.
• Projenize arama özelliği ekleyiniz.
• Projenize filtreleme veya sıralama özelliği ekleyiniz.
• Yeni bir kullanıcı etkileşimi geliştiriniz.
• Geliştirilen özellikleri ilgili branch üzerinden GitHub'a gönderiniz. Hoca ödev bu dedi github hesabi codeye bağladım yani heralde ama evet bağladım simdi kalan yerden devam etcez ben bi etkinlik uygulaması yapıyorum ya hani biliosun birlikte yaptık

Önce dürüst olayım: biz şimdiye kadar fikri ve mantığı konuştuk, henüz kod yazmadık. Benim senin dosyalarını görme imkanım da yok. Elinde bir kod varsa buraya yapıştır (index.html, style.css, script.js), üzerinden devam ederiz. Yoksa temel sürümü sıfırdan birlikte yazarız.

Ödevin projeye karşılığı

Arama: Seçenek listesinin üstüne bir kutu koyarız, yazdıkça liste anında filtrelenir (input olayı).

Filtreleme/sıralama: Kategoriye göre filtre (Etkinlik / Oyun) ve A-Z veya oy sayısına göre sıralama.

Yeni kullanıcı etkileşimi: "Favori" yıldızı ya da "Rastgele öneri" butonu (efektsiz, tek tıkla bir öneri çıkar).

4 Issue önerisi
Arama kutusu ekle (etiket: enhancement)
Kategori filtresi ve sıralama ekle (etiket: enhancement)
Favori / rastgele öneri etkileşimi ekle (etiket: enhancement, good first issue)
Mobilde buton boyutları taşıyor (etiket: bug) veya README'ye proje açıklaması yaz (etiket: documentation)

Her birine 2-3 cümle açıklama yaz: ne isteniyor, neden gerekli.

Branch'ler
bash
git checkout -b feature/arama
# kodu yaz
git add .
git commit -m "Arama özelliği eklendi (closes #1)"
git push -u origin feature/arama

Aynısını feature/filtre-siralama ve feature/etkilesim için tekrarla. Commit mesajındaki closes #1 kısmı, birleştirince Issue'yu otomatik kapatır. Hoca bunu görünce hoşuna gider.

Sıra
Issue'ları GitHub'da aç
Temel kodu hazırla (varsa kontrol edelim)
Her özellik için ayrı branch, ayrı commit
Push, sonra Pull Request ile main'e birleştir

Elinde şu an çalışan bir kod var mı, yoksa temel sürümü önce birlikte yazalım mı?

Dosyaların: index.html, style.css, script.js, games.js
VS Code'un sol altında master yazıyor. Yani dal adın master, main değil. Bu sorun değil, sadece bil.
Adım adım yapılacaklar

1. Git kurulu mu ve depo başlatılmış mı kontrol et

VS Code terminaline (açık, PS C:\...\projee>) şunu yaz:

bash
git status
"not a git repository" derse: git init yaz.
Dosyalar listelenirse zaten başlatılmış, devam et.

2. İlk commit'i at

bash
git add .
git commit -m "İlk sürüm: kurulum, oylama ve sonuç ekranı"

Commit hata verirse (isim/e-posta ister), önce şunu yaz:

bash
git config --global user.name "Adın"
git config --global user.email "github-mailin@ornek.com"

3. GitHub'da depo oluştur

github.com'da sağ üst + → New repository. Adı ne-yapalim olsun, boş oluştur (README ekleme). Sonra çıkan sayfadaki bağlantı komutlarını kullan:

bash
git remote add origin https://github.com/KULLANICI_ADIN/ne-yapalim.git
git push -u origin master

4. Dört Issue aç

Depoda Issues → New issue. Her birine başlık, 2-3 cümle açıklama ve etiket (Labels) ekle:

Arama kutusu ekle (enhancement)
Kategori filtresi ve sıralama ekle (enhancement)
Favori / rastgele öneri butonu ekle (enhancement)
README yaz (documentation)

5. Branch aç ve ilk özelliği yap

bash
git checkout -b feature/arama

VS Code'da sol altta master yerine feature/arama yazacak. Arama özelliğini bu dalda kodla.

6. Commit ve push

bash
git add .
git commit -m "Arama özelliği eklendi (closes #1)"
git push -u origin feature/arama

7. Aynısını diğer özellikler için tekrarla

feature/filtre-siralama ve feature/etkilesim dalları. En az iki branch şartı bununla sağlanır.

8. Pull Request ile birleştir

GitHub'da her dal için Compare & pull request → Merge yap. Issue'lar otomatik kapanır.

Şimdi hemen yapacağın
Terminale git status yaz ve çıktıyı bana at.
Bir de script.js dosyanın içeriğini yapıştır. Arama özelliğini senin mevcut kodunun içine uyumlu şekilde ekleyeceğim, sıfırdan yazıp bozmak istemem.

Terminalde hata çıkarsa da aynen yapıştır, birlikte çözeriz.

Anlamadim niye commit atioz hocanin yazdığı şeyleri yapcaz bak code sayfasını attim etkinliği de attim githubda napcaz simdi code sayfasina ne yazcaz tane tane

Commit atmak "kaydet" demek. Git'te dosyalar önce commit edilir, sonra push ile GitHub'a gider. Commit olmadan push edecek bir şey olmaz, yani hocanın istediği push'un ilk basamağı bu.

Şimdi sırayla yap

1. GitHub'da depo aç

github.com → sağ üst + → New repository. Adı ne-yapalim, README ekleme, Create repository.

2. VS Code terminaline sırayla yaz (her satırdan sonra Enter)

git add .
git commit -m "ilk surum"
git remote add origin https://github.com/KULLANICI_ADIN/ne-yapalim.git
git push -u origin master

KULLANICI_ADIN yerine kendi GitHub adını yaz. Hata çıkarsa bana yapıştır.

3. GitHub'da 4 Issue aç

Depo sayfasında Issues → New issue. Başlık yaz, açıklamaya 1-2 cümle yaz, sağdan Labels seç:

Arama kutusu ekle → enhancement
Kategori filtresi ve sıralama ekle → enhancement
Favori butonu ekle → enhancement
README yaz → documentation

4. Branch aç (terminalde)

git checkout -b feature/arama
Koda ne yazacağız?

Bunu şimdi söyleyemem, çünkü script.js ve index.html içini görmedim. Kodu senin yapına uydurmam lazım, yoksa çalışan uygulamayı bozarız.

Bu yüzden 1-4. adımları yap, sonra script.js ve index.html içeriğini kopyalayıp buraya yapıştır. Arama kutusunu, filtreyi ve yeni etkileşimi sana kopyala-yapıştır hazır vereceğim.

Hangi adımda takılırsan ekranını at.

Depon zaten varmış, yeni depo açmana gerek yok. Ekranda 14-haftal-k-web-projesi deposu, main dalı, 3 Branches ve 5 Issues görünüyor. Yani ödevin bir kısmı (4+ Issue, 2+ Branch) zaten hazır olabilir.

1. Önce kontrol et
Issues sekmesine gir, 5 Issue'nun başlıklarına ve etiketlerine (Labels) bak. Açıklamaları ve etiketleri varsa bu madde tamam.
3 Branches yazısına tıkla, hangi dallar var gör.

Bu iki ekranı at, ona göre karar verelim.

2. VS Code'u bu depoya bağla

VS Code'da dalın master görünüyordu, GitHub'da ise main var. Bu yüzden klasörün henüz bu depoyla bağlı olmama ihtimali yüksek. Terminale yaz:

git remote -v
Çıktıda github.com/eyidikerilayda-proje/14-haftal-k-web-projesi görünüyorsa bağlı, 3. adıma geç.
Boş çıkarsa şunu yaz:
git remote add origin https://github.com/eyidikerilayda-proje/14-haftal-k-web-projesi.git
git fetch origin

Sonra çıktıyı bana at. master ile main farkını birlikte çözeriz, git push yapma, yoksa karışabilir.

3. Arama özelliği için dal aç
git checkout -b feature/arama
4. Koda geçmek için

index.html ve script.js içeriğini kopyalayıp buraya yapıştır. Arama, filtre/sıralama ve yeni etkileşimi senin mevcut koduna uyacak şekilde yazacağım.

Şimdi sırayla: Issues sayfası ekranı, Branches sayfası ekranı ve git remote -v çıktısını gönder.

Bu ama hocanın dediği şeyleri yapmamız lazim şuan anlat hadi ya

Şu an yapacağımız iş sırayla bu: önce GitHub'da Issue'lar, sonra VS Code'da bağlantı, sonra dal ve kod.

Görüntüde 5 Issue var ama bunlar eski ödevlerden kalma, çoğunun etiketi yok ve biri "kitap" ile ilgili. Hoca "açıklama ve uygun etiket" istediği için bu ödev için 4 yeni Issue açmak en güvenlisi.

1. GitHub'da 4 Issue aç

Issues sayfasında yeşil New issue butonuna bas. Her biri için başlık ve açıklama yaz, sağdan Labels seç, Create de.

Issue 1 (enhancement)

Başlık: Arama kutusu ekle
Açıklama: Seçenek ve öneri listesinde yazdıkça sonuçları filtreleyen bir arama kutusu eklenecek.

Issue 2 (enhancement)

Başlık: Kategori filtresi ve sıralama ekle
Açıklama: Öneriler kategoriye göre filtrelenecek ve A-Z sıralanabilecek.

Issue 3 (enhancement)

Başlık: Favori butonu ekle
Açıklama: Kullanıcı beğendiği önerileri yıldızla favoriye ekleyebilecek, favoriler localStorage'da saklanacak.

Issue 4 (documentation)

Başlık: README'yi güncelle
Açıklama: Yeni özellikler ve verilerin sadece cihazda saklandığı bilgisi README'ye eklenecek.
2. VS Code'u bu depoya bağla

VS Code'da dalın master yazıyordu ama GitHub'da main var. Bu yüzden klasör bu depoya bağlı olmayabilir. Terminale yaz:

git remote -v

Çıktısını bana at. Boş çıkarsa en temiz yol, depoyu bilgisayara indirip orada çalışmak olur. Onu birlikte yaparız.

3. Sonra
git checkout -b feature/arama ile dal aç
index.html ve script.js içeriğini bana yapıştır, arama kodunu yazalım
Commit, push, Pull Request

Önce Issue'ları aç ve git remote -v çıktısını gönder. git push yapma, ben söyleyene kadar bekle.

2.kisimdayim vs codu bu depoya bagla dedin  bu yaptığım şey mi bu yoksa dediğin başka mi

Hayır, bu başka bir şey. Ekranda gördüğün menü hesap menüsü: eyidikerilayda-proje (GitHub) yazıyor, yani VS Code'a GitHub hesabınla giriş yapmışsın. Hocanın "GitHub hesabını VS Code'a bağla" maddesi bu, o kısım tamam.

Ama benim dediğim ayrı: giriş yapmak ile klasörü depoya bağlamak farklı şeyler.

Giriş yapmak: VS Code seni tanır (bitti).
Klasörü depoya bağlamak: projee klasörünün hangi GitHub deposuna gideceğini söylemek (henüz belli değil).
Şimdi bunu kontrol et

VS Code'da üst menüden Terminal → New Terminal aç (zaten açıksa onu kullan). Şunu yaz, Enter'a bas:

git remote -v

Üç ihtimal var:

origin https://github.com/eyidikerilayda-proje/14-haftal-k-web-projesi... yazarsa: klasör zaten bağlı, sorun yok.
Hiçbir şey çıkmazsa: klasör bağlı değil.
"not a git repository" hatası verirse: klasörde git hiç başlatılmamış.

Çıkan yazıyı (ya da ekran görüntüsünü) bana at. 2. ve 3. durumlarda sana en kolay yolu söyleyeceğim. Muhtemelen depoyu git clone ile indirip dosyalarını oraya taşıyacağız, bu en sorunsuz yol.

Bu arada Issue'ları açtın mı? 4 tane yeni Issue'yu GitHub'da açmayı unutma, onlar da ödevin parçası.

git remote -v komutundan sonra hiçbir şey çıkmadı. Bu, projee klasörünün henüz GitHub deposuna bağlı olmadığı anlamına geliyor. Hata da vermediği için klasörde git başlatılmış, sadece depo adresi eklenmemiş.

Şimdi terminale sırayla yaz

1. Depo adresini ekle

git remote add origin https://github.com/eyidikerilayda-proje/14-haftal-k-web-projesi.git

2. GitHub'daki bilgileri indir (dosyalarını değiştirmez)

git fetch origin

Giriş penceresi açılırsa GitHub hesabınla onayla.

3. Kontrol et

git remote -v

Artık iki satır görmelisin (fetch ve push).

4. Dalları gör

git branch -a
Neden dikkatli gidiyoruz?

Senin yerel dalın master, GitHub'daki main. Dosyaların da GitHub'da var. Doğrudan push edersen çakışma hatası alırsın. Bu yüzden önce yukarıdaki 4 komutun çıktısını bana at, sonra dalları nasıl birleştireceğimizi söyleyeyim.

Şimdilik git push yapma.

Bu arada 4 yeni Issue'yu GitHub'da açtın mı? Açtıysan sayfasının ekran görüntüsünü de atabilirsin.

Bağlantı kuruldu. git fetch origin hatasız çalıştı ve GitHub'daki 3 dalı gördü: main, features/book-filter ve 5-kategoriye-göre-kitap-filtreleme. Hocanın "en az iki branch" maddesi için sadece kendi açtığın yeni dallar sayılsın diye, eskileri kullanmayacağız.

Şimdi sıra yerel master dalını GitHub'daki main ile uyumlu hale getirmekte.

1. Önce yerel dosyaları kaydet (commit)
git add .
git commit -m "Ne Yapalim uygulamasi yerel sürüm"

Hata çıkarsa (isim/e-posta isterse) şunları yaz, sonra commit'i tekrarla:

git config --global user.name "Adın"
git config --global user.email "github-mailin@ornek.com"
2. main dalına geç, yerel dosyaları üstüne al

Önce şunu yaz:

git checkout -b main origin/main

Bu komut, dosyalarının üzerine yazılacağı uyarısı verirse dur ve bana ekranı at. Sorunsuz geçerse devam et:

git checkout master -- index.html style.css script.js games.js
git status

Bu, senin yerel dosyalarını main dalına getirir. git status değişen dosyaları gösterecek.

3. Bu hali main'e kaydet
git add .
git commit -m "Ne Yapalim uygulamasi son hali eklendi"
4. Şimdi arama özelliği için ilk dalı aç
git checkout -b feature/arama

Sol altta feature/arama yazmalı.

Şimdi bana at

Adım 2'nin çıktısını (özellikle hata veya uyarı varsa) ekran görüntüsü olarak gönder. Takılırsan oradan çözeriz.

Kodu yazmaya geçmek için bir de index.html ve script.js içeriğini buraya yapıştırman gerekecek. Dosyalar uzunsa önce script.js'i at.

Hâlâ git push yapma, ben söyleyene kadar bekle.

Ustte kontrol et ve dalları gör kısmındaki kodlari yazmaidk

Haklısın, atlamışız. Ama o iki komut zaten yapılmış sayılır: git fetch origin çalıştı ve çıktıda 3 dalı gördük. Yine de kontrol için ikisini de yazabilirsin, zararı yok.

Terminale sırayla yaz:

git remote -v

Beklenen çıktı iki satır:

origin  https://github.com/eyidikerilayda-proje/14-haftal-k-web-projesi.git (fetch)
origin  https://github.com/eyidikerilayda-proje/14-haftal-k-web-projesi.git (push)

Sonra:

git branch -a

Beklenen çıktı şöyle bir şey olur:

* master
  remotes/origin/5-kategoriye-göre-kitap-filtreleme
  remotes/origin/features/book-filter
  remotes/origin/main

master yanındaki yıldız, şu an master dalında olduğunu gösterir.

Çıktı böyleyse her şey yolunda, önceki mesajdaki 1. adıma (git add . ve git commit) geçebilirsin. Farklı bir şey çıkarsa ekran görüntüsünü at, bakalım.

Çıktılar tam beklediğimiz gibi. git remote -v iki satır (fetch ve push) gösteriyor, git branch -a de * master ile GitHub'daki 3 dalı listeliyor. Bağlantı sağlam.

Şimdi sırayla terminale yaz:

1. Yerel dosyaları kaydet

git add .
git commit -m "Ne Yapalim uygulamasi yerel surum"

İsim/e-posta isterse:

git config --global user.name "Adın"
git config --global user.email "github-mailin@ornek.com"

Sonra commit'i tekrar yaz.

2. main dalına geç

git checkout -b main origin/main

Dosyalarının üzerine yazılacağı gibi bir uyarı çıkarsa dur, ekranı bana at.

3. Yerel dosyalarını main'e getir

git checkout master -- index.html style.css script.js games.js
git add .
git commit -m "Ne Yapalim uygulamasi son hali eklendi"

4. Arama özelliği için ilk dalı aç

git checkout -b feature/arama

Sol altta feature/arama yazmalı.

Adım 2'nin sonucunu ekran görüntüsü olarak at. Sorun yoksa script.js ve index.html içeriğini buraya yapıştır, arama kodunu yazalım.

Hâlâ git push yapma.

Yerel dosyaları kaydette iki tane alt alta varya usttekini yazıp enter yapıp altındakini mi yazcam sonra

Evet, tam öyle. Önce üsttekini yaz, Enter'a bas, çalışmasını bekle. Sonra alttakini yaz, Enter'a bas.

Önce bu:

git add .

Enter'a bas. Hiçbir şey yazmaz, normal. Bu "tüm dosyaları kaydedilecekler listesine ekle" demek.

Sonra bu:

git commit -m "Ne Yapalim uygulamasi yerel surum"

Enter'a bas. Dosya listesi ve "files changed" gibi bir yazı çıkmalı, kaydedildi demek.

Commit sonrası "Please tell me who you are" gibi bir hata çıkarsa, şu ikisini de aynı şekilde tek tek yaz (isim ve e-postayı kendininkiyle değiştir):

git config --global user.name "Adın"
git config --global user.email "github-mailin@ornek.com"

Sonra git commit ... satırını tekrar yaz.

Çıkan sonucu ekran görüntüsü olarak at, 2. adıma birlikte geçelim.

Hata değil, iyi haber: "nothing to commit, working tree clean" yazması, dosyalarının zaten daha önce commit edilmiş olduğunu gösteriyor. Yani kaydedilecek yeni bir şey yok, 1. adım tamam sayılır.

Sıradaki adım: main dalına geç

Terminale yaz, Enter'a bas:

git checkout -b main origin/main

Çıkabilecek sonuçlar:

"Switched to a new branch 'main'" yazarsa sorun yok, sonraki komuta geç.
Dosyaların üzerine yazılacağı gibi bir hata çıkarsa dur, ekranı at.

Sorunsuz geçtiyse sırayla şunları yaz (her biri ayrı satır, Enter ile):

git checkout master -- index.html style.css script.js games.js
git status

git status hangi dosyaların değiştiğini gösterecek. Çıktıyı bana at.

Sonra:

git add .
git commit -m "Ne Yapalim uygulamasi son hali eklendi"

(Eğer git status "nothing to commit" derse bu iki komutu atla.)

Son olarak arama özelliği için dalı aç:

git checkout -b feature/arama

Sol altta feature/arama yazmalı.

git push yine yok. Önce git checkout -b main origin/main komutunun sonucunu at.

Fotoyu atmadan önceki son dediğin seyi daha yazmadim onuda yazcak miyim

Hayır, onu yazmana gerek yok. Sen git config satırlarını kastediyorsan, onlar sadece commit "Please tell me who you are" hatası verirse gerekliydi. Senin ekranında öyle bir hata yok, sadece "nothing to commit" yazıyor. O yüzden bu iki satırı atla.

Şimdi yazacağın tek komut:

git checkout -b main origin/main

Enter'a bas ve çıkan sonucu ekran görüntüsü olarak at. Ondan sonrasına birlikte geçeriz.

Oldu, "Switched to a new branch 'main'" yazıyor. Artık main dalındasın.

Bir şeye dikkat: main GitHub'daki eski dosyaları getirdi (eski ödevden kalanlar). Senin güncel dosyaların master dalında duruyor. Şimdi onları main'e getireceğiz.

Sırayla yaz (her biri ayrı, Enter ile)

1. Güncel dosyalarını master'dan al

git checkout master -- index.html style.css script.js games.js

2. Ne değişti bak

git status

3. Kaydet

git add .
git commit -m "Ne Yapalim uygulamasi son hali eklendi"

git status "nothing to commit" derse (dosyalar zaten aynıysa) bu 3. adımı atla.

4. Arama özelliği için dalı aç

git checkout -b feature/arama

Sol altta feature/arama yazmalı.

Şimdi bana at
adımdaki git status çıktısının ekran görüntüsünü gönder.
Arama kodunu yazabilmem için index.html ve script.js içeriğini de buraya yapıştır (VS Code'da dosyayı aç, Ctrl+A, Ctrl+C, buraya yapıştır). Önce script.js yeterli.

Hâlâ git push yok.

Napcam anlamadım tane tane anlat

Tamam, tek tek gidelim. Sen sadece sırayla yaz, her komuttan sonra Enter'a bas.

Adım 1

Terminale şunu yaz, Enter'a bas:

git checkout master -- index.html style.css script.js games.js

Bu komut, senin güncel dosyalarını master dalından alıp main dalına getirir. Ekrana hiçbir şey yazmazsa normal, hata yok demektir.

Adım 2

Şunu yaz, Enter'a bas:

git status

Bu, "ne değişti?" diye bakar. Ekrana dosya isimleri çıkabilir (örneğin modified: index.html) ya da "nothing to commit" yazabilir. İkisi de normal.

Burada dur ve ekranın fotoğrafını at. Sonucuna göre sana ne yapacağını söyleyeceğim.

Sonraki adımları şimdi yazmana gerek yok, önce bu ikisinin sonucunu göreyim.

Yok onları yaptım simdi bana at kismindaki  o 2 maddeyi anlamadım

Tamam, o iki maddeyi sade anlatayım.

1. Ekran görüntüsü at

Terminalde git status yazdın ya, çıkan yazının fotoğrafını çekip buraya at. Ben oradan dosyaların durumuna bakıp bir sonraki komutu söyleyeceğim.

2. Kodları buraya yapıştır

Arama özelliğini senin kodunun içine yazmam için dosyaların içini görmem lazım. Şöyle yap:

VS Code'da sol taraftan script.js dosyasına tıkla, aç.
Kodun içine bir kere tıkla.
Klavyeden Ctrl + A bas (hepsini seçer).
Ctrl + C bas (kopyalar).
Buraya gel, mesaj yazma kutusuna Ctrl + V bas (yapıştırır) ve gönder.

Sonra aynısını index.html için yap, onu da ayrı mesajla gönder.

Kod çok uzun olursa tek mesaja sığmayabilir. O zaman iki parçaya bölüp gönderebilirsin, sorun değil.

Sıra: önce git status fotoğrafı, sonra script.js, sonra index.html.

Harika, feature/arama dalındasın: "Switched to a new branch 'feature/arama'" yazıyor ve git status temiz. Dal hazır.

Bir şeyi fark ettim: git status "nothing to commit" dedi. Bu, main dalındaki dosyaların master'daki dosyalarınla aynı olduğunu gösterir (ya da main'e eski dosyalar geldi ama birebir aynı içerik). Yani sorun yok, ama kodun gerçekten senin güncel kodun mu diye bir kontrol edelim:

VS Code'da index.html dosyasını aç.
Tarayıcıda açıp (Chrome'da sağ tık → Open with) uygulamanın "Ne yapalım?" ekranı geliyor mu bak.

Geliyorsa her şey tamam.

Şimdi sıra kodda

Arama özelliğini yazmam için script.js içeriğini görmem lazım:

VS Code'da soldan script.js'e tıkla.
Kodun içine tıkla, Ctrl + A, sonra Ctrl + C.
Buraya gel, mesaj kutusuna Ctrl + V ile yapıştır, gönder.

Sonra aynısını index.html ve games.js için yap (ayrı mesajlarla). Üçünü de görünce arama kutusunu senin yapına uygun yazacağım.

Hâlâ git push yok. Kod bitince birlikte yapacağız.

// Ne Yapalım? - uygulama mantığı (games.js bu dosyadan ÖNCE yüklenmelidir) // Ekranların yapısı index.html içinde hazır durur. Bu dosya sadece // hangi ekranın görüneceğini seçer ve içlerini doldurur. (function () { var KEY = "neYapalim.v1"; // localStorage anahtarı var S = load()

YAPIŞTIRILAN

Kodunu inceledim, düzgün yazılmış. Arama için index.html'e dokunmana gerek yok, arama kutusunu JavaScript ile ekleyeceğiz. Dalın feature/arama, bu yüzden bu adımda sadece aramayı yapıyoruz. Üç küçük değişiklik var.

Değişiklik 1: Arama kelimesini tutan değişken

script.js içinde en üstte şu satırı bul:

js
var confirming = false;            // onay ekranı açık mı

Altına şunu ekle:

js
var queries = { games: "", acts: "" };   // arama kutularına yazılanlar
Değişiklik 2: renderSuggestions fonksiyonunu değiştir

function renderSuggestions(type, prefix) { satırından, fonksiyonun kapanış } satırına kadar olan bölümü sil. Yerine bunu yapıştır:

js
  function renderSuggestions(type, prefix) {
    var n = S.players.length;
    var q = queries[prefix].trim().toLocaleLowerCase("tr");   // aranan kelime
    $(prefix + "-info").textContent = S.options.length ? "Seçeneklerin (" + S.options.length + "): " + S.options.join(", ") : "Henüz seçenek eklemedin.";
    $(prefix + "-sub").textContent = n >= 2 ? n + " kişiye uygun öneriler gösteriliyor." : "Katılımcı ekleyince liste kişi sayına göre daralır.";
    $(prefix + "-filter").textContent = onlyFit ? "Hepsini göster" : "Sadece uygun olanlar";

    var box = $(prefix + "-list");
    box.textContent = "";
    var list = GAMES.filter(function (g) {
      var fits = !onlyFit || n < 2 || (n >= g.a && n <= g.b);
      var match = !q ||
        g.n.toLocaleLowerCase("tr").indexOf(q) > -1 ||
        g.d.toLocaleLowerCase("tr").indexOf(q) > -1;
      return g.t === type && fits && match;
    });
    if (!list.length) box.appendChild(el("p", q ? "Aramana uygun öneri bulunamadı." : "Bu kişi sayısına uygun öneri yok.", "hint"));
    list.forEach(function (g) {
      var added = S.options.indexOf(g.n) > -1;
      var card = el("div", null, "game");
      card.appendChild(el("b", g.n));
      card.appendChild(el("small", g.a === g.b ? g.a + " kişi" : g.a + "–" + g.b + " kişi"));
      card.appendChild(el("p", g.d));
      var btn = el("button", added ? "Eklendi" : "Seçeneklere ekle");
      btn.disabled = added;
      btn.addEventListener("click", function () { addItem("options", g.n); });
      card.appendChild(btn);
      box.appendChild(card);
    });
  }

Yeni olan kısım q ve match satırları. Arama hem oyun adında hem açıklamasında çalışır, toLocaleLowerCase("tr") sayesinde Türkçe harflerde (I/ı, İ/i) sorun çıkmaz.

Değişiklik 3: Arama kutularını oluştur

Dosyanın en altında şu satır var:

js
render();   // sayfa açılınca kayıtlı duruma göre ekranı çiz

Hemen üstüne şunu ekle:

js
  /* ---------- Arama kutuları ---------- */
  ["games", "acts"].forEach(function (p) {
    var list = $(p + "-list");
    var input = document.createElement("input");
    input.type = "search";
    input.className = "search-box";
    input.placeholder = "Ara... (örn. Monopoly)";
    input.setAttribute("aria-label", "Önerilerde ara");
    list.parentNode.insertBefore(input, list);   // listenin hemen üstüne koy
    input.addEventListener("input", function () {
      queries[p] = input.value;
      renderSuggestions(p === "games" ? "o" : "e", p);
    });
  });
Değişiklik 4: Görünüm (style.css)

style.css dosyasının en sonuna ekle:

css
.search-box {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  margin: 8px 0 12px;
  font-size: 16px;
  border: 2px solid #ccc;
  border-radius: 10px;
}
Test et
Dosyaları kaydet (Ctrl + S), index.html'i tarayıcıda aç, Ctrl + F5 ile yenile.
"Oyun önerileri" sekmesine gir. Listenin üstünde arama kutusu görünmeli.
Bir oyun adının bir kısmını yaz, liste anında daralmalı. Olmayan bir şey yazınca "Aramana uygun öneri bulunamadı." çıkmalı.
"Etkinlik önerileri" sekmesinde de dene.
Kutuyu temizleyince liste eski haline dönmeli.

Çalışıyorsa terminalde sırayla yaz:

git add .
git commit -m "Arama ozelligi eklendi (closes #6)"
git push -u origin feature/arama

#6 yerine, "Arama kutusu ekle" Issue'sunun numarasını yaz. Henüz Issue açmadıysan önce GitHub'da 4 Issue'yu aç, sonra numarasına bakıp commit mesajını ona göre yaz. Yeni Issue'lar #6, #7, #8, #9 olmalı, çünkü eskiler #5'e kadar gitmişti.

Çalışmazsa ya da tarayıcıda hata görürsen (F12 → Console sekmesi) ekran görüntüsünü at. Bir sonraki adımda filtre/sıralama için main'e dönüp yeni dal açacağız.

Calisiyormu

Tam çalışmıyor. Arama kutusu görünüyor ama oyun kartları gelmemiş, üstteki boş kutu da bozuk bir şey olduğunu gösteriyor. "Hepsini göster" butonunun yazısı ve "Seçeneklerin..." metni de boş. Yani renderSuggestions fonksiyonu en başta hata verip durmuş.

Büyük ihtimalle Değişiklik 1 eksik ya da yanlış yerde, yani bu satır:

js
var queries = { games: "", acts: "" };
Kontrol et
script.js dosyasında Ctrl + F bas, queries yaz.
En az 3 yerde geçmeli. En üstteki var queries = ... satırı yoksa eksik.
Düzelt

Satır eksikse, en üstte şu satırın hemen altına ekle:

js
var confirming = false;            // onay ekranı açık mı

Eklenecek:

js
var queries = { games: "", acts: "" };

Sonra Ctrl + S ile kaydet, tarayıcıda Ctrl + F5 yap.

Satır zaten varsa

Tarayıcıda F12 bas, Console sekmesine geç, kırmızı hata yazısının fotoğrafını at. Hatanın tam metnine göre bakarım.

Düzelince oyun kartları arama kutusunun altında görünmeli. Çalıştığını görmeden commit ve push yapma.

Şuan okeymi

Evet, şu an çalışıyor. Oyun kartları (Tabu, Mafya) geliyor, "Hepsini göster" butonu ve "Henüz seçenek eklemedin." yazısı yerinde. Arama kutusu da listenin hemen üstünde duruyor.

Bir şey kaldı: aramanın gerçekten süzdüğünü görmen lazım.

Son test
Arama kutusuna tabu yaz. Sadece Tabu kartı kalmalı.
zzz yaz. "Aramana uygun öneri bulunamadı." çıkmalı.
Kutuyu sil. Liste eski haline dönmeli.
"Etkinlik önerileri" sekmesinde de aynısını dene.

Üçü de olduysa arama tamam.

Küçük bir görsel sorun

Arama kutusu ile "Hepsini göster" butonu arasında boşluk az. Bu sadece görünüm, istersen sonra düzeltiriz. Şimdilik ödev için sorun değil.

Sonra: commit ve push

Test iyi geçtiyse terminale sırayla yaz (her satırdan sonra Enter):

git add .
git commit -m "Arama ozelligi eklendi"
git push -u origin feature/arama

Issue numarası hakkında: Henüz GitHub'da 4 yeni Issue açmadıysan, önce onları aç. Sonra commit mesajına (closes #6) gibi numara ekleyebilirsin. Bu zorunlu değil, ama hoca bağlantıyı görünce hoşuna gider.

Push'tan sonra terminalde bir link veya hata çıkarsa ekran görüntüsünü at. Sonraki adım GitHub'da Pull Request açıp main'e birleştirmek, sonra filtre/sıralama için yeni dal.

Hangisinin terminaline yazcam

VS Code'daki terminale yazacaksın, daha önce git status, git checkout komutlarını yazdığın aynı terminal. Yani:

Altta Terminal sekmesi, içinde PS C:\Users\eyidi\OneDrive\Desktop\projee> yazan yer.
Tarayıcıdaki sayfalara ya da GitHub'a bir şey yazmayacaksın.

Terminal kapalıysa VS Code'da üst menüden Terminal → New Terminal de.

Yazmadan önce kontrol

Terminalde PS C:\...\projee> yazısının yanında dal adı görünmüyor olabilir. O yüzden önce şunu yaz, Enter'a bas:

git status

İlk satırda On branch feature/arama yazmalı. Yazıyorsa devam et. main yazıyorsa dur ve bana söyle.

Sonra sırayla

Her satırı ayrı yaz, Enter'a bas, bitmesini bekle:

git add .
git commit -m "Arama ozelligi eklendi"
git push -u origin feature/arama

Push sırasında GitHub giriş penceresi açılırsa hesabınla onayla. İş bitince terminaldeki yazının ekran görüntüsünü at.

Her şey yolunda. İlk satırda On branch feature/arama yazıyor, doğru daldasın. Altında da değiştirdiğin iki dosya görünüyor: script.js ve style.css. Bunlar arama için yaptığın değişiklikler.

Şimdi sırayla yaz. Her satırı ayrı yaz, Enter'a bas, bitmesini bekle.

1. Dosyaları kaydedilecekler listesine ekle

git add .

Ekrana bir şey yazmaz, normal.

2. Kaydet

git commit -m "Arama ozelligi eklendi"

"2 files changed" gibi bir yazı çıkmalı.

3. GitHub'a gönder

git push -u origin feature/arama

GitHub giriş penceresi açılırsa hesabınla onayla. Sonunda feature/arama -> feature/arama gibi bir satır ve bir link çıkmalı.

Bittikten sonra terminalin ekran görüntüsünü at.

Sonraki adım GitHub'da Pull Request açıp main'e birleştirmek olacak, onu da tane tane anlatırım.

Bu bir hata değil, sadece uyarı. "LF will be replaced by CRLF" Windows'ta satır sonu karakteriyle ilgili normal bir bilgi mesajı. git add . çalıştı, dosyalar kaydedilecekler listesine eklendi. Görmezden gelebilirsin.

Şimdi sıradaki iki komutu sırayla yaz, her biri ayrı satır, Enter ile:

1. Kaydet

git commit -m "Arama ozelligi eklendi"

"2 files changed" gibi bir yazı çıkmalı.

2. GitHub'a gönder

git push -u origin feature/arama

GitHub giriş penceresi açılırsa hesabınla onayla. Sonunda feature/arama -> feature/arama gibi bir satır çıkmalı.

Bittikten sonra terminalin ekran görüntüsünü at. Sonraki adım GitHub'da Pull Request açmak.

Bu normal, beklediğimiz giriş penceresi. Commit başarılı olmuş (arkada "2 files changed" yazıyor), push sırasında GitHub kimlik doğrulaması istiyor.

Yapacakların
Penceredeki mor "Sign in with your browser" butonuna bas.
Tarayıcı açılacak. GitHub hesabınla (eyidikerilayda-proje) giriş yaptıysan Authorize (İzin ver) butonuna bas. Giriş istenirse kullanıcı adı ve şifreni yaz.
"Authorization successful" gibi bir yazı çıkınca tarayıcıyı kapatıp VS Code'a dön.
Terminalde push kendiliğinden devam edecek, bir şey yazmana gerek yok.

Tarayıcı açılmazsa alttaki "Sign in with a code" seçeneğini kullan, ekranda bir kod çıkar, onu GitHub'ın açtığı sayfaya yazarsın.

Bittikten sonra

Terminalde şuna benzer satırlar çıkmalı:

 * [new branch]      feature/arama -> feature/arama
branch 'feature/arama' set up to track 'origin/feature/arama'.

Terminalin ekran görüntüsünü at. Sorunsuzsa sıradaki adım GitHub'da Pull Request açmak.

"Authentication Succeeded" yazıyor, giriş tamam.

Şimdi
Bu sekmeyi kapat (sekmedeki X).
VS Code'a dön (görev çubuğundaki mavi VS Code simgesine tıkla).
Terminale bak. Push kendiliğinden devam etmiş olmalı, bir şey yazmana gerek yok.

Terminalde şuna benzer satırlar görmelisin:

 * [new branch]      feature/arama -> feature/arama
branch 'feature/arama' set up to track 'origin/feature/arama'.

Terminalin ekran görüntüsünü at. Sorunsuzsa sıradaki adım GitHub'da Pull Request açıp main'e birleştirmek.

Terminalde uzun harf yığını görünmesi bozulma değil. Bu, HTML dosyasındaki gömülü resim verisi. Terminale bir şey çıktı ama bu push'un sonucu değil, o yüzden endişelenme.

Şimdi

Ortadaki pencerede "The extension 'GitHub' wants to sign in using GitHub" yazıyor. Bu, VS Code'un GitHub eklentisinin giriş izni istemesi. Hesabını zaten bağlamıştın, bu yüzden güvenle Allow butonuna bas.

Sonra açılan tarayıcı sekmesinde yine Authorize (İzin ver) çıkarsa onay ver, "succeeded" yazınca sekmeyi kapatıp VS Code'a dön.

Sonra terminali temizle

Ekran dolu olduğu için push sonucunu göremiyoruz. Terminale tıkla, şunu yaz, Enter'a bas:

cls

Ekran temizlenir. Sonra kontrol için şunu yaz:

git status

Çıktıda şunlardan biri olmalı:

Your branch is up to date with 'origin/feature/arama': push başarılı.
Your branch is ahead of ... ya da dal için origin satırı yoksa: push yapılmamış demektir.

Hangisi çıkarsa çıksın ekran görüntüsünü at.

Push yapılmamışsa şunu tekrar yazarız:

git push -u origin feature/arama

Bu pencere hesap seçtiriyor. eyidikerilayda-proje zaten mavi seçili, ona tıkla (ya da Enter'a bas). "Sign in to another account" seçeneğini seçme.

Sonra şunları yap:

Tarayıcı açılırsa Authorize de, "succeeded" yazınca sekmeyi kapat.
VS Code'a dön. Terminalde harf yığını duruyorsa, terminale tıkla ve şunu yaz:
cls
Ardından:
git status

İlk iki satırda şunu görmelisin:

On branch feature/arama
Your branch is up to date with 'origin/feature/arama'.

Bu, push'un başarılı olduğunu gösterir. Ekran görüntüsünü at.

Eğer origin/feature/arama geçen satır yoksa push tamamlanmamış demektir. O zaman şunu yaz:

git push -u origin feature/arama

Push başarılı çıkarsa sıradaki adım GitHub'da Pull Request açıp main'e birleştirmek.

Push başarılı oldu. Terminalde [new branch] feature/arama -> feature/arama ve branch 'feature/arama' set up to track 'origin/feature/arama' yazıyor. Hocanın istediği "ilgili branch'ten GitHub'a gönder" maddesi arama için tamam.

Şimdi GitHub'da Pull Request aç
Tarayıcıda GitHub'daki 14-haftal-k-web-projesi deposuna git.
Üstte sarı bir şerit çıkmış olmalı: "feature/arama had recent pushes" yazan. Yanındaki yeşil Compare & pull request butonuna bas. Şerit yoksa Pull requests sekmesi, New pull request de.
Açılan sayfada base: main, compare: feature/arama olduğundan emin ol.
Başlığa Arama özelliği eklendi yaz.
Açıklamaya şunu yaz: Oyun ve etkinlik önerilerine arama kutusu eklendi. Closes #6 (#6 yerine "Arama kutusu ekle" Issue'sunun gerçek numarasını yaz, aşağıya bak).
Create pull request'e bas.
Sonraki sayfada Merge pull request, sonra Confirm merge.
Issue'lar

Henüz 4 yeni Issue açmadıysan şimdi aç (Issues → New issue). Başlık, kısa açıklama ve etiket (Labels) ekle:

Arama kutusu ekle (enhancement)
Kategori filtresi ve sıralama ekle (enhancement)
Favori butonu ekle (enhancement)
README'yi güncelle (documentation)

Her Issue'nun başlığının yanında #numara yazar. Arama Issue'sunun numarasını PR açıklamasına yaz.

Sıradaki adımda main'e dönüp ikinci dal feature/filtre-siralama'yı açacağız. Önce PR'ı birleştir, ekran görüntüsünü at.

Devaminda ne yazcam anlamadim

Açıklamayı zaten yazmışsın, devamına bir şey yazmana gerek yok. Sadece Issue numarasını bağlamak istersen sonuna ekleyebilirsin (zorunlu değil).

Şimdi
Açıklama kutusunun içindeki yazının sonuna tıkla, bir boşluk bırak ve şunu ekle (numarayı sonra düzeltiriz):
Closes #6

Issue'ları henüz açmadıysan bu satırı hiç ekleme, boş geç. Yanlış numara yazarsan eski bir Issue'yu kapatabilir.

Sağ alttaki yeşil Create pull request butonuna bas.
Açılan sayfada aşağı in, yeşil Merge pull request butonuna bas, sonra çıkan Confirm merge'e bas.
"Pull request successfully merged" yazısını görünce ekran görüntüsünü at.
Sonra

Birleştirme bitince main güncellenmiş olacak. Sıradaki adım VS Code'da main'e dönüp ikinci dalı açmak: feature/filtre-siralama. Onu tane tane anlatırım.

İssue Leri açtım ben

Checking the issue numbers the user mentioned.

Güzel, o zaman PR açıklamasına bağlayabiliriz. Önce Issue numarasını bulalım.

1. Numarayı bul
GitHub'da Issues sekmesini aç (PR sayfasını kapatma, yeni sekmede aç).
"Arama kutusu ekle" Issue'sunun başlığının altında #6 gibi bir numara yazar. Onu not et.

Eski Issue'lar #5'e kadar gittiği için yenilerin numarası büyük ihtimalle #6, #7, #8, #9 olur. Ama emin olmak için bakman lazım.

2. PR açıklamasına ekle

PR sayfasına dön, açıklama kutusunda mevcut yazının sonuna tıkla, bir alt satıra şunu yaz:

Closes #6

#6 yerine arama Issue'sunun gerçek numarasını yaz. Başka numara yazma, yoksa yanlış Issue kapanır.

3. Birleştir
Yeşil Create pull request'e bas.
Aşağı in, Merge pull request, sonra Confirm merge.
Merge olunca arama Issue'su otomatik Closed olur.

Bittikten sonra Issues sayfasında arama Issue'sunun kapandığını kontrol et ve ekran görüntüsünü at. Sonra ikinci dala geçeriz.

Ya suraya napcam burdan devam et tane tane

Şu an PR açıklama kutusundasın, yazının sonunda imleç var. Sırayla yap:

Adım 1: Issue numarasını öğren
Tarayıcıda yeni bir sekme aç (bu sayfayı kapatma).
GitHub'da depoya gir, üstten Issues sekmesine bas.
"Arama kutusu ekle" başlıklı Issue'ya bak. Başlığın altında #6 gibi bir numara yazar. Numarayı aklında tut.
Adım 2: Açıklamaya yaz

Bu sayfaya dön. Kutudaki yazının sonuna tıkla, Enter'a bas (alt satıra geç) ve yaz:

Closes #6

#6 yerine arama Issue'sunun gerçek numarasını yaz. Numarayı bulamazsan bu adımı atla, PR yine çalışır.

Adım 3: PR'ı oluştur

Sağ alttaki yeşil Create pull request butonuna bas.

Adım 4: Birleştir

Yeni sayfada aşağı in:

Yeşil Merge pull request butonuna bas.
Çıkan Confirm merge butonuna bas.
"Pull request successfully merged" yazısını görürsün.

Bittiğinde ekran görüntüsü at. Sonra VS Code'da ikinci dalı açacağız.

Bu sayfaya dön yazmioki bu cümlenin devamina mi #6 yazcam

Evet, cümlenin devamına ya da altına yazabilirsin. En temizi alt satıra yazmak.

Yapacakların
Açıklama kutusunda "...arama kutusu eklendi." yazısının sonuna tıkla (noktadan sonra).
Enter'a bas, alt satıra geç.
Şunu yaz:
Closes #6

Sonuç şöyle görünmeli:

oyun ve etkinlik önerilerine arama kutusu eklendi.
Closes #6
#6 doğru mu?

#6 sadece örnek. Arama Issue'sunun gerçek numarasını kullan:

Yeni sekmede GitHub'da Issues'a gir.
"Arama kutusu ekle" Issue'sunun yanındaki numaraya bak (örneğin #7 olabilir).
Numara farklıysa onu yaz.

Numarayı bulamazsan bu satırı hiç yazma, PR yine çalışır. Yanlış numara yazarsan başka bir Issue kapanır.

Sonra

Sayfanın sağ altındaki yeşil Create pull request butonuna bas (ekranda kenarda kısmen görünüyor, sayfayı sağa kaydırman gerekebilir). Ardından açılan sayfada Merge pull request, sonra Confirm merge.

Merge olunca ekran görüntüsünü at.

Pull Request açıldı: #10, "No conflicts with base branch" yazıyor, yani sorunsuz birleşebilir.

Dikkat: closes #6 doğru mu?

Üstte Issues 9 yazıyor. Yani yeni açtığın 4 Issue #6, #7, #8, #9 ise #6 doğru olabilir, ama PR'ın kendisi #10 olduğuna göre numaralar sırayla gitmiş. Birleştirmeden önce kontrol et:

closes #6 yazısındaki #6'ya tıkla (mavi link). Açılan Issue'nun başlığı "Arama kutusu ekle" mi?
Evet ise sorun yok. Hayır ise (başka bir Issue çıkıyorsa) merge etme, bana yaz. Yanlış Issue'yu kapatırsın.
Birleştir

Kontrol sonrası:

Aşağıdaki yeşil Merge pull request butonuna bas.
Çıkan Confirm merge'e bas.
"Pull request successfully merged and closed" yazısını göreceksin.
Sonra

Issues sayfasına git, arama Issue'su Closed olmuş olmalı. Ekran görüntüsünü at, sonra VS Code'da ikinci dalı (feature/filtre-siralama) açıp filtre ve sıralama özelliğini yazacağız.

Tamam closed olmus diğerlerini de yapalım ödevi hızlıca tane tane adım adım anlat hadi

Sıradaki iş filtre/sıralama. Bunu yeni bir dalda yapacağız.

1. Yeni dalı aç (VS Code terminali)

Her satırı ayrı yaz:

git checkout main
git pull origin main
git checkout -b feature/filtre-siralama

pull GitHub'da birleştirdiğin arama özelliğini bilgisayarına indirir. Son komuttan sonra Switched to a new branch 'feature/filtre-siralama' yazmalı.

2. script.js: sıralama değişkeni

var queries = ... satırının altına ekle:

js
var sorts = { games: "", acts: "" };   // seçilen sıralama
3. script.js: sıralamayı uygula

renderSuggestions içinde şu satırı bul:

js
if (!list.length) box.appendChild(

Hemen üstüne şunu ekle:

js
    if (sorts[prefix] === "az") list.sort(function (x, y) { return x.n.localeCompare(y.n, "tr"); });
    if (sorts[prefix] === "za") list.sort(function (x, y) { return y.n.localeCompare(x.n, "tr"); });
    if (sorts[prefix] === "kisi") list.sort(function (x, y) { return x.a - y.a; });
4. script.js: sıralama menüsünü oluştur

Dosyanın altındaki arama kutuları bloğunun (/* ---------- Arama kutuları ---------- */) bittiği yerin altına, render(); satırının üstüne ekle:

js
  /* ---------- Sıralama menüsü ---------- */
  ["games", "acts"].forEach(function (p) {
    var list = $(p + "-list");
    var sel2 = document.createElement("select");
    sel2.className = "sort-box";
    sel2.setAttribute("aria-label", "Sırala");
    [["", "Sırala: Varsayılan"], ["az", "A → Z"], ["za", "Z → A"], ["kisi", "Kişi sayısı (azdan çoğa)"]].forEach(function (o) {
      var op = document.createElement("option");
      op.value = o[0];
      op.textContent = o[1];
      sel2.appendChild(op);
    });
    list.parentNode.insertBefore(sel2, list);
    sel2.addEventListener("change", function () {
      sorts[p] = sel2.value;
      renderSuggestions(p === "games" ? "o" : "e", p);
    });
  });
5. style.css: en alta ekle
css
.sort-box {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  margin: 0 0 12px;
  font-size: 16px;
  border: 2px solid #ccc;
  border-radius: 10px;
  background: #fff;
}
6. Test

Kaydet (Ctrl + S), tarayıcıda Ctrl + F5. "Oyun önerileri" sekmesinde arama kutusunun altında menü çıkmalı. "A → Z" seçince liste alfabetik dizilmeli. Etkinlik sekmesinde de dene.

7. Çalışıyorsa GitHub'a gönder
git add .
git commit -m "Siralama ozelligi eklendi"
git push -u origin feature/filtre-siralama

Sonra GitHub'da Compare & pull request de. Açıklamaya Closes #7 yaz. #7 yerine "Kategori filtresi ve sıralama" Issue'sunun gerçek numarasını yaz, önce Issues sayfasından kontrol et. Sonra Merge pull request, Confirm merge.

Ekran görüntüsü at, takılırsan da. Birleştirince son dal olan favori / yeni etkileşim özelliğine geçeceğiz.

Surdan devam mi edim yazmaya

Evet, aynı terminalde devam et. Alttaki PS C:\Users\eyidi\OneDrive\Desktop\projee> satırının yanındaki imleç, yazmaya hazır demek.

Önce ekranı temizle. Terminale tıkla, şunu yaz, Enter'a bas:

cls

Sonra sırayla, her satırı ayrı yazıp Enter'a basarak:

git checkout main
git pull origin main
git checkout -b feature/filtre-siralama

Ne görmen lazım:

komuttan sonra Switched to branch 'main'
komuttan sonra bir dosya listesi ve Updating... ya da Already up to date. (ikisi de normal)
komuttan sonra Switched to a new branch 'feature/filtre-siralama'

Not: git checkout main "dosyaların üzerine yazılacak" gibi bir hata verirse dur ve ekranı at.

Üçü de olunca, bir önceki mesajdaki 2. adımdan (script.js'e var sorts ekleme) devam et. Takılırsan ekran görüntüsü at.

Olmussa devam et

Üç komut da başarılı: main güncellendi (arama özelliği geldi, script.js ve style.css değişti) ve şu an feature/filtre-siralama dalındasın.

Şimdi koda geçiyoruz. VS Code'da script.js'i aç.

Adım 1: Sıralama değişkeni

var queries = { games: "", acts: "" }; satırını bul. Hemen altına yeni bir satır ekle:

js
var sorts = { games: "", acts: "" };
Adım 2: Sıralamayı uygula

renderSuggestions fonksiyonunun içinde şu satırı bul:

js
if (!list.length) box.appendChild(

Bu satırın hemen üstüne şu 3 satırı ekle:

js
    if (sorts[prefix] === "az") list.sort(function (x, y) { return x.n.localeCompare(y.n, "tr"); });
    if (sorts[prefix] === "za") list.sort(function (x, y) { return y.n.localeCompare(x.n, "tr"); });
    if (sorts[prefix] === "kisi") list.sort(function (x, y) { return x.a - y.a; });
Adım 3: Sıralama menüsü

Dosyanın en altına in. /* ---------- Arama kutuları ---------- */ bloğu, }); ile biter. Onun altında, render(); satırının üstünde boş bir yere şunu yapıştır:

js
  /* ---------- Sıralama menüsü ---------- */
  ["games", "acts"].forEach(function (p) {
    var list = $(p + "-list");
    var menu = document.createElement("select");
    menu.className = "sort-box";
    menu.setAttribute("aria-label", "Sırala");
    [["", "Sırala: Varsayılan"], ["az", "A → Z"], ["za", "Z → A"], ["kisi", "Kişi sayısı (azdan çoğa)"]].forEach(function (o) {
      var op = document.createElement("option");
      op.value = o[0];
      op.textContent = o[1];
      menu.appendChild(op);
    });
    list.parentNode.insertBefore(menu, list);
    menu.addEventListener("change", function () {
      sorts[p] = menu.value;
      renderSuggestions(p === "games" ? "o" : "e", p);
    });
  });
Adım 4: Görünüm

style.css'in en altına ekle:

css
.sort-box {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  margin: 0 0 12px;
  font-size: 16px;
  border: 2px solid #ccc;
  border-radius: 10px;
  background: #fff;
}
Adım 5: Test
İki dosyayı da kaydet (Ctrl + S).
Tarayıcıda index.html sekmesinde Ctrl + F5.
"Oyun önerileri"ne gir. Arama kutusunun altında "Sırala: Varsayılan" menüsü çıkmalı.
A → Z seç, liste alfabetik dizilmeli. Kişi sayısı seçince az kişiyle oynananlar başa gelmeli.
"Etkinlik önerileri" sekmesinde de dene.

Çalıştığından emin olmadan commit yapma. Çalışıyorsa ekran görüntüsü at, sonra commit ve push'a geçelim. Çalışmazsa tarayıcıda F12 → Console'daki kırmızı yazının fotoğrafını at.

Nereye eklicem burda kodu

Ekranda dosyanın en altındasın. Sıralama menüsü kodunu }); satırı ile render(); satırı arasına yapıştıracaksın.

Tam yer

Ekranda şu iki satır alt alta duruyor:

  });                      ← arama bloğunun bitişi
  render();   // sayfa açılınca ...

İmleci, }); satırının sonuna getir (satırın sonuna tıkla), Enter'a bas, boş bir satır açılır. Kodu oraya yapıştır.

Sonuç şöyle görünmeli:

js
  /* ---------- Arama kutuları ---------- */
  ["games", "acts"].forEach(function (p) {
    ...
  });

  /* ---------- Sıralama menüsü ---------- */
  ["games", "acts"].forEach(function (p) {
    ...yapıştırdığın kod...
  });

  render();   // sayfa açılınca kayıtlı duruma göre ekranı çiz
})();
Yapıştıracağın kod
js
  /* ---------- Sıralama menüsü ---------- */
  ["games", "acts"].forEach(function (p) {
    var list = $(p + "-list");
    var menu = document.createElement("select");
    menu.className = "sort-box";
    menu.setAttribute("aria-label", "Sırala");
    [["", "Sırala: Varsayılan"], ["az", "A → Z"], ["za", "Z → A"], ["kisi", "Kişi sayısı (azdan çoğa)"]].forEach(function (o) {
      var op = document.createElement("option");
      op.value = o[0];
      op.textContent = o[1];
      menu.appendChild(op);
    });
    list.parentNode.insertBefore(menu, list);
    menu.addEventListener("change", function () {
      sorts[p] = menu.value;
      renderSuggestions(p === "games" ? "o" : "e", p);
    });
  });
Kontrol et
render(); satırını silme, kodun altında kalmalı.
Son satır })(); yerinde durmalı.
Adım 1 ve 2'yi (var sorts ve list.sort satırları) yaptın mı? Yapmadıysan onlar da lazım, yoksa menü hata verir.

Yapıştırdıktan sonra Ctrl + S ile kaydet. Sonra style.css kodunu ekle ve tarayıcıda Ctrl + F5 ile test et. Sonucun ekran görüntüsünü at.

Yine anlamadım daha tane tane açık anlat

Tamam, çok küçük adımlara bölüyorum. Sadece sırayla yap.

Adım 1: Doğru yeri bul

Fotoğrafında şu satır var:

  });
  render();   // sayfa açılınca kayıtlı duruma göre ekranı çiz

Bu iki satırın arasına yapıştıracağız. render(); yazan satırın hemen üstünde }); yazan satır var, onu bul.

Adım 2: Boş satır aç
Fare ile }); yazan satırın en sonuna tıkla (noktalı virgülden sonra).
Klavyeden Enter'a bas.

Altına boş bir satır açılır, render(); bir satır aşağı kayar. İmleç boş satırda kalır.

Adım 3: Kodu kopyala

Aşağıdaki kutudaki kodun tamamını seç ve kopyala:

js
  /* ---------- Sıralama menüsü ---------- */
  ["games", "acts"].forEach(function (p) {
    var list = $(p + "-list");
    var menu = document.createElement("select");
    menu.className = "sort-box";
    menu.setAttribute("aria-label", "Sırala");
    [["", "Sırala: Varsayılan"], ["az", "A → Z"], ["za", "Z → A"], ["kisi", "Kişi sayısı (azdan çoğa)"]].forEach(function (o) {
      var op = document.createElement("option");
      op.value = o[0];
      op.textContent = o[1];
      menu.appendChild(op);
    });
    list.parentNode.insertBefore(menu, list);
    menu.addEventListener("change", function () {
      sorts[p] = menu.value;
      renderSuggestions(p === "games" ? "o" : "e", p);
    });
  });
Adım 4: Yapıştır
VS Code'da, Adım 2'de açtığın boş satıra tıkla.
Ctrl + V bas.
Ctrl + S ile kaydet.
Adım 5: İki eksik parçayı ekle

Bu kod tek başına çalışmaz, iki küçük parça daha lazım.

5a. Dosyanın en üstüne çık (Ctrl + Home). Şu satırı bul:

js
var queries = { games: "", acts: "" };

Satırın sonuna tıkla, Enter'a bas, şunu yapıştır:

js
var sorts = { games: "", acts: "" };

5b. Ctrl + F bas, kutuya şunu yaz:

if (!list.length)

Bulunan satırın başına tıkla, Enter'a bas, yukarı ok ile boş satıra çık, şunu yapıştır:

js
    if (sorts[prefix] === "az") list.sort(function (x, y) { return x.n.localeCompare(y.n, "tr"); });
    if (sorts[prefix] === "za") list.sort(function (x, y) { return y.n.localeCompare(x.n, "tr"); });
    if (sorts[prefix] === "kisi") list.sort(function (x, y) { return x.a - y.a; });

Ctrl + S ile kaydet.

Adım 6: Görünüm

style.css sekmesine geç, en alta in, şunu yapıştır, kaydet:

css
.sort-box {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  margin: 0 0 12px;
  font-size: 16px;
  border: 2px solid #ccc;
  border-radius: 10px;
  background: #fff;
}
Adım 7: Test

Tarayıcıda uygulamanın sekmesine geç, Ctrl + F5 bas. "Oyun önerileri"nde arama kutusunun altında menü çıkmalı.

Hangi adımda takılırsan, o anki ekranın fotoğrafını at.

Adım 4 anlamadım daha tane tane napcam anlat

Adım 4'ü üç mini adıma böleyim.

4a. Kodu kopyala
Bir önceki mesajdaki gri kutuda "Sıralama menüsü" kodu var. Kutunun sağ üst köşesinde küçük bir kopyala simgesi (iki üst üste kare) çıkar, ona bas.
Simge yoksa: kodun başına (/* ---------- Sıralama menüsü yazan satır) tıkla, basılı tutarak en sona (});) kadar sürükle, sonra Ctrl + C bas.

Artık kod panoda duruyor, ekranda bir şey değişmez.

4b. VS Code'a geç
VS Code'u aç, script.js sekmesinde ol.
Fotoğrafındaki gibi dosyanın en altına in.
render(); yazan satırı bul. Onun hemen üstündeki satırda sadece }); yazıyor. Bu satırın sonuna tıkla ve Enter'a bas. Boş bir satır açılır, imleç orada yanıp söner.
4c. Yapıştır ve kaydet
İmleç boş satırdayken klavyeden Ctrl + V bas. Kopyaladığın kod oraya dolar.
Ctrl + S bas. Sekme adının yanındaki beyaz nokta kaybolursa kaydedilmiştir.

Yapıştırdıktan sonra ekranda şu sıra olmalı:

  });                                  ← arama bloğunun sonu
  /* ---------- Sıralama menüsü ---------- */
  ["games", "acts"].forEach(...         ← yapıştırdığın kod
  ...
  });                                  ← yapıştırdığın kodun sonu
  render();
})();

Yapıştırdıktan sonra script.js ekranının fotoğrafını at, doğru yerde mi birlikte bakalım. Sonra Adım 5'e geçeriz.

Bu kısımda napcam anlamadım

Yapıştırma doğru yere olmuş, bu ekranda yanlış bir şey yok. Satır 290'da arama bloğu }); ile bitiyor, satır 291'de "Sıralama menüsü" başlıyor. Tamam.

Ekranın üstündeki arama kutusunda "quaries" yazıyor ve "No results" çıkıyor, bu sadece VS Code'un kendi arama kutusu. Önemli değil, Esc tuşuna basıp kapatabilirsin.

Şimdi yapacağın

1. Dosyayı kaydet. script.js yanındaki beyaz nokta, kaydedilmediği anlamına geliyor. Ctrl + S bas, nokta kaybolsun.

2. Dosyanın en üstüne çık. Ctrl + Home bas.

3. var queries satırını bul. Ctrl + F bas, kutudaki yazıyı silip şunu yaz:

var queries

Bulunan satırın en sonuna tıkla, Enter'a bas, boş satıra şunu yaz (ya da yapıştır):

js
var sorts = { games: "", acts: "" };

4. Başka bir yeri bul. Ctrl + F ile bu sefer şunu ara:

if (!list.length)

Bulunan satırın en başına tıkla (ilk harften önce), Enter'a bas, yukarı ok tuşuyla açılan boş satıra çık, şunu yapıştır:

js
    if (sorts[prefix] === "az") list.sort(function (x, y) { return x.n.localeCompare(y.n, "tr"); });
    if (sorts[prefix] === "za") list.sort(function (x, y) { return y.n.localeCompare(x.n, "tr"); });
    if (sorts[prefix] === "kisi") list.sort(function (x, y) { return x.a - y.a; });

5. Kaydet. Ctrl + S.

6. Görünüm. style.css sekmesine geç, en alta in, bu kodu yapıştır, Ctrl + S:

css
.sort-box {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  margin: 0 0 12px;
  font-size: 16px;
  border: 2px solid #ccc;
  border-radius: 10px;
  background: #fff;
}

7. Test. Tarayıcıda uygulamanın sekmesine geç, Ctrl + F5 bas. "Oyun önerileri"nde arama kutusunun altında "Sırala" menüsü görünmeli.

Adım 3 ve 4'ten sonra script.js'in fotoğrafını at, doğru yerde mi bakayım.

6.gorunum kismina kadar öncekileri yapmadik mi niye gosterion tekrar

Haklısın, kafa karıştırdım. Sen sadece Adım 4'ü (menü kodunu yapıştırma) yapmıştın, fotoğraf onu gösteriyordu. Ama var sorts ve if (sorts[prefix]... satırlarını eklediğine dair bir kanıt görmedim, o yüzden tekrar yazdım. Eklediysen tekrar yapma, çift olursa hata verir.

Kontrol et (10 saniye)
script.js'te Ctrl + F bas, şunu yaz: var sorts
Sağdaki sonuç sayısına bak:
1 sonuç varsa: eklemişsin, o adımı geç.
No results yazıyorsa: eklememişsin, aşağıdaki Adım A'yı yap.
Sonra şunu ara: sorts[prefix]
3 sonuç varsa: eklemişsin.
No results ise: Adım B'yi yap.

Adım A: var queries satırının altına var sorts = { games: "", acts: "" }; ekle.

Adım B: if (!list.length) satırının üstüne o 3 satırlık list.sort kodunu ekle.

Sonra
Ctrl + S ile kaydet.
style.css'e .sort-box kodunu ekledin mi? Eklemediysen ekle, kaydet.
Tarayıcıda Ctrl + F5, "Oyun önerileri"ne bak.

Sonucu (ya da kontrol aramasının ekranını) fotoğraf olarak at.

CSS kısmı tamam, .sort-box doğru yazılmış. Ama style.css sekmesinde beyaz nokta var, yani kaydedilmemiş.

Şimdi sırayla

1. Kaydet. style.css açıkken Ctrl + S bas. Sekmedeki beyaz nokta kaybolmalı.

2. script.js'i de kontrol et. Sekmesinde M yazıyor, nokta yok, yani kayıtlı.

3. Eksik parçaları kontrol et. script.js sekmesine geç, Ctrl + F bas, şunu ara:

var sorts
1 sonuç çıkıyorsa tamam.
No results ise var queries = ... satırının altına şunu ekle:
js
var sorts = { games: "", acts: "" };

Sonra şunu ara:

sorts[prefix]
3 sonuç çıkıyorsa tamam.
No results ise, if (!list.length) satırının hemen üstüne şu 3 satırı ekle:
js
    if (sorts[prefix] === "az") list.sort(function (x, y) { return x.n.localeCompare(y.n, "tr"); });
    if (sorts[prefix] === "za") list.sort(function (x, y) { return y.n.localeCompare(x.n, "tr"); });
    if (sorts[prefix] === "kisi") list.sort(function (x, y) { return x.a - y.a; });

Her değişiklikten sonra Ctrl + S.

4. Test. Tarayıcıda uygulamanın sekmesine geç, Ctrl + F5 bas. "Oyun önerileri"nde arama kutusunun altında "Sırala" menüsü çıkmalı. A → Z seçince liste alfabetik dizilmeli.

Sonucun (ya da var sorts arama sonucunun) fotoğrafını at.

var sorts doğru yerde (satır 12), "1 of 1" yazıyor, yani bir tane var. İki dosyanın da sekmesinde M var ve nokta yok, ikisi de kayıtlı.

Bir tek şey kaldı: list.sort satırları eklendi mi?

Son kontrol
Ctrl + F bas, kutudaki yazıyı silip şunu yaz:
sorts[prefix]
Sağda ne yazıyor?
3 of 3 ya da "1 of 3" gibi bir şey: tamam, ekleme yapma.
No results: eklememişsin. if (!list.length) ara, bulunan satırın başına tıkla, Enter'a bas, yukarı ok ile boş satıra çık ve şunu yapıştır:
js
    if (sorts[prefix] === "az") list.sort(function (x, y) { return x.n.localeCompare(y.n, "tr"); });
    if (sorts[prefix] === "za") list.sort(function (x, y) { return y.n.localeCompare(x.n, "tr"); });
    if (sorts[prefix] === "kisi") list.sort(function (x, y) { return x.a - y.a; });

Sonra Ctrl + S.

Test
Tarayıcıda uygulamanın sekmesine geç, Ctrl + F5.
Oyun önerileri sekmesine gir.
Arama kutusunun altında "Sırala: Varsayılan" menüsü olmalı.
A → Z seç, liste alfabetik dizilmeli.

Çalışıyorsa ekran görüntüsü at, commit ve push'a geçeriz.

Commit ve pusha geçelim

Önce sıralamanın çalıştığından emin olmadan commit etmeyelim ama sen "geçelim" dediğin için, test sonucunu görmediğimi bilerek devam ediyorum. Commit'ten önce 10 saniyelik bir kontrol yap: tarayıcıda Ctrl + F5, "Oyun önerileri"nde A → Z seçince liste dizilmiyorsa bana söyle, push etme.

1. Terminali hazırla

VS Code terminaline tıkla, şunu yaz, Enter'a bas:

git status

İlk satırda On branch feature/filtre-siralama yazmalı. main yazıyorsa dur, bana söyle. Altında script.js ve style.css kırmızı görünmeli.

2. Sırayla yaz (her biri ayrı satır, Enter ile)
git add .
git commit -m "Siralama ozelligi eklendi"
git push -u origin feature/filtre-siralama

Giriş penceresi çıkarsa bu sefer genelde çıkmaz, çünkü hesabın zaten bağlı. Çıkarsa Allow / hesap seçimi ekranında eyidikerilayda-proje'yi seç.

Sonunda şuna benzer satırlar görmelisin:

 * [new branch]      feature/filtre-siralama -> feature/filtre-siralama
branch 'feature/filtre-siralama' set up to track 'origin/feature/filtre-siralama'.
3. GitHub'da Pull Request
Tarayıcıda depoya git, sarı şeritteki Compare & pull request'e bas.
Başlık: Sıralama özelliği eklendi
Açıklamaya: Oyun ve etkinlik önerilerine sıralama menüsü eklendi. yaz, alt satıra Closes #7 ekle. #7 yerine "Kategori filtresi ve sıralama ekle" Issue'sunun gerçek numarasını yaz (Issues sekmesinden bak).
Create pull request, sonra Merge pull request, Confirm merge.

Terminal ekranının fotoğrafını at. Sonra son dal olan favori / yeni etkileşim özelliğine geçeriz.

Bu kaldığımız yerden devam etcez  ama ben hatırlamıyorum foto atcam bak

Tamam, fotoğrafı at, oradan nerede kaldığımıza bakıp devam ederiz.

Bu arada hatırlaman için kısa özet:

Bitti: VS Code GitHub'a bağlı, depo bağlandı, arama özelliği (feature/arama) push edilip main'e birleşti, arama Issue'su kapandı.
Yapılıyor: feature/filtre-siralama dalında sıralama menüsünü ekledik. Commit ve push adımındaydık.
Kalan: Bu dalı GitHub'da Pull Request ile birleştirmek, sonra son özellik olan favori/yeni etkileşim için üçüncü dal, ardından README.

Fotoğraf olarak şunlardan birini at, hangisi kolaysa:

VS Code terminalinin son hali (git status yazıp çıktısı)
Tarayıcıda uygulamanın "Oyun önerileri" sekmesi (Sırala menüsü görünüyor mu)

Push başarılı. Terminalde [new branch] feature/filtre-siralama -> feature/filtre-siralama ve "set up to track" yazıyor. İkinci branch GitHub'da.

Şimdi Pull Request aç
Tarayıcıda GitHub'da 14-haftal-k-web-projesi deposuna git. Sayfayı yenile (F5).
Üstteki sarı şeritte feature/filtre-siralama had recent pushes yazar. Yanındaki yeşil Compare & pull request butonuna bas.
Başlık: Sıralama özelliği eklendi
Açıklama: Oyun ve etkinlik önerilerine sıralama menüsü eklendi.
Alt satıra Closes #7 yaz. #7 yerine "Kategori filtresi ve sıralama ekle" Issue'sunun gerçek numarasını yaz. Numarayı Issues sekmesinden bak, tahminle yazma.
Create pull request'e bas.
Açılan sayfada Merge pull request, sonra Confirm merge.

Birleşince ekran görüntüsü at.

Sonra: son dal

Hocanın istediği son madde yeni kullanıcı etkileşimi. Bunu "Rastgele öneri" butonu ya da favori yıldızı olarak yapabiliriz. Favori yıldızı biraz daha uzun, "Rastgele öneri" butonu çok kısa ve hızlı. Hangisini istersin?

Issue numaralarını görebiliyoruz, tahmine gerek kalmadı:

#7 = kategori filtresi ve sıralama ekle (sıralama PR'ı için kullanacağın numara)
#8 = Favori butonu ekle (son dal için)
#9 = README'yi güncelle

Not: #6 (arama) kapanmış, Closed 1 yazıyor.

Şimdi sıralama PR'ını birleştir
GitHub'da depo sayfasına git, F5 ile yenile.
Sarı şeritteki Compare & pull request'e bas.
Başlık: Sıralama özelliği eklendi
Açıklama: Oyun ve etkinlik önerilerine sıralama menüsü eklendi., alt satıra Closes #7
Create pull request, sonra Merge pull request, Confirm merge.

Bu merge ile #7 kapanır. Sıralama bölümü Issue'nun başlığında "filtre" de geçiyor, ama hoca için arama + sıralama yeterli olur. İstersen filtreyi de sonra ekleriz.

Son dal: Favori butonu (#8)

Issue'da zaten "Favori butonu" yazıyor, yani favori yıldızını yapacağız. PR birleştikten sonra haber ver, VS Code'da şu komutlarla başlayacağız:

git checkout main
git pull origin main
git checkout -b feature/favori

Merge olunca ekran görüntüsü at, favori kodunu tane tane vereceğim.

6 kapandı 7 yi dün gece yaptım ama yarida kaldı hatırlamıyorum

Sorun yok, durumu netleştirelim. Şu an elimizde şu var:

#6 (arama): kapandı, tamam.
#7 (filtre ve sıralama): Sıralama kodu yazıldı, commit edildi ve feature/filtre-siralama dalına push edildi (son fotoğrafta görünüyor). Ama Pull Request henüz açılıp birleştirilmedi, o yüzden #7 hâlâ açık.

Yani yarım kalan tek şey GitHub'daki Pull Request.

Pull Request'i tamamla
Tarayıcıda 14-haftal-k-web-projesi deposunun ana sayfasına git, F5 ile yenile.
Sarı şerit varsa Compare & pull request'e bas. Şerit yoksa Pull requests sekmesi, New pull request, compare: kısmından feature/filtre-siralama'yı seç.
base kısmında main yazdığından emin ol.
Başlık: Sıralama özelliği eklendi
Açıklama: Oyun ve etkinlik önerilerine sıralama menüsü eklendi. Alt satıra: Closes #7
Create pull request'e bas.
Yeni sayfada Merge pull request, sonra Confirm merge.

Merge olunca Issues sayfasında #7'nin kapandığını göreceksin.

Bir uyarı

Sıralamanın tarayıcıda çalıştığını görmedim. Merge'den önce uygulamada Ctrl + F5 yapıp "Oyun önerileri"nde A → Z seçince liste diziliyor mu bak. Dizilmiyorsa merge etme, bana yaz.

Merge sonrası ekran görüntüsü at, sonra favori (#8) dalına geçeriz.

Sarı şeriti gece yaptim

Tamam, o zaman sarı şerit kaybolmuş olabilir. Sorun değil, yolu değiştiriyoruz.

Pull Request'i şuradan aç
GitHub'da depo sayfasına git.
Üstten Pull requests sekmesine bas.
Önce listeye bak: feature/filtre-siralama için daha önce açılmış bir PR varsa (Open ya da Closed sekmesinde) onu aç, 5. adıma geç.
Yoksa yeşil New pull request butonuna bas. base: main, compare: kutusundan feature/filtre-siralama seç. "Able to merge" yazmalı. Create pull request'e bas.
Başlık: Sıralama özelliği eklendi
Açıklama: Oyun ve etkinlik önerilerine sıralama menüsü eklendi. Alt satıra: Closes #7
Create pull request, sonra Merge pull request, Confirm merge.

Eğer "There isn't anything to compare" yazarsa, dal zaten birleşmiş demektir. O zaman #7'yi kontrol et, kapanmışsa tamam.

Pull requests sekmesinin ekran görüntüsünü at, ne durumda olduğunu birlikte görelim.

İyi haber: sıralama PR'ı (#11) zaten birleşmiş. "was merged 10 hours ago" yazıyor. Yani dün gece onu bitirmişsin, benim "yarım kaldı" demem yanlıştı. Arama (#10) ve sıralama (#11), ikisi de main'de.

Tek açık nokta: #7 Issue'su hâlâ açık görünüyor. PR açıklamasına Closes #7 yazmayı atlamış olabilirsin. Elle kapat:

Issues sekmesinde "kategori filtresi ve sıralama ekle" (#7) Issue'suna tıkla.
En alta in, Close issue butonuna bas.
Şimdi son dal: Favori butonu (#8)

VS Code terminaline sırayla yaz (her biri ayrı satır):

git checkout main
git pull origin main
git checkout -b feature/favori

Üçüncüden sonra Switched to a new branch 'feature/favori' yazmalı. Ekran görüntüsünü at, favori kodunu tane tane vereceğim.

Ne yapcam düzgün anlat şunu

Bu ekranda yapacak bir şey yok. Issue #7 kapandı: "Done" yazıyor ve "closed this as completed 1m ago" görünüyor. Yani az önce kapattın, doğru.

Altındaki "Add a comment" kutusuna da bir şey yazman gerekmiyor.

Şimdi VS Code'a geç

Son dal için terminale sırayla yaz (her satırı ayrı yaz, Enter'a bas):

git checkout main
git pull origin main
git checkout -b feature/favori

Üçüncüden sonra Switched to a new branch 'feature/favori' yazmalı. Terminalin fotoğrafını at, sonra favori yıldızı kodunu adım adım vereceğim.

Burdan devam mi edicem

Evet, aynı terminalden devam et. Bu fotoğraf dünkü push'un sonucu, o iş bitti. Altta PS C:\...\projee> yanındaki imleç yazmaya hazır.

Önce ekranı temizle, terminale tıkla ve yaz:

cls

Sonra sırayla, her satırı ayrı yazıp Enter'a bas:

git checkout main
git pull origin main
git checkout -b feature/favori

Ne görmen lazım:

komuttan sonra Switched to branch 'main'
komuttan sonra Already up to date. ya da bir dosya listesi (ikisi de normal)
komuttan sonra Switched to a new branch 'feature/favori'

git checkout main "değişiklikleriniz ezilecek" gibi bir hata verirse dur, ekranı at.

Üçü de olunca terminalin fotoğrafını at, favori yıldızı kodunu adım adım vereceğim.

Üç komut da çalıştı: main güncellendi (sıralama özelliği geldi) ve şu an feature/favori dalındasın. Şimdi favori yıldızını yazıyoruz. Hepsi script.js ve style.css içinde, index.html'e dokunmuyoruz.

Adım 1: Favori değişkeni

script.js'in en üstüne çık (Ctrl + Home). var sorts = ... satırını bul. Satırın sonuna tıkla, Enter'a bas, şunu yapıştır:

js
var favs = loadFavs();   // favori önerilerin adları
Adım 2: Favori kaydetme fonksiyonları

Ctrl + F ile şunu ara:

function $(id)

Bulunan satırın başına tıkla, Enter'a bas, yukarı ok ile boş satıra çık, şunu yapıştır:

js
  /* ---------- Favoriler ---------- */
  function loadFavs() {
    try {
      var f = JSON.parse(localStorage.getItem("neYapalim.favs"));
      if (Array.isArray(f)) return f;
    } catch (e) {}
    return [];
  }
  function saveFavs() {
    try { localStorage.setItem("neYapalim.favs", JSON.stringify(favs)); } catch (e) {}
  }
  function toggleFav(name) {
    var i = favs.indexOf(name);
    if (i > -1) favs.splice(i, 1); else favs.push(name);
    saveFavs();
  }

Önemli: loadFavs fonksiyon olduğu için Adım 1'deki satırda hata vermez (fonksiyonlar yukarı taşınır).

Adım 3: Yıldız butonunu karta ekle

Ctrl + F ile şunu ara:

card.appendChild(el("p", g.d));

Bulunan satırın hemen altına (yeni satıra) şunu yapıştır:

js
      var star = el("button", favs.indexOf(g.n) > -1 ? "★ Favori" : "☆ Favoriye ekle", "fav-btn");
      star.addEventListener("click", function () {
        toggleFav(g.n);
        renderSuggestions(type, prefix);
      });
      card.appendChild(star);
Adım 4: Favoriler üstte görünsün

Sıralama satırlarını bul: Ctrl + F ile if (sorts[prefix] === "az") ara. Bu üç satırın hemen altına (yani if (!list.length) satırından önce) şunu yapıştır:

js
    list.sort(function (x, y) {
      return (favs.indexOf(y.n) > -1) - (favs.indexOf(x.n) > -1);
    });

Bu, favori yapılanları listenin başına alır. Sıralama sırası korunur, sadece favoriler öne geçer.

Adım 5: Görünüm

style.css'in en altına ekle:

css
.fav-btn {
  margin-left: 8px;
}
Adım 6: Kaydet ve test
Ctrl + S (script.js ve style.css ikisi de).
Tarayıcıda Ctrl + F5.
"Oyun önerileri"nde bir kartta ☆ Favoriye ekle'ye bas. Buton ★ Favori olmalı ve kart listenin başına çıkmalı.
Sayfayı yenile (F5). Favori hâlâ duruyorsa kalıcı olmuş demektir.
Tekrar basınca favoriden çıkmalı.

Çalışıyorsa ekran görüntüsü at, sonra commit ve push yapıp PR açacağız. Hata olursa F12 → Console yazısının fotoğrafını at.

Çalışıyor şuan

Harika! Şimdi commit, push ve Pull Request.

1. Terminalde (VS Code)

Önce kontrol et:

git status

İlk satırda On branch feature/favori yazmalı. Altında script.js ve style.css kırmızı görünmeli.

Sonra sırayla yaz (her biri ayrı satır, Enter ile):

git add .
git commit -m "Favori ozelligi eklendi"
git push -u origin feature/favori

Sonunda [new branch] feature/favori -> feature/favori yazmalı.

2. GitHub'da Pull Request
Depo sayfasına git, F5 ile yenile.
Compare & pull request'e bas. Şerit yoksa Pull requests → New pull request, compare: kısmından feature/favori'yi seç.
base: main olduğundan emin ol.
Başlık: Favori özelliği eklendi
Açıklama: Öneri kartlarına favori yıldızı eklendi. Favoriler localStorage'da saklanır ve listenin başında görünür. Alt satıra: Closes #8
Create pull request, sonra Merge pull request, Confirm merge.

Merge olunca #8 otomatik kapanır.

3. Kalan: README (#9)

Hocanın istediklerinin hepsi bu adımdan sonra tamam olacak. Son olarak README'yi güncelleyip #9'u kapatacağız. Push sonucunun fotoğrafını at, sonra README'ye geçelim.

Geçelim

Önce bir kontrol: favori PR'ını birleştirdin mi? GitHub'da Issues sayfasında #8 "Favori butonu ekle" kapalı görünmeli. Kapanmadıysa önce o PR'ı Merge pull request → Confirm merge ile birleştir, sonra devam et.

1. README için dal aç

VS Code terminaline sırayla yaz (her biri ayrı satır):

git checkout main
git pull origin main
git checkout -b docs/readme

Son komuttan sonra Switched to a new branch 'docs/readme' yazmalı.

2. README.md'yi aç
VS Code'da sol taraftaki dosya listesinde README.md'ye tıkla. Görünmüyorsa Explorer'ı Ctrl + Shift + E ile aç.
İçine tıkla, Ctrl + A bas (hepsini seçer).
Aşağıdaki metni kopyala, Ctrl + V ile yapıştır. Eski içerik silinip yenisi gelir.
Ctrl + S ile kaydet.
markdown
# Ne Yapalım?

Arkadaş ortamında "ne yapalım, ne oynayalım" kararını oylamayla veren basit bir web uygulaması.

## Özellikler

- Katılımcı ve seçenek ekleme / silme
- Hazır oyun ve etkinlik önerileri (kişi sayısına göre süzülür)
- **Arama:** önerilerde yazdıkça anında filtreleme
- **Sıralama:** A→Z, Z→A ve kişi sayısına göre sıralama
- **Favori:** önerilere yıldız koyma, favoriler listenin başında görünür
- Telefonu elden ele vererek gizli oylama
- Eşitlikte rastgele kura ile kazanan seçimi

## Nasıl çalışır?

1. Katılımcıları ve seçenekleri ekle (en az 2 katılımcı, 2 seçenek).
2. "Oylamayı başlat" de, telefonu sırayla herkese ver.
3. Herkes oy verince sonuç ekranı açılır.
4. Eşitlik varsa "Kura çek" ile kazanan belirlenir.

## Veri saklama

Tüm veriler yalnızca bu cihazın tarayıcısında (localStorage) saklanır. Sunucu yoktur, cihazlar arası senkronizasyon yoktur. Oylama tek cihazdan yapılır. Bu bilinçli bir kapsam kararıdır.

## Kullanılan teknolojiler

HTML, CSS, JavaScript (kütüphanesiz)

## Çalıştırma

`index.html` dosyasını tarayıcıda aç.

## Git çalışma düzeni

- `feature/arama`: arama özelliği (Issue #6)
- `feature/filtre-siralama`: sıralama özelliği (Issue #7)
- `feature/favori`: favori etkileşimi (Issue #8)
- `docs/readme`: bu dosya (Issue #9)

Her özellik ayrı dalda geliştirildi, Pull Request ile `main`'e birleştirildi.

## Gelecek çalışmalar

- Kategori filtresi
- Birden fazla cihazdan oylama (Firebase gibi bir çözümle)
3. Commit, push
git add .
git commit -m "README guncellendi"
git push -u origin docs/readme
4. Pull Request
GitHub'da Compare & pull request'e bas.
Başlık: README güncellendi
Açıklama: Proje açıklaması, özellikler ve Git düzeni eklendi. Alt satıra: Closes #9
Create pull request → Merge pull request → Confirm merge.

Bittiğinde Issues, Branches ve Pull requests sayfalarını kontrol edip ekran görüntülerini at. Hocanın maddelerini birlikte tek tek işaretleriz.

Eski içeriğimi silme

Haklısın, eski içeriği silmeden yeni bölümleri ekleyelim. Önceki mesajdaki "Ctrl + A ile hepsini seç ve yapıştır" adımını yapma. Yaptıysan ve henüz kaydetmediysen Ctrl + Z ile geri al. Kaydettiysen ve commit etmediysen terminalde şunu yaz, README eski haline döner:

git restore README.md
Eski içeriği koruyarak ekle
VS Code'da README.md'yi aç.
İçine tıkla, Ctrl + End bas (dosyanın en sonuna gider).
Enter'a iki kez bas (boş satır bırakmak için).
Aşağıdaki kodu yapıştır:
markdown
## Yeni özellikler

- **Arama:** Oyun ve etkinlik önerilerinde yazdıkça anında filtreleme
- **Sıralama:** A→Z, Z→A ve kişi sayısına göre sıralama
- **Favori:** Önerilere yıldız koyma, favoriler listenin başında görünür ve localStorage'da saklanır

## Veri saklama

Tüm veriler yalnızca bu cihazın tarayıcısında (localStorage) saklanır. Sunucu yoktur, cihazlar arası senkronizasyon yoktur. Oylama tek cihazdan yapılır. Bu bilinçli bir kapsam kararıdır.

## Git çalışma düzeni

- `feature/arama`: arama özelliği (Issue #6)
- `feature/filtre-siralama`: sıralama özelliği (Issue #7)
- `feature/favori`: favori etkileşimi (Issue #8)
- `docs/readme`: bu bölüm (Issue #9)

Her özellik ayrı dalda geliştirildi, Pull Request ile `main`'e birleştirildi.

## Gelecek çalışmalar

- Kategori filtresi
- Birden fazla cihazdan oylama (Firebase gibi bir çözümle)
Ctrl + S ile kaydet.

Dosyada zaten "Veri saklama" gibi aynı başlıkta bir bölüm varsa, ikisini yan yana bırakma, yeni olanı silip sadece eksik kısımları tut. Emin değilsen README'nin fotoğrafını at, birlikte bakalım.

Sonra commit ve push:

git add .
git commit -m "README guncellendi"
git push -u origin docs/readme

Ardından GitHub'da Compare & pull request ile PR aç, açıklamaya Closes #9 yaz, Merge pull request → Confirm merge de.

Silmedim zaten

Güzel, eski içerik yerinde. O zaman yeni bölümü dosyanın sonuna ekleyip devam edelim.

1. Dosyanın sonuna ekle
README.md açıkken içine tıkla, Ctrl + End bas.
Enter'a iki kez bas.
Önceki mesajdaki "Yeni özellikler" ile başlayan kodu yapıştır.
Ctrl + S ile kaydet.

Eski README'de "Veri saklama" gibi aynı başlık zaten varsa, yapıştırdığın kopyayı silip sadece eksik bölümleri (Yeni özellikler, Git çalışma düzeni, Gelecek çalışmalar) tut.

2. Commit ve push

Önce dalı kontrol et:

git status

İlk satırda On branch docs/readme yazmalı. main yazıyorsa dur, bana söyle.

Sonra sırayla:

git add .
git commit -m "README guncellendi"
git push -u origin docs/readme
3. Pull Request
GitHub'da depo sayfasını F5 ile yenile, Compare & pull request'e bas.
Başlık: README güncellendi
Açıklama: Yeni özellikler ve Git çalışma düzeni eklendi. Alt satıra: Closes #9
Create pull request → Merge pull request → Confirm merge.


















