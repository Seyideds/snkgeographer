(() => {
  // Unpublished thesis/article map plates removed pre-publication (visual embargo).
  const MAPS_GALLERY = [];

  const PHOTOS_GALLERY = [
    {
      src: "assets/photos/yoruk-develeri-toroslar.jpg",
      meta: { tr: "Nisan 2026 · Toroslar · Göçerlik Sahası", en: "April 2026 · Taurus Mountains · Fieldwork" },
      title: { tr: "Göçerlik ve Deve Kültürü", en: "Nomadic Mobility & Camel Heritage" },
      desc: { tr: "Bahar yayla göçü hazırlığında orman kuşağındaki Yörük develeri.", en: "Yörük migration camels in the pine forest belt ahead of spring highland ascent." },
    },
    {
      src: "assets/photos/yoruk-kil-keci-surusu.jpg",
      meta: { tr: "Nisan 2026 · Kışlak–Yayla Hattı", en: "April 2026 · Winter-to-Highland Corridor" },
      title: { tr: "Kıl Keçisi Hayvancılığı ve Mera Kullanımı", en: "Black Goat Pastoralism & Forest Grazing" },
      desc: { tr: "Kızılçam orman açıklığında küçükbaş sürü yönetimi ve gündelik emek.", en: "Small-ruminant pastoralism and everyday rural labor in Turkish red pine foothills." },
    },
    {
      src: "assets/photos/karacadir-toroslar.jpg",
      meta: { tr: "Nisan 2026 · Konaklama Yurdu", en: "April 2026 · Seasonal Encampment" },
      title: { tr: "Karaçadır: Hareketli Mekânın Mimarisi", en: "Karaçadır: Architecture of Mobile Space" },
      desc: { tr: "Keçi kılından dokunmuş geleneksel karaçadır ve geçiş mevsimi konaklaması.", en: "Traditional woven goat-hair black tent (karaçadır) pitched along the migration route." },
    },
    {
      src: "assets/photos/karacadir-gundelik-yasam.jpg",
      meta: { tr: "Nisan 2026 · Saha Gözlemi", en: "April 2026 · Field Observation" },
      title: { tr: "Karaçadır İçinde Gündelik Yaşam Düzeni", en: "Everyday Domestic Space Inside the Karaçadır" },
      desc: { tr: "İç mekânda yer yaygıları, beslenme ve kadın emeğinin gündelik organizasyonu.", en: "Interior spatial organization, woven ground coverings, and everyday domestic labor." },
    },
    {
      src: "assets/photos/el-dokuma-yoruk-heybesi.jpg",
      meta: { tr: "Nisan 2026 · Maddi Kültür", en: "April 2026 · Material Culture" },
      title: { tr: "El Dokuması Yörük Heybesi ve Motif Belleği", en: "Handwoven Yörük Saddlebag & Motif Memory" },
      desc: { tr: "Kadınların kuşaktan kuşağa aktardığı kök boyalı geometrik dokuma geleneği.", en: "Naturally dyed geometric Yörük textile craft transmitted across generations of women." },
    },
    {
      src: "assets/photos/altintas-kentlesme-sahasi.jpg",
      meta: { tr: "Temmuz 2026 · Aksu / Altıntaş", en: "July 2026 · Aksu / Altıntaş" },
      title: { tr: "Altıntaş Kentleşme Cephesi (Saha Doğrulaması)", en: "Altıntaş Urbanization Frontier (Ground Truth)" },
      desc: { tr: "2016–2025 uydu değişim haritasındaki tarım-sera alanlarının hızlı kentsel dönüşümü.", en: "Field ground-truthing of rapid residential expansion replacing agricultural land mapped in 2016–2025 imagery." },
    },
    {
      src: "assets/photos/antalya-ovasi-seralar.jpg",
      meta: { tr: "Temmuz 2026 · Antalya Ovası", en: "July 2026 · Antalya Coastal Plain" },
      title: { tr: "Sehil Kuşağında Örtü Altı Tarım Peyzajı", en: "Greenhouse Agriculture Across the Sehil Plain" },
      desc: { tr: "Toroslar eteklerinden ovaya yayılan sera tarımı ve yerleşik geçim dönüşümü.", en: "Expansive greenhouse landscapes bridging sedentary Yörük livelihoods and the Taurus backdrop." },
    },
    {
      src: "assets/photos/yoruk-goc-deve-dokumalari.jpg",
      meta: { tr: "Ağustos 2026 · Kültürel Miras", en: "August 2026 · Cultural Heritage" },
      title: { tr: "Göç Yükü: Kilim, Çul ve Dokuma Katmanları", en: "Migration Pack: Layered Kilims & Woven Textiles" },
      desc: { tr: "Yörük şenlikleri ve göç temsillerinde yaşatılan tekstil ve yükleme geleneği.", en: "Traditional woven kilim saddle layers preserved in contemporary Yörük cultural celebrations." },
    },
    {
      src: "assets/photos/yoruk-deve-suslemeleri.jpg",
      meta: { tr: "Ağustos 2026 · Etnografik Detay", en: "August 2026 · Ethnographic Detail" },
      title: { tr: "Geleneksel Deve Süslemeleri ve Sembolizm", en: "Traditional Camel Adornments & Symbolism" },
      desc: { tr: "Ayna, nazar boncuğu ve el yapımı püsküllerle göç estetiğinde kadın emeği.", en: "Mirrors, beads, and hand-braided tassels expressing women's craft in migration aesthetics." },
    },
  ];

  const TRANSLATIONS = {
    tr: {
      skip: "İçeriğe geç",
      "brand.sub": "Seyided Nefise Karaosmanoğlu · Coğrafya Doktora Öğrencisi",
      "nav.home": "Ana Sayfa",
      "nav.maps": "Harita & CBS Atlası",
      "nav.portfolio": "Geospatial Portfolyo",
      "nav.fieldwork": "Saha Fotoğrafları",
      "nav.research": "Araştırmalar",
      "nav.cv": "Özgeçmiş (CV)",
      "nav.contact": "İletişim",

      "home.kicker": "SNK GEO RESEARCH · KÜLTÜR, MEKÂN VE CBS",
      "home.title": "Seyided Nefise Karaosmanoğlu",
      "home.lead":
        "<strong>Akdeniz Üniversitesi Coğrafya Anabilim Dalı Doktora Öğrencisi</strong>, coğrafyacı ve mekânsal veri araştırmacısıyım. Çalışmalarımı <strong>kültür ve feminist coğrafya</strong>, <strong>göç araştırmaları</strong>, <strong>arazi kullanım dönüşümü (CBS / Uzaktan Algılama)</strong> ve <strong>sağlık coğrafyası</strong> kesişiminde yürütüyorum.",
      "home.bio2":
        "Doktora tezimde <em>“Antalya’da Yörük Kadınların Kültür Coğrafyası”</em> başlığıyla Toroslar’dan sehil kuşağına uzanan göçerlik, yaylacılık, örtü altı tarım ve kentleşme dönüşümlerini <strong>Doreen Massey’in Güç Geometrisi</strong>, <strong>Hägerstrand’ın Zaman Coğrafyası</strong>, <strong>Go-Along saha görüşmeleri</strong> ve <strong>ArcGIS Pro</strong> haritalamasıyla inceliyorum.",
      "home.ctaMaps": "Haritalama Çalışmaları (8)",
      "home.ctaPortfolio": "Geospatial Portfolyo (6)",
      "home.ctaPhotos": "Saha Fotoğrafları (9)",
      "home.ctaCv": "Akademik CV →",
      "scope.kicker": "KARTOGRAFYA & ARAŞTIRMA ODAĞI",
      "scope.title": "Ne Üzerine Çalışıyorum?",
      "scope.l1": "ÇALIŞMA SAHASI",
      "scope.v1": "Antalya (19 ilçe), Sehil Kuşağı (0–700 m) ve Batı/Orta Toroslar yaylaları",
      "scope.l2": "CBS & UZAKTAN ALGILAMA",
      "scope.v2": "ArcGIS Pro 3.5, QGIS, Google Earth Engine, WorldView-2/3, Landsat-5, 30m DEM",
      "scope.l3": "TEMATİK ANALİZLER",
      "scope.v3": "Yörük göç güzergâhları, kentleşme & sera dönüşümü, kıyı turizmi, topografya ve jeoloji",
      "scope.note": "Not: Makale ve doktora harita görselleri yayın süreci tamamlanana kadar erişime kapalıdır; aşağıda yöntem ve kapsam özetleri sunulmaktadır.",

      "home.whatTitle": "Neler Yapıyorum?",
      "home.w1":
        "<strong>Kültür &amp; Feminist Coğrafya Saha Araştırması:</strong> Yörük kadınların gündelik yaşamı, yayla–sehil hareketliliği, dokuma ve mekânsal bellek üzerine Go-Along ve derinlemesine mülakatlar.",
      "home.w2":
        "<strong>CBS &amp; Uzaktan Algılama Haritalaması:</strong> ArcGIS Pro 3.5 ile yüksek çözünürlüklü uydu görüntülerinden (WorldView-2/3, Landsat-5) çok zamanlı kentleşme, turizm ve sera dönüşüm haritaları.",
      "home.w3":
        "<strong>Göç &amp; Sağlık Coğrafyası Analizi:</strong> SPSS ve SmartPLS ile anket/ölçek çözümlemeleri, TÜİK il bazlı demografi ve ölüm nedenleri mekânsal analizleri.",
      "home.w4":
        "<strong>Çevre &amp; Yerel Sürdürülebilirlik:</strong> TEMA Vakfı gönüllülüğü ve Antalya Büyükşehir Belediyesi Gençlik Meclisi iklim/sıfır atık politika önerileri.",
      "home.routeTitle": "Akademik & Saha Rotası",
      "atlas.hint": "Şehirlere tıklayın",

      "maps.kicker": "KARTOGRAFYA & CBS ÇALIŞMALARI",
      "maps.title": "Haritalama & Mekânsal Analiz Özeti (ArcGIS Pro 3.5)",
      "maps.intro":
        "Doktora tezim ve yayın sürecindeki makalelerim kapsamında ArcGIS Pro 3.5, yüksek çözünürlüklü uydu görüntüleri ve ulusal/uluslararası mekânsal veri tabanlarıyla yürüttüğüm haritalama çalışmalarının yöntem ve kapsam özetleri.",
      "maps.embargoNote":
        "<strong>Yayın Öncesi Görsel Ambargosu:</strong> İlgili makale ve doktora tezi henüz yayınlanmadığı için harita görselleri siteden kaldırılmıştır; aşağıda her çalışmada kullanılan veri kaynakları, koordinat sistemi ve mekânsal analiz kapsamı paylaşılmaktadır.",
      "maps.embargoTag": "Yayın sürecinde · Görsel gizli",
      "maps.fAll": "Tümü (8)",
      "maps.fChange": "Arazi Değişimi (2)",
      "maps.fCultural": "Yörük & Sehil (3)",
      "maps.fPhysical": "Fiziki & Jeoloji (3)",

      "m0.tag": "Kültür & Göç Coğrafyası",
      "m0.title": "Göçebe Yolları ve Yaylaları Haritası (Antalya & Batı Toroslar)",
      "m0.desc":
        "Antalya sehil kuşağından (0–700 m) Feslikan, Üçoluk, Girdev, Gömbe, Anamas/Dedegöl, Söbüçimen, Eğrigöl ve Taşeli yaylalarına uzanan tarihsel Yörük göç güzergâhlarının MEB, Antalya DEM, DSİ ve Living Atlas verileriyle sayısallaştırılmış sentezi.",
      "m0.meta": "Kaynak: MEB · Antalya DEM · DSİ · Living Atlas",

      "m1.tag": "Uzaktan Algılama · Değişim Analizi",
      "m1.title": "Aksu – Altıntaş Kentleşme Sınırı (2016–2025) ve Plastik Sera Dağılışı",
      "m1.desc":
        "Antalya Havalimanı doğusundaki Altıntaş (~860 ha yoğun kentleşme) ve Doğu Gelişim Zonu (~427 ha) üzerinde 2016 ve 2025 Maxar WorldView-2 görüntüleri ile Global-PCG-10 (2020, 10 m) sera katmanını karşılaştıran 9 yıllık mekânsal dönüşüm haritası.",
      "m1.meta": "Maxar WorldView-2 (Esri Wayback) · Global-PCG-10",

      "m2.tag": "37 Yıllık Kıyı Dönüşümü",
      "m2.title": "Serik – Belek Kıyı Turizmi, Golf Sahaları ve Yerleşme Değişimi (1985–2022)",
      "m2.desc":
        "1985 USGS Landsat-5 TM (30 m) turizm öncesi doğal kıyı kumulları ve orman kuşağını, 2022 WorldView-3 (0,31 m) kıyı turizm/otel kuşağı (~424 ha), golf sahaları (~733 ha) ve Belek–Kadriye yerleşmesi (~368 ha) ile karşılaştıran kıyı dönüşüm analizi.",
      "m2.meta": "USGS Landsat-5 L2 (1985) · WorldView-3 (2022)",

      "m3.tag": "Kışlak – Yayla Kuşaklaması",
      "m3.title": "Antalya Sehil Kuşağı Kademeli Haritası (0–700 m)",
      "m3.desc":
        "Antalya il yüzölçümünün %38,4'ünü (~7.971 km²) oluşturan 0–700 m sehil (kışlak) kuşağını 100–200 m yükselti basamaklarıyla yüksek yayla kuşağından (>700 m) ayıran dikey ekolojik kuşaklama haritası.",
      "m3.meta": "HGM DEM · DSİ · İdari Sınırlar",

      "m4.tag": "Doktora Çalışma Sahası",
      "m4.title": "Antalya İli Çalışma Alanı Fiziki Lokasyon Haritası",
      "m4.desc":
        "Antalya'nın 19 ilçesini, Akdeniz kıyı şeridini, Toros dağ sistemlerini ve Türkiye içindeki konumunu bir arada gösteren doktora 1. Tez İzleme Komitesi (TİK) referans lokasyon haritası.",
      "m4.meta": "ArcGIS Pro 3.5 · Akdeniz Üniversitesi 1. TİK",

      "m5.tag": "Jeomorfoloji & Yükselti",
      "m5.title": "Antalya Topografya ve Yükselti Basamakları Haritası",
      "m5.desc":
        "Kıyı ovalarından Beydağları, Akdağ ve Geyik Dağları'na uzanan (%77,8 dağlık) sert rölyefi, akarsu havzalarını ve dikey hareketlilik koridorlarını ortaya koyan hipsometrik topografya haritası.",
      "m5.meta": "OpenTopography / HGM DEM · ArcGIS Pro",

      "m6.tag": "Topografik Kesit",
      "m6.title": "Antalya Merkez – Korkuteli Yükselti Profili",
      "m6.desc":
        "Kıyı traverten düzlüğünden (sehil) Batı Toros geçitleri üzerinden Korkuteli yayla platosuna çıkışta kısa mesafedeki keskin yükselti artışını görselleştiren topografik profil kesiti.",
      "m6.meta": "DEM Profil Analizi · ArcGIS Pro",

      "m7.tag": "Jeoloji & Tektonik",
      "m7.title": "Antalya Jeoloji ve Diri Faylar Haritası",
      "m7.desc":
        "Kuvaterner alüvyon/traverten düzlükleri, Kretase karstik kireçtaşları, ofiyolitik seriler, Alanya Masifi Paleozoyik birimleri ve MTA diri fay hatlarını bütünleştiren il ölçekli jeoloji haritası.",
      "m7.meta": "USGS / Living Atlas · MTA Diri Fay Haritası · DEM",

      "field.kicker": "SAHA GÜNLÜĞÜ & ETNOGRAFİK BELGELEME",
      "field.title": "Saha Fotoğrafları (Antalya & Toroslar)",
      "field.intro":
        "Antalya kıyı kuşağından Toroslar yayla yollarına uzanan doktora saha çalışmalarım sırasında kaydettiğim göçer yaşam, karaçadır, el dokuması Yörük kültürel mirası ve kentleşme–sera dönüşümü görsel arşivi.",
      "field.fAll": "Tümü (9)",
      "field.fNomad": "Göçerlik & Karaçadır (4)",
      "field.fHeritage": "Dokuma & Miras (3)",
      "field.fLandscape": "Kentleşme & Tarım (2)",

      "p0.meta": "Nisan 2026 · Toroslar",
      "p0.title": "Göçerlik ve Deve Kültürü",
      "p0.desc": "Bahar yayla göçü hazırlığında orman kuşağındaki Yörük develeri.",
      "p1.meta": "Nisan 2026 · Kışlak–Yayla Hattı",
      "p1.title": "Kıl Keçisi Hayvancılığı ve Mera Kullanımı",
      "p1.desc": "Kızılçam orman açıklığında küçükbaş sürü yönetimi ve gündelik emek.",
      "p2.meta": "Nisan 2026 · Konaklama Yurdu",
      "p2.title": "Karaçadır: Hareketli Mekânın Mimarisi",
      "p2.desc": "Keçi kılından dokunmuş geleneksel karaçadır ve geçiş mevsimi konaklaması.",
      "p3.meta": "Nisan 2026 · Saha Gözlemi",
      "p3.title": "Karaçadır İçinde Gündelik Yaşam Düzeni",
      "p3.desc": "İç mekânda yer yaygıları, beslenme ve kadın emeğinin gündelik organizasyonu.",
      "p4.meta": "Nisan 2026 · Maddi Kültür",
      "p4.title": "El Dokuması Yörük Heybesi ve Motif Belleği",
      "p4.desc": "Kadınların kuşaktan kuşağa aktardığı kök boyalı geometrik dokuma geleneği.",
      "p5.meta": "Temmuz 2026 · Aksu / Altıntaş",
      "p5.title": "Altıntaş Kentleşme Cephesi (Saha Doğrulaması)",
      "p5.desc": "2016–2025 uydu değişim haritasındaki tarım-sera alanlarının hızlı kentsel dönüşümü.",
      "p6.meta": "Temmuz 2026 · Antalya Ovası",
      "p6.title": "Sehil Kuşağında Örtü Altı Tarım Peyzajı",
      "p6.desc": "Toroslar eteklerinden ovaya yayılan sera tarımı ve yerleşik geçim dönüşümü.",
      "p7.meta": "Ağustos 2026 · Kültürel Miras",
      "p7.title": "Göç Yükü: Kilim, Çul ve Dokuma Katmanları",
      "p7.desc": "Yörük şenlikleri ve göç temsillerinde yaşatılan tekstil ve yükleme geleneği.",
      "p8.meta": "Ağustos 2026 · Etnografik Detay",
      "p8.title": "Geleneksel Deve Süslemeleri ve Sembolizm",
      "p8.desc": "Ayna, nazar boncuğu ve el yapımı püsküllerle göç estetiğinde kadın emeği.",

      "res.kicker": "AKADEMİK ARAŞTIRMALAR & YAYINLAR",
      "res.title": "Tezler, Bildiriler & Sürdürülebilirlik",
      "filter.all": "Tümü",
      "filter.thesis": "Tezler & Araştırma",
      "filter.conference": "Kongre Bildirileri",
      "filter.policy": "Sürdürülebilirlik",

      "phd.badge": "Doktora Tezi (Devam Ediyor · 1. TİK)",
      "phd.meta": "2024–2026 · Akdeniz Üniversitesi · Danışman: Prof. Dr. İhsan Bulut",
      "phd.title": "Antalya’da Yörük Kadınların Kültür Coğrafyası",
      "phd.summary":
        "Yörük kadınları kültürün pasif taşıyıcıları değil, gündelik pratikleri ve emekleriyle mekânı aktif biçimde üreten özneler olarak ele alan feminist kültür coğrafyası doktora tezi. Göçerlik, yaylacılık, örtü altı tarım ve turizm kaynaklı dönüşümler; Massey’in Güç Geometrisi, Hägerstrand’ın Zaman Coğrafyası, Go-Along yürüyüş mülakatları ve ArcGIS Pro haritalamasıyla çözümlenmektedir.",
      "phd.t1": "Feminist Kültür Coğrafyası",
      "phd.t2": "Massey · Hägerstrand",
      "phd.t3": "Go-Along & Odak Grup",

      "w1.type": "Yüksek Lisans Tezi",
      "w1.meta": "2022 · Akdeniz Üniversitesi",
      "w1.title": "Suriyeli Sığınmacı Kadınların Ekonomik ve Sosyokültürel Durumuna Coğrafi Bir Bakış: Kahramanmaraş Örneği",
      "w1.summary":
        "Göç ve kadınlar coğrafyası kesişiminde 56 anket ve 13 derinlemesine mülakatla (SPSS 26, Ki-kare & feminist analiz) sığınmacı kadınların mekânsal uyumunu inceleyen saha araştırması.",
      "works.readMore": "Özet ve yöntem detayını aç",
      "w1.detail":
        "Dört bölümden oluşan tezde demografik özellikler (37 soru), beklenti durumları (19 soru) ve yaşam koşulları (18 soru) SPSS 26 ve Ki-kare testleriyle çözümlenmiş; 13 kadın katılımcıyla yapılan 36 soruluk derinlemesine mülakatlar sonucunda sosyoekonomik ve mekânsal uyum önerileri geliştirilmiştir.",

      "w3.type": "Araştırma Çalışması",
      "w3.meta": "2023–2024 · Sağlık Coğrafyası",
      "w3.title": "Türkiye'de 2009–2022 Yılları Arası Ölüm Nedenlerinin Coğrafi Şartlarla Karşılaştırılması ve Analizi",
      "w3.summary":
        "TÜİK il bazlı ölüm istatistiklerinin iklim, yer şekilleri, su kaynakları, kentleşme ve çevresel faktörlerle mekânsal ilişkisini inceleyen demografi ve sağlık coğrafyası araştırması.",

      "w4.type": "Uluslararası Sempozyum Bildirisi",
      "w4.meta": "12–14 Ekim 2022 · TÜCAUM",
      "w4.title": "Sosyal Ağlar Kuramı Açısından Kahramanmaraş'ta Yaşayan Suriyeli Sığınmacı Kadınların Durumlarının İncelenmesi",
      "w4.summary":
        "TÜCAUM 2022 Uluslararası Coğrafya Sempozyumu'nda sunulan bildiri; göç sonrası dayanışma ve yerleşme kararlarında sosyal ağların mekânsal rolünü değerlendirir.",

      "w5.type": "Uluslararası Kongre Bildirisi",
      "w5.meta": "20–22 Mayıs 2022 · 2. Göç Araştırmaları Kongresi",
      "w5.title": "Suriyeli Sığınmacı Kadınların Kahramanmaraş'a Uyum Durumları",
      "w5.summary":
        "2. Uluslararası Göç Araştırmaları Kongresi'nde sunulan bildiri; dil, sosyal etkileşim ve kentsel yaşam koşulları ekseninde uyum süreçlerini ele alır.",

      "w6.type": "Bilimsel Etkinlik",
      "w6.title": "UCEK 2023 Antalya Akademik Katılımı",
      "w6.summary":
        "Coğrafya, çevre ve mekânsal planlama alanındaki güncel akademik tartışmaların yürütüldüğü ulusal kongre katılımı.",

      "w7.type": "Sürdürülebilirlik & Politika Önerisi",
      "w7.meta": "2022–2023 · Antalya Büyükşehir Gençlik Meclisi",
      "w7.title": "Sıfır Atık Sosyal Tesisler, Sıfır Karbon Kâğıt Azaltımı ve İklim Ödül Programı",
      "w7.summary":
        "Hayvan, Çevre, Enerji ve İklim Değişikliği Çalışma Grubu kapsamında belediye sosyal tesislerinde termos teşviki, kurum içi geri dönüştürülmüş kâğıt kullanımı ve lise/üniversite gençleri için sürdürülebilir enerji & iklim proje yarışması tasarımı.",

      "cv.kicker": "CURRICULUM VITAE",
      "cv.title": "Akademik Özgeçmiş",
      "journey.eduTitle": "Eğitim",
      "journey.expTitle": "Mesleki Deneyim & Gönüllülük",
      "journey.certTitle": "Eğitimler & Sertifikalar",
      present: "Güncel",
      "cv.gisTitle": "Teknik & Mekânsal Yetkinlikler",
      "cv.gisL1": "CBS & Kartografya:",
      "cv.gisL2": "Uzaktan Algılama:",
      "cv.gisL3": "İstatistik & Veri:",
      "cv.gisL4": "Nitel Saha Yöntemleri:",
      "cv.gis1": "ArcGIS Pro 3.5, tematik/fiziki haritalama, sayısallaştırma, DEM & yükselti profili",
      "cv.gis2": "Maxar WorldView-2/3 (Esri Wayback), USGS Landsat-5, Global-PCG-10 sera katmanları",
      "cv.gis3": "SPSS 26 (Ki-kare, Cronbach alfa, frekans), SmartPLS (SEM), Microsoft Office",
      "cv.gis4": "Go-Along yürüyüş mülakatları, yarı yapılandırılmış mülakat, odak grup, feminist metodoloji",
      "cv.vol": "Gönüllülük",
      "about.langLabel": "Yabancı Dil:",
      "about.langVal": "İngilizce",

      "edu.phdTitle": "Coğrafya Anabilim Dalı — Doktora",
      "edu.phdOrg": "Akdeniz Üniversitesi, Sosyal Bilimler Enstitüsü · Antalya",
      "edu.maTitle": "Coğrafya Anabilim Dalı — Tezli Yüksek Lisans",
      "edu.maOrg": "Akdeniz Üniversitesi, Sosyal Bilimler Enstitüsü · Antalya",
      "edu.paTitle": "Siyaset Bilimi ve Kamu Yönetimi — Lisans",
      "edu.paOrg": "Akdeniz Üniversitesi, İİBF · Antalya",
      "edu.baTitle": "Coğrafya Öğretmenliği — Lisans",
      "edu.baOrg": "Atatürk Üniversitesi, Kazım Karabekir Eğitim Fakültesi · Erzurum",

      "exp.t1Title": "Coğrafya Öğretmeni",
      "exp.t2Title": "Müşteri İlişkileri & Saha Deneyimi",
      "civic.c1Title": "TEMA Vakfı Gönüllüsü",
      "civic.c2Title": "Antalya Büyükşehir Belediyesi Gençlik Meclisi",

      "cert.1": "TESEV Webinar — Toplumsal Cinsiyet Eşitliği Politikaları Nasıl Güçlendirilebilir?",
      "cert.3": "Türk Coğrafya Kurumu — Türk Dünyası Akademisi",
      "cert.4": "Gönüllü Aktivite Liderliği Eğitimi — Oryantiring",
      "cert.5": "Perakende Satış Sertifika Programı",

      "contact.kicker": "İLETİŞİM & AKADEMİK İŞ BİRLİĞİ",
      "contact.title": "Birlikte Araştıralım",
      "contact.desc":
        "Yörük ve kadınlar coğrafyası, CBS/uzaktan algılama haritalama projeleri, saha iş birlikleri, konferans davetleri veya sürdürülebilirlik çalışmaları için e-posta üzerinden ulaşabilirsiniz.",
      "contact.emailLabel": "E-POSTA",
      "contact.locLabel": "KONUM",
      "contact.affLabel": "KURUM",
      "contact.affVal": "Akdeniz Üniversitesi · Coğrafya ABD",
      "contact.copy": "E-postayı Kopyala",
      "contact.github": "GitHub Portfolyosu ↗",
      "contact.print": "Özgeçmiş Olarak Yazdır",
      "contact.copied": "E-posta adresi kopyalandı.",

      "port.kicker": "GEOSPATIAL ANALYST · 12 AYLIK PROGRAM (2026–2027)",
      "port.title": "Geospatial Portfolyo & Teknik Projeler",
      "port.intro":
        "Antalya ve Toroslar ekseninde CBS, Uzaktan Algılama (Google Earth Engine), Python, PostGIS ve Mekânsal Veri Bilimi yöntemlerini birleştiren açık kaynak proje portfolyom. Her projenin veri metodolojisi, kodları ve İngilizce dokümantasyonu GitHub deposunda yayınlanmaktadır.",
      "port.fAll": "Tümü (6)",
      "port.fGis": "CBS & Ağ (3)",
      "port.fRs": "Uzaktan Algılama (1)",
      "port.fDs": "Veri Bilimi & ML (2)",
      "port.repoStack": "ArcGIS Pro · QGIS · Google Earth Engine · Python · PostGIS · Scikit-learn",
      "port.repoLabel": "github.com/Seyideds/geospatial-portfolio",
      "port.repoBtn": "GitHub Deposunu Aç ↗",
      "port.viewRepo": "GitHub'da İncele ↗",

      "gp0.status": "Tamamlandı ✓ · Aralık 2026",
      "gp0.meta": "Proje 00 · Temel CBS, 30m DEM & ArcPy",
      "gp0.title": "Antalya İlçelerinin Nüfus ve Yerleşim Dağılımı (ArcGIS Pro & ArcPy)",
      "gp0.desc":
        "19 güncel ilçe (geoBoundaries), TÜİK 2024–2025 ADNKS (2.777.677 kişi), 1.002 yerleşim ve dikişsiz 30m Copernicus DEM (ort. 966 m) ile nüfus yoğunluğu (Muratpaşa 5.627 vs. İbradı 4,2 kişi/km²), 5/15 km kıyı tamponu (%55,4 kıyı yoğunlaşması) ve eğim-yerleşim sentezi (3 yayın görseli + ArcPy kodları).",

      "gp1.status": "Planlandı · Oca & Tem 2027",
      "gp1.meta": "Proje 01 · Akademik Amiral Proje",
      "gp1.title": "Yörük Göç Yolları CBS & Topoğrafya Analizi",
      "gp1.desc":
        "Antalya ve Batı/Orta Toroslar'daki geleneksel yaylak–kışlak hareketlerinin yükselti, eğim, su kaynakları ve Tobler En Düşük Maliyetli Yol (Least-Cost Path) koridorlarıyla ilişkisi + interaktif göç haritası.",

      "gp2.status": "Planlandı · Mar–May 2027",
      "gp2.meta": "Proje 02 · Uzaktan Algılama",
      "gp2.title": "Antalya Arazi Örtüsü Değişimi (2017–2026)",
      "gp2.desc":
        "Google Earth Engine üzerinde Sentinel-2 ve Landsat görüntüleriyle NDVI/NDWI/NDBI analizi, Random Forest sınıflandırması, doğruluk değerlendirmesi (Confusion Matrix) ve 10 yıllık arazi geçiş matrisi.",

      "gp3.status": "Planlandı · Şub 2027",
      "gp3.meta": "Proje 03 · Ağ & Mekânsal Analiz",
      "gp3.title": "Kırsal Yerleşimlerin Hizmetlere Erişilebilirliği",
      "gp3.desc":
        "Antalya kırsal mahallelerinin sağlık ve eğitim hizmetlerine gerçek yol ağı üzerinden erişim süreleri (10–45 dk izokronlar, OD Cost Matrix), WorldPop nüfus entegrasyonu ve mekânsal eşitsizlik sıcak noktaları.",

      "gp4.status": "Planlandı · Haz–Ağu 2027",
      "gp4.meta": "Proje 04 · Mekânsal Veri Bilimi",
      "gp4.title": "Antalya'da Turizm Yoğunluğu ve Çevresel Baskı",
      "gp4.desc":
        "1 km altıgen ızgara üzerinde turizm tesis yoğunluğu ile kıyı arazi değişimi ilişkisinin Global Moran's I, LISA kümelenme ve Mekânsal Regresyon (GWR / PySAL) ile istatistiksel modellenmesi.",

      "gp5.status": "Planlandı · Eyl–Kas 2027",
      "gp5.meta": "Proje 05 · PostGIS & Geospatial ML",
      "gp5.title": "Uydu Verileriyle Arazi Değişim Riski Tahmini (2026–2031)",
      "gp5.desc":
        "PostgreSQL/PostGIS mekânsal veri tabanı, Mekânsal Çapraz Doğrulama (Spatial Block CV), Random Forest / Gradient Boosting ve SHAP açıklanabilirliğiyle gelecek arazi dönüşüm risk haritası.",

      "footer.note": "Kartografya & Kültür Coğrafyası Arşivi",
      "lb.zoom": "Yakınlaştır (2×)",
      "lb.unzoom": "Normal Boyut (1×)",
    },

    en: {
      skip: "Skip to content",
      "brand.sub": "Seyided Nefise Karaosmanoğlu · Geography PhD Candidate",
      "nav.home": "Home",
      "nav.maps": "Cartography & GIS",
      "nav.portfolio": "Geospatial Portfolio",
      "nav.fieldwork": "Field Photos",
      "nav.research": "Research",
      "nav.cv": "CV",
      "nav.contact": "Contact",

      "home.kicker": "SNK GEO RESEARCH · CULTURE, SPACE & GIS",
      "home.title": "Seyided Nefise Karaosmanoğlu",
      "home.lead":
        "I am a <strong>PhD Candidate in Geography at Akdeniz University</strong>, geographer, and spatial researcher working at the intersection of <strong>cultural &amp; feminist geography</strong>, <strong>migration studies</strong>, <strong>land-use change (GIS / Remote Sensing)</strong>, and <strong>health geography</strong>.",
      "home.bio2":
        "My doctoral dissertation, <em>“Cultural Geography of Yörük Women in Antalya”</em>, investigates nomadic-to-sedentary transitions, highland transhumance, greenhouse agriculture, and urbanization across the Taurus–coastal corridor using <strong>Doreen Massey's Power Geometry</strong>, <strong>Hägerstrand's Time Geography</strong>, <strong>Go-Along interviews</strong>, and <strong>ArcGIS Pro</strong> cartography.",
      "home.ctaMaps": "Cartography Scope (8)",
      "home.ctaPortfolio": "Geospatial Portfolio (6)",
      "home.ctaPhotos": "Field Photography (9)",
      "home.ctaCv": "Academic CV →",
      "scope.kicker": "CARTOGRAPHY & RESEARCH FOCUS",
      "scope.title": "What I Work On",
      "scope.l1": "STUDY AREA",
      "scope.v1": "Antalya (19 districts), coastal sehil belt (0–700 m), and Western/Central Taurus highlands",
      "scope.l2": "GIS & REMOTE SENSING",
      "scope.v2": "ArcGIS Pro 3.5, QGIS, Google Earth Engine, WorldView-2/3, Landsat-5, 30m DEM",
      "scope.l3": "THEMATIC ANALYSES",
      "scope.v3": "Yörük migration routes, urbanization & greenhouse change, coastal tourism, topography & geology",
      "scope.note": "Note: Dissertation and manuscript map plates are withheld prior to publication; methodological summaries are presented below.",

      "home.whatTitle": "What I Do",
      "home.w1":
        "<strong>Cultural &amp; Feminist Fieldwork:</strong> Go-Along walking interviews and ethnographic research on Yörük women's everyday labor, seasonal mobility, weaving traditions, and spatial memory.",
      "home.w2":
        "<strong>GIS &amp; Remote Sensing Cartography:</strong> Multi-temporal urbanization, coastal tourism, and greenhouse transformation mapping in ArcGIS Pro 3.5 using WorldView-2/3 and Landsat-5 imagery.",
      "home.w3":
        "<strong>Migration &amp; Health Geography Analysis:</strong> Quantitative survey/scale analysis (SPSS, SmartPLS) and provincial spatial analysis of TurkStat demographic &amp; mortality statistics.",
      "home.w4":
        "<strong>Sustainability &amp; Civic Engagement:</strong> TEMA Foundation environmental volunteering and Antalya Metropolitan Municipality Youth Council climate &amp; zero-waste policy initiatives.",
      "home.routeTitle": "Academic & Field Route",
      "atlas.hint": "Click a city",

      "maps.kicker": "CARTOGRAPHY & GIS WORKS",
      "maps.title": "Mapping & Spatial Analysis Scope (ArcGIS Pro 3.5)",
      "maps.intro":
        "Methodological summaries of original cartographic and spatial analysis works produced in ArcGIS Pro 3.5 for my doctoral research and forthcoming manuscripts using high-resolution satellite imagery, DEMs, and national geospatial databases.",
      "maps.embargoNote":
        "<strong>Pre-Publication Visual Embargo:</strong> High-resolution map plates are withheld from public display until the associated journal manuscripts and dissertation are published; each card summarizes the data sources, projection, and analytical scope.",
      "maps.embargoTag": "Under review · Plate withheld",
      "maps.fAll": "All (8)",
      "maps.fChange": "Land-Use Change (2)",
      "maps.fCultural": "Yörük & Sehil (3)",
      "maps.fPhysical": "Physical & Geology (3)",

      "m0.tag": "Cultural & Migration Geography",
      "m0.title": "Nomadic Migration Routes and Highland Pastures Map (Antalya & Western Taurus)",
      "m0.desc":
        "Digitized synthesis of historical Yörük seasonal routes stretching from Antalya's 0–700 m coastal sehil belt to Feslikan, Üçoluk, Girdev, Gömbe, Anamas/Dedegöl, Söbüçimen, Eğrigöl, and Taşeli summer pastures.",
      "m0.meta": "Sources: MEB · Antalya DEM · DSİ · Living Atlas",

      "m1.tag": "Remote Sensing · Change Detection",
      "m1.title": "Aksu – Altıntaş Urbanization Boundary (2016–2025) & Plastic Greenhouse Distribution",
      "m1.desc":
        "Nine-year urban expansion analysis east of Antalya Airport comparing 2016 & 2025 Maxar WorldView-2 (0.5 m) imagery with Global-PCG-10 greenhouse layers across Altıntaş (~860 ha) and the Eastern Development Zone (~427 ha).",
      "m1.meta": "Maxar WorldView-2 (Esri Wayback) · Global-PCG-10",

      "m2.tag": "37-Year Coastal Transformation",
      "m2.title": "Serik – Belek Coastal Tourism, Golf Courses & Settlement Change (1985–2022)",
      "m2.desc":
        "Multi-decadal comparison contrasting 1985 USGS Landsat-5 TM pre-tourism coastal dunes and pine belts against 2022 WorldView-3 (0.31 m) hotel zones (~424 ha), golf courses (~733 ha), and Belek–Kadriye settlements (~368 ha).",
      "m2.meta": "USGS Landsat-5 L2 (1985) · WorldView-3 (2022)",

      "m3.tag": "Winter–Highland Zonation",
      "m3.title": "Antalya Graduated Sehil Belt Map (0–700 m)",
      "m3.desc":
        "Vertical ecological zonation delineating Antalya's 0–700 m winter coastal belt (~7,971 km², 38.4% of the province) from highland yayla zones (>700 m) in graduated elevation bands.",
      "m3.meta": "HGM DEM · DSİ · Administrative Boundaries",

      "m4.tag": "PhD Study Area",
      "m4.title": "Antalya Province Physical Study Area Location Map",
      "m4.desc":
        "Reference physical location map prepared for the 1st Doctoral Thesis Monitoring Committee (TİK), mapping Antalya's 19 districts, Mediterranean coastline, and Taurus ranges.",
      "m4.meta": "ArcGIS Pro 3.5 · Akdeniz University 1st TİK",

      "m5.tag": "Geomorphology & Relief",
      "m5.title": "Antalya Topography and Elevation Zones Map",
      "m5.desc":
        "Hypsometric relief plate detailing Antalya's rugged mountainous topography (77.8% mountains) across Beydağları, Akdağ, and Geyik Dağları alongside river corridors.",
      "m5.meta": "OpenTopography / HGM DEM · ArcGIS Pro",

      "m6.tag": "Topographic Cross-Section",
      "m6.title": "Antalya Center – Korkuteli Elevation Profile",
      "m6.desc":
        "Topographic cross-section illustrating the rapid vertical ascent from Antalya's coastal travertine terrace across Western Taurus passes to the Korkuteli highland plateau.",
      "m6.meta": "DEM Profile Analysis · ArcGIS Pro",

      "m7.tag": "Geology & Tectonics",
      "m7.title": "Antalya Geology and Active Faults Map",
      "m7.desc":
        "Provincial geological plate combining Quaternary travertine/alluvial plains, Cretaceous karstic carbonates, ophiolites, Alanya Massif units, and MTA active fault lines.",
      "m7.meta": "USGS / Living Atlas · MTA Active Faults · DEM",

      "field.kicker": "FIELD JOURNAL & ETHNOGRAPHIC DOCUMENTATION",
      "field.title": "Fieldwork Photography (Antalya & Taurus Mountains)",
      "field.intro":
        "Visual fieldwork archive captured from Antalya's coastal plains to Taurus highland corridors documenting Yörük pastoralism, black goat-hair tents (karaçadır), handwoven heritage, and urban–greenhouse transformation.",
      "field.fAll": "All (9)",
      "field.fNomad": "Nomadism & Karaçadır (4)",
      "field.fHeritage": "Textiles & Heritage (3)",
      "field.fLandscape": "Urban & Agriculture (2)",

      "p0.meta": "April 2026 · Taurus Mountains",
      "p0.title": "Nomadic Mobility & Camel Heritage",
      "p0.desc": "Yörük migration camels in the pine forest belt ahead of spring highland ascent.",
      "p1.meta": "April 2026 · Winter–Highland Corridor",
      "p1.title": "Black Goat Pastoralism & Forest Grazing",
      "p1.desc": "Small-ruminant pastoralism and everyday rural labor in Turkish red pine foothills.",
      "p2.meta": "April 2026 · Seasonal Encampment",
      "p2.title": "Karaçadır: Architecture of Mobile Space",
      "p2.desc": "Traditional woven goat-hair black tent pitched along the seasonal route.",
      "p3.meta": "April 2026 · Field Observation",
      "p3.title": "Everyday Domestic Space Inside the Karaçadır",
      "p3.desc": "Interior spatial organization, woven coverings, and women's daily domestic labor.",
      "p4.meta": "April 2026 · Material Culture",
      "p4.title": "Handwoven Yörük Saddlebag & Motif Memory",
      "p4.desc": "Naturally dyed geometric textile craft transmitted across generations of women.",
      "p5.meta": "July 2026 · Aksu / Altıntaş",
      "p5.title": "Altıntaş Urbanization Frontier (Ground Truth)",
      "p5.desc": "Ground-truthing rapid residential expansion replacing agricultural land mapped in 2016–2025 imagery.",
      "p6.meta": "July 2026 · Antalya Coastal Plain",
      "p6.title": "Greenhouse Agriculture Across the Sehil Plain",
      "p6.desc": "Expansive greenhouse landscapes bridging sedentary Yörük livelihoods and the Taurus backdrop.",
      "p7.meta": "August 2026 · Cultural Heritage",
      "p7.title": "Migration Pack: Layered Kilims & Woven Textiles",
      "p7.desc": "Traditional woven kilim saddle layers preserved in contemporary Yörük cultural events.",
      "p8.meta": "August 2026 · Ethnographic Detail",
      "p8.title": "Traditional Camel Adornments & Symbolism",
      "p8.desc": "Mirrors, beads, and hand-braided tassels expressing women's craft in migration aesthetics.",

      "res.kicker": "ACADEMIC RESEARCH & PUBLICATIONS",
      "res.title": "Theses, Conference Papers & Sustainability",
      "filter.all": "All",
      "filter.thesis": "Theses & Research",
      "filter.conference": "Conferences",
      "filter.policy": "Sustainability",

      "phd.badge": "PhD Dissertation (In Progress · 1st TİK)",
      "phd.meta": "2024–2026 · Akdeniz University · Advisor: Prof. Dr. İhsan Bulut",
      "phd.title": "Cultural Geography of Yörük Women in Antalya",
      "phd.summary":
        "Feminist cultural geography dissertation positioning Yörük women not as passive carriers of tradition but as active producers of space and cultural landscape. Integrates Doreen Massey's Power Geometry, Hägerstrand's Time Geography, Go-Along walking interviews, focus groups, and ArcGIS Pro spatial mapping.",
      "phd.t1": "Feminist Cultural Geography",
      "phd.t2": "Massey · Hägerstrand",
      "phd.t3": "Go-Along & Focus Groups",

      "w1.type": "Master's Thesis",
      "w1.meta": "2022 · Akdeniz University",
      "w1.title": "A Geographical Perspective on the Economic and Sociocultural Status of Syrian Refugee Women: The Case of Kahramanmaraş",
      "w1.summary":
        "Mixed-methods field study (56 surveys + 13 in-depth interviews; SPSS 26, Chi-square & feminist analysis) examining spatial and sociocultural adaptation of Syrian refugee women.",
      "works.readMore": "Read abstract & methodology",
      "w1.detail":
        "Structured in four chapters combining migration theory and women's geography. Surveys covering demographics (37 items), expectations (19 items), and living conditions (18 items) were analyzed in SPSS 26 via Chi-square tests, complemented by 13 recorded 36-question interviews.",

      "w3.type": "Research Paper",
      "w3.meta": "2023–2024 · Health Geography",
      "w3.title": "Spatial Comparison and Analysis of Cause-of-Death Statistics in Türkiye (2009–2022) with Geographic Conditions",
      "w3.summary":
        "Health and demographic geography analysis linking provincial TurkStat mortality patterns with climate, relief, water resources, and urbanization.",

      "w4.type": "International Symposium Paper",
      "w4.meta": "Oct 12–14, 2022 · TUCAUM",
      "w4.title": "Examining Syrian Refugee Women in Kahramanmaraş Through Social Network Theory",
      "w4.summary":
        "Presented at the TUCAUM 2022 International Geography Symposium, analyzing the spatial role of social networks in post-migration settlement and solidarity.",

      "w5.type": "International Congress Paper",
      "w5.meta": "May 20–22, 2022 · 2nd Migration Studies Congress",
      "w5.title": "Adaptation Processes of Syrian Refugee Women in Kahramanmaraş",
      "w5.summary":
        "Presented at the 2nd International Migration Studies Congress, assessing language, social ties, and urban living conditions.",

      "w6.type": "Scientific Conference",
      "w6.title": "UCEK 2023 Antalya Participation",
      "w6.summary": "National scholarly participation on geography, environment, and regional spatial planning in Antalya.",

      "w7.type": "Sustainability & Policy Proposal",
      "w7.meta": "2022–2023 · Antalya Youth Council",
      "w7.title": "Zero-Waste Municipal Cafés, Carbon-Conscious Paper Reduction & Climate Award Program",
      "w7.summary":
        "Policy proposals authored with Antalya Metropolitan Municipality Youth Council covering reusable-thermos discounts, institutional recycled paper targets, and a youth sustainability & climate innovation competition.",

      "cv.kicker": "CURRICULUM VITAE",
      "cv.title": "Academic CV",
      "journey.eduTitle": "Education",
      "journey.expTitle": "Professional Experience & Volunteering",
      "journey.certTitle": "Trainings & Certifications",
      present: "Present",
      "cv.gisTitle": "Technical & Spatial Competencies",
      "cv.gisL1": "GIS & Cartography:",
      "cv.gisL2": "Remote Sensing:",
      "cv.gisL3": "Statistics & Data:",
      "cv.gisL4": "Qualitative Fieldwork:",
      "cv.gis1": "ArcGIS Pro 3.5, thematic & physical cartography, digitization, DEM & elevation profiles",
      "cv.gis2": "Maxar WorldView-2/3 (Esri Wayback), USGS Landsat-5, Global-PCG-10 greenhouse datasets",
      "cv.gis3": "SPSS 26 (Chi-square, Cronbach's alpha, frequency), SmartPLS (SEM), Microsoft Office",
      "cv.gis4": "Go-Along walking interviews, semi-structured interviews, focus groups, feminist methodology",
      "cv.vol": "Volunteering",
      "about.langLabel": "Foreign Language:",
      "about.langVal": "English",

      "edu.phdTitle": "PhD in Geography",
      "edu.phdOrg": "Akdeniz University, Institute of Social Sciences · Antalya",
      "edu.maTitle": "M.A. in Geography (with Thesis)",
      "edu.maOrg": "Akdeniz University, Institute of Social Sciences · Antalya",
      "edu.paTitle": "B.A. in Political Science & Public Administration",
      "edu.paOrg": "Akdeniz University, FEAS · Antalya",
      "edu.baTitle": "B.Ed. in Geography Teaching",
      "edu.baOrg": "Atatürk University, Kazım Karabekir Faculty of Education · Erzurum",

      "exp.t1Title": "Geography Teacher",
      "exp.t2Title": "Customer Relations & Field Experience",
      "civic.c1Title": "TEMA Foundation Volunteer",
      "civic.c2Title": "Antalya Metropolitan Municipality Youth Council",

      "cert.1": "TESEV Webinar — How Can Gender Equality Policies Be Strengthened?",
      "cert.3": "Turkish Geographical Society — Turkic World Academy",
      "cert.4": "Volunteer Activity Leadership Training — Orienteering",
      "cert.5": "Retail Sales Certification Program",

      "contact.kicker": "CONTACT & RESEARCH COLLABORATION",
      "contact.title": "Let's Collaborate",
      "contact.desc":
        "Reach out via email regarding Yörük & women's geography, GIS/remote sensing cartography, field collaborations, conference invitations, or sustainability initiatives.",
      "contact.emailLabel": "EMAIL",
      "contact.locLabel": "LOCATION",
      "contact.affLabel": "AFFILIATION",
      "contact.affVal": "Akdeniz University · Dept. of Geography",
      "contact.copy": "Copy Email Address",
      "contact.github": "GitHub Portfolio ↗",
      "contact.print": "Print as Academic CV",
      "contact.copied": "Email address copied.",

      "port.kicker": "GEOSPATIAL ANALYST · 12-MONTH PROGRAM (2026–2027)",
      "port.title": "Geospatial Portfolio & Technical Projects",
      "port.intro":
        "An open-source spatial analytics portfolio centered on Antalya and the Taurus Mountains, uniting Desktop GIS, Remote Sensing (Google Earth Engine), Python, PostGIS, and Spatial Data Science. Full workflows, scripts, and English documentation are hosted on GitHub.",
      "port.fAll": "All (6)",
      "port.fGis": "GIS & Network (3)",
      "port.fRs": "Remote Sensing (1)",
      "port.fDs": "Data Science & ML (2)",
      "port.repoStack": "ArcGIS Pro · QGIS · Google Earth Engine · Python · PostGIS · Scikit-learn",
      "port.repoLabel": "github.com/Seyideds/geospatial-portfolio",
      "port.repoBtn": "Open GitHub Repository ↗",
      "port.viewRepo": "View on GitHub ↗",

      "gp0.status": "Completed ✓ · Dec 2026",
      "gp0.meta": "Project 00 · Core GIS, 30m DEM & ArcPy",
      "gp0.title": "Antalya District Population & Settlement Distribution (ArcGIS Pro & ArcPy)",
      "gp0.desc":
        "Completed ArcGIS Pro & ArcPy pipeline across 19 districts (2,777,677 residents), 1,002 clipped settlements, and seamless 30m Copernicus DEM (mean 966 m): density modeling (Muratpaşa 5,627 vs. İbradı 4.2 /km²), 5/15 km coastal buffers (55.4% within 15 km), and slope-terrain synthesis (3 publication figures).",

      "gp1.status": "Planned · Jan & Jul 2027",
      "gp1.meta": "Project 01 · Academic Flagship",
      "gp1.title": "Yörük Migration Routes GIS & Terrain Analysis",
      "gp1.desc":
        "Investigating traditional Antalya and Taurus seasonal yaylak–kışlak movements against elevation, slope, water access, and Tobler's Hiking Function Least-Cost Path corridors with an interactive web map.",

      "gp2.status": "Planned · Mar–May 2027",
      "gp2.meta": "Project 02 · Remote Sensing",
      "gp2.title": "Antalya Land Cover Change Analysis (2017–2026)",
      "gp2.desc":
        "Google Earth Engine multi-temporal Sentinel-2 & Landsat workflow with NDVI/NDWI/NDBI feature engineering, Random Forest classification, Confusion Matrix validation, and a decadal transition matrix.",

      "gp3.status": "Planned · Feb 2027",
      "gp3.meta": "Project 03 · Network & Spatial Analysis",
      "gp3.title": "Rural Settlement Accessibility & Spatial Inequality",
      "gp3.desc":
        "Road-network driving isochrones (10–45 min) and OD Cost Matrix from rural Antalya neighborhoods to healthcare and schools, integrated with WorldPop 100m rasters and Getis-Ord Gi* hotspots.",

      "gp4.status": "Planned · Jun–Aug 2027",
      "gp4.meta": "Project 04 · Spatial Data Science",
      "gp4.title": "Tourism Intensity & Coastal Environmental Pressure",
      "gp4.desc":
        "Hexagonal 1 km grid modeling linking accommodation density and decadal coastal NDVI/NDBI pressure via Global Moran's I, LISA cluster maps, and Spatial Regression / GWR in Python (PySAL).",

      "gp5.status": "Planned · Sep–Nov 2027",
      "gp5.meta": "Project 05 · PostGIS & Geospatial ML",
      "gp5.title": "Geospatial ML Land Change Risk Forecasting (2026–2031)",
      "gp5.desc":
        "PostgreSQL/PostGIS spatial feature store paired with Spatial Block Cross-Validation, Random Forest / Gradient Boosting, and SHAP interpretability to map 5-year land-conversion risk.",

      "footer.note": "Cartography & Cultural Geography Archive",
      "lb.zoom": "Zoom In (2×)",
      "lb.unzoom": "Fit to View (1×)",
    },
  };

  const CITIES = {
    antalya: {
      coords: { tr: "36°53′N, 30°42′E · 2018 – GÜNCEL", en: "36°53′N, 30°42′E · 2018 – PRESENT" },
      title: { tr: "Antalya · Akdeniz Üniversitesi & Toroslar Sahası", en: "Antalya · Akdeniz University & Taurus Fieldwork" },
      desc: {
        tr: "Coğrafya Doktora (2024–), Yüksek Lisans (2022), Siyaset Bilimi Lisans (2022), Antalya Yörük saha araştırması ve ArcGIS harita projeleri.",
        en: "Geography PhD (2024–), M.A. (2022), Political Science B.A. (2022), Antalya Yörük ethnographic fieldwork, and ArcGIS Pro cartography.",
      },
    },
    maras: {
      coords: { tr: "37°35′N, 36°56′E · MEMLEKET & YL SAHASI", en: "37°35′N, 36°56′E · HOMETOWN & M.A. FIELD SITE" },
      title: { tr: "Andırın & Kahramanmaraş · Saha Araştırması", en: "Andırın & Kahramanmaraş · Field Research" },
      desc: {
        tr: "Memleketi Andırın ve yüksek lisans tezinin saha alanı Kahramanmaraş: 56 anket ve 13 derinlemesine mülakatla göç ve kadınlar coğrafyası araştırması.",
        en: "Hometown of Andırın and M.A. thesis field site in Kahramanmaraş: 56 surveys and 13 in-depth interviews in migration & women's geography.",
      },
    },
    erzurum: {
      coords: { tr: "39°54′N, 41°16′E · 2012 – 2017", en: "39°54′N, 41°16′E · 2012 – 2017" },
      title: { tr: "Erzurum · Atatürk Üniversitesi", en: "Erzurum · Atatürk University" },
      desc: {
        tr: "Kazım Karabekir Eğitim Fakültesi Coğrafya Öğretmenliği lisans eğitimi; fiziki ve beşeri coğrafya temelleri.",
        en: "B.Ed. in Geography Teaching at Kazım Karabekir Faculty of Education; foundations in physical & human geography.",
      },
    },
  };

  let currentLang = localStorage.getItem("snk_lang") || "tr";
  let activeCity = "antalya";
  let lbGallery = "maps";
  let lbIndex = 0;

  const root = document.documentElement;
  const savedTheme = localStorage.getItem("snk_theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("snk_lang", lang);
    root.setAttribute("lang", lang);
    const dict = TRANSLATIONS[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (dict[key].includes("<strong>") || dict[key].includes("<em>")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.title =
      lang === "tr"
        ? "snkgeographer — Seyided Nefise Karaosmanoğlu · Coğrafyacı & CBS Araştırmacısı"
        : "snkgeographer — Seyided Nefise Karaosmanoğlu · Geographer & GIS Researcher";

    document.getElementById("lang-label").textContent = lang === "tr" ? "EN" : "TR";
    renderCity(activeCity);
    if (!document.getElementById("lightbox").hidden) {
      renderLightbox();
    }
  }

  function renderCity(cityKey) {
    activeCity = cityKey;
    const data = CITIES[cityKey];
    if (!data) return;
    document.querySelectorAll(".map-node").forEach((n) => {
      n.classList.toggle("active", n.getAttribute("data-city") === cityKey);
    });
    document.getElementById("atlas-coords").textContent = data.coords[currentLang];
    document.getElementById("atlas-title").textContent = data.title[currentLang];
    document.getElementById("atlas-desc").textContent = data.desc[currentLang];
  }

  // Lightbox logic (Maps & Field Photos with Zoom + Keyboard nav)
  const lightbox = document.getElementById("lightbox");
  const lbStage = document.getElementById("lb-stage");
  const lbImg = document.getElementById("lb-img");
  const lbCounter = document.getElementById("lb-counter");
  const lbMeta = document.getElementById("lb-meta");
  const lbTitle = document.getElementById("lb-title");
  const lbDesc = document.getElementById("lb-desc");
  const lbZoomBtn = document.getElementById("lb-zoom");

  function getGalleryArray(name) {
    return name === "photos" ? PHOTOS_GALLERY : MAPS_GALLERY;
  }

  function renderLightbox() {
    const arr = getGalleryArray(lbGallery);
    const item = arr[lbIndex];
    if (!item) return;
    lbStage.classList.remove("zoomed");
    lbZoomBtn.textContent = TRANSLATIONS[currentLang]["lb.zoom"];
    lbImg.src = item.src;
    lbImg.alt = item.title[currentLang];
    lbCounter.textContent = `${lbIndex + 1} / ${arr.length}`;
    lbMeta.textContent = item.meta[currentLang];
    lbTitle.textContent = item.title[currentLang];
    lbDesc.textContent = item.desc[currentLang];
  }

  function openLightbox(gallery, index) {
    lbGallery = gallery;
    lbIndex = index;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lbStage.classList.remove("zoomed");
  }

  function stepLightbox(delta) {
    const arr = getGalleryArray(lbGallery);
    lbIndex = (lbIndex + delta + arr.length) % arr.length;
    renderLightbox();
  }

  function toggleZoom() {
    const zoomed = lbStage.classList.toggle("zoomed");
    lbZoomBtn.textContent = TRANSLATIONS[currentLang][zoomed ? "lb.unzoom" : "lb.zoom"];
  }

  document.querySelectorAll(".lightbox-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(btn.getAttribute("data-gallery"), Number(btn.getAttribute("data-index")));
    });
  });

  document.querySelectorAll("[data-close-lb]").forEach((el) => el.addEventListener("click", closeLightbox));
  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));
  lbZoomBtn.addEventListener("click", toggleZoom);
  lbImg.addEventListener("click", toggleZoom);

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Generic filter wiring for Maps, Field Photos, and Research
  function wireFilter(btnAttr, itemSel, itemAttr) {
    const btns = document.querySelectorAll(`[${btnAttr}]`);
    const items = document.querySelectorAll(itemSel);
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute(btnAttr);
        btns.forEach((b) => {
          const act = b === btn;
          b.classList.toggle("active", act);
          b.setAttribute("aria-selected", String(act));
        });
        items.forEach((it) => {
          it.classList.toggle("is-hidden", val !== "all" && it.getAttribute(itemAttr) !== val);
        });
      });
    });
  }

  wireFilter("data-map-filter", ".portfolio-entry", "data-map-cat");
  wireFilter("data-port-filter", ".port-item", "data-port-cat");
  wireFilter("data-photo-filter", ".photo-card", "data-photo-cat");
  wireFilter("data-work-filter", ".work-item:not(.port-item)", "data-work-cat");

  // City route nodes
  document.querySelectorAll(".map-node").forEach((node) => {
    const pick = () => renderCity(node.getAttribute("data-city"));
    node.addEventListener("click", pick);
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pick();
      }
    });
  });

  // Active nav highlight on click & scroll
  const navLinks = document.querySelectorAll(".nav-link");
  const nav = document.getElementById("site-nav");
  const menuBtn = document.getElementById("menu-toggle");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  // Theme & Language buttons
  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "tr" ? "en" : "tr");
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("snk_theme", next);
  });

  // Copy email & Print CV
  document.getElementById("copy-email").addEventListener("click", async () => {
    const toast = document.getElementById("copy-toast");
    try {
      await navigator.clipboard.writeText("nefisesnk@gmail.com");
      toast.textContent = TRANSLATIONS[currentLang]["contact.copied"];
      setTimeout(() => {
        toast.textContent = "";
      }, 3000);
    } catch {
      window.location.href = "mailto:nefisesnk@gmail.com";
    }
  });

  document.getElementById("print-cv").addEventListener("click", () => window.print());
  document.getElementById("year").textContent = String(new Date().getFullYear());

  applyLanguage(currentLang);
})();
