/*
  file:// protokolü ile doğrudan index.html açıldığında tarayıcı güvenliği
  nedeniyle fetch("data.json") çalışmaz. Bu dosya yalnızca o durumda yedek
  olarak kullanılır. HTTP/HTTPS sunucularında asla devreye girmez.
  İçeriği data.json ile birebir aynıdır.
*/
window.YEDEK_TARIFLER = [
  {
    "id": "mercimek-corbasi",
    "baslik": "Kırmızı Mercimek Çorbası",
    "kategori": "Çorba",
    "sureDakika": 30,
    "porsiyon": 4,
    "aciklama": "Lokanta usulü, kadifemsi dokulu ve limon eşliğinde servis edilen klasik kırmızı mercimek çorbası.",
    "malzemeler": [
      "1 su bardağı kırmızı mercimek",
      "1 adet orta boy kuru soğan",
      "1 adet küçük boy havuç",
      "1 yemek kaşığı domates salçası",
      "2 yemek kaşığı zeytinyağı",
      "1 yemek kaşığı tereyağı",
      "6 su bardağı sıcak su veya tavuk suyu",
      "1 çay kaşığı tuz, yarım çay kaşığı kimyon",
      "Üzeri için: pul biber ve limon dilimleri"
    ],
    "adimlar": [
      "Kırmızı mercimeği bol suda yıkayıp süzün. Soğanı ve havucu iri parçalar halinde doğrayın.",
      "Tencerede zeytinyağını ısıtıp soğan ve havucu 3-4 dakika yumuşayana kadar kavurun.",
      "Domates salçasını ekleyip kokusu çıkana kadar karıştırın, ardından süzülmüş mercimeği ilave edin.",
      "Sıcak suyu döküp kaynamaya bırakın. Kaynadıktan sonra altını kısıp mercimekler iyice yumuşayana kadar yaklaşık 20 dakika pişirin.",
      "Tuz ve kimyonu ekleyip el blenderı ile pürüzsüz bir kıvam alana kadar çekin.",
      "Ayrı bir tavada tereyağını eritip pul biberi hafifçe kızdırın. Çorbayı kaselere alıp üzerine gezdirerek ve limonla servis edin."
    ],
    "gorsel": "img/mercimek-corbasi.svg",
    "ozne": true
  },
  {
    "id": "tarhana-corbasi",
    "baslik": "Ev Yapımı Tarhana Çorbası",
    "kategori": "Çorba",
    "sureDakika": 25,
    "porsiyon": 4,
    "aciklama": "Soğuk günlerin şifalı klasiği; naneli tereyağı ve hafif ekşili aromasıyla sıcacık tarhana çorbası.",
    "malzemeler": [
      "4 yemek kaşığı ev yapımı toz tarhana",
      "5 su bardağı ılık su",
      "1 yemek kaşığı domates salçası",
      "2 yemek kaşığı tereyağı",
      "1 diş rendelenmiş sarımsak",
      "1 tatlı kaşığı kuru nane",
      "1 çay kaşığı tuz",
      "Yarım çay kaşığı pul biber"
    ],
    "adimlar": [
      "Tarhanayı 1 su bardağı ılık suyla bir kasede karıştırıp 10 dakika yumuşaması için bekletin.",
      "Tencerede tereyağının yarısını eritip salçayı ve rendelenmiş sarımsağı kısaca kavurun.",
      "Kalan 4 su bardağı suyu tencereye ekleyip karıştırın.",
      "Islatılmış tarhanayı ince bir süzgeçten geçirerek ya da çırpıcıyla sürekli karıştırarak tencereye ilave edin.",
      "Kaynayana kadar kesilmemesi için karıştırmaya devam edin; kaynadıktan sonra 10 dakika kısık ateşte pişirin.",
      "Tuzunu ayarlayın. Kalan tereyağını tavada eritip kuru nane ve pul biberi yakın, servis sırasında çorbanın üzerine dökün."
    ],
    "gorsel": "img/tarhana-corbasi.svg",
    "ozne": false
  },
  {
    "id": "ezogelin-corbasi",
    "baslik": "Ezogelin Çorbası",
    "kategori": "Çorba",
    "sureDakika": 35,
    "porsiyon": 6,
    "aciklama": "Mercimek, bulgur ve pirincin nane ve salçalı sosla buluştuğu doyurucu Anadolu çorbası.",
    "malzemeler": [
      "1 su bardağı kırmızı mercimek",
      "2 yemek kaşığı ince bulgur",
      "2 yemek kaşığı pirinç",
      "1 adet kuru soğan",
      "1 yemek kaşığı biber salçası",
      "1 yemek kaşığı domates salçası",
      "2 yemek kaşığı tereyağı",
      "7 su bardağı sıcak su",
      "1 tatlı kaşığı kuru nane, 1 çay kaşığı tuz"
    ],
    "adimlar": [
      "Mercimek, pirinç ve bulguru ayrı ayrı yıkayıp süzün. Soğanı ince yemeklik doğrayın.",
      "Tencerede tereyağını eritip soğanı pembeleşene kadar kavurun.",
      "Domates ve biber salçalarını ekleyip 2 dakika daha kavurduktan sonra kuru naneyi ilave edin.",
      "Yıkanmış bakliyatları ve sıcak suyu tencereye ekleyin, karıştırıp kapağını aralık bırakın.",
      "Orta-kısık ateşte bakliyatlar tamamen yumuşayıp özleşene kadar yaklaşık 25 dakika pişirin.",
      "Tuzunu ekleyip 2 dakika daha kaynatın; sıcak olarak limon dilimleriyle servis edin."
    ],
    "gorsel": "img/ezogelin-corbasi.svg",
    "ozne": false
  },
  {
    "id": "karniyarik",
    "baslik": "Fırında Karnıyarık",
    "kategori": "Ana Yemek",
    "sureDakika": 55,
    "porsiyon": 4,
    "aciklama": "Alacalı soyulmuş patlıcanların kıymalı, domatesli ve biberli harçla fırınlandığı geleneksel ana yemek.",
    "malzemeler": [
      "4 adet orta boy kemer patlıcan",
      "250 gram orta yağlı kıyma",
      "2 adet kuru soğan",
      "2 adet yeşil biber",
      "2 adet olgun domates",
      "2 diş sarımsak",
      "1 yemek kaşığı domates salçası",
      "3 yemek kaşığı sıvı yağ",
      "1 çay kaşığı tuz, yarım çay kaşığı karabiber",
      "Yarım demet ince kıyılmış maydanoz"
    ],
    "adimlar": [
      "Patlıcanları alacalı soyup tuzlu suda 15 dakika bekletin, ardından kurulayıp hafifçe yağlayarak 200 derece fırında yumuşayana kadar közleyin.",
      "Tavada yağı ısıtıp yemeklik doğranmış soğan ve sarımsağı pembeleşene kadar kavurun.",
      "Kıymayı ekleyip suyunu salıp çekene kadar pişirin. Küp doğranmış biber ve 1 domatesi ilave edin.",
      "Salçanın yarısını, tuzu ve karabiberi ekleyip 5 dakika daha pişirin; ocaktan alıp maydanozu karıştırın.",
      "Patlıcanları fırın kabına dizin, ortalarını dikkatlice açıp kıymalı harçla doldurun. Üzerlerine kalan domates dilimlerini yerleştirin.",
      "Salçanın kalanını 1 su bardağı sıcak suda açıp tepsiye dökün. Önceden ısıtılmış 190 derece fırında 20 dakika pişirip servis edin."
    ],
    "gorsel": "img/karniyarik.svg",
    "ozne": true
  },
  {
    "id": "izgara-kofte",
    "baslik": "Anne Köftesi",
    "kategori": "Ana Yemek",
    "sureDakika": 40,
    "porsiyon": 4,
    "aciklama": "İçi sulu, dışı güzelce kızarmış, kimyon ve maydanoz kokulu ev yapımı klasik Türk köftesi.",
    "malzemeler": [
      "500 gram orta yağlı dana kıyma",
      "1 adet rendelenmiş ve suyu sıkılmış soğan",
      "1 adet yumurta",
      "3 yemek kaşığı galeta unu veya bayat ekmek içi",
      "Yarım demet ince kıyılmış maydanoz",
      "1 çay kaşığı tuz",
      "1 çay kaşığı kimyon",
      "Yarım çay kaşığı karabiber",
      "Pişirmek için: 2 yemek kaşığı sıvı yağ"
    ],
    "adimlar": [
      "Geniş bir yoğurma kabına kıyma, suyu sıkılmış soğan, yumurta ve galeta ununu alın.",
      "Maydanoz, tuz, kimyon ve karabiberi ekleyip tüm malzemeler özleşene kadar en az 7-8 dakika yoğurun.",
      "Kıymalı harcın üzerini örtüp lezzetlerin birbirine geçmesi için buzdolabında 15 dakika dinlendirin.",
      "Harçtan ceviz büyüklüğünde parçalar koparıp avucunuzda yuvarlayarak hafif yassı şekil verin.",
      "Döküm ya da geniş bir tavayı yağlayıp iyice ısıtın. Köfteleri arkalı önlü her yüzü 3-4 dakika olacak şekilde kızartın.",
      "Sıcak köfteleri közlenmiş biber, domates ve piyaz eşliğinde servis edin."
    ],
    "gorsel": "img/izgara-kofte.svg",
    "ozne": false
  },
  {
    "id": "etli-kuru-fasulye",
    "baslik": "Etli Kuru Fasulye",
    "kategori": "Ana Yemek",
    "sureDakika": 75,
    "porsiyon": 6,
    "aciklama": "Kuşbaşı etle lokum gibi pişen, pilav ve turşunun en iyi eşlikçisi meşhur tencere yemeği.",
    "malzemeler": [
      "2 su bardağı kuru fasulye (bir gece önceden ıslatılmış)",
      "300 gram kuşbaşı dana eti",
      "1 adet büyük boy kuru soğan",
      "1 yemek kaşığı domates salçası",
      "1 yemek kaşığı biber salçası",
      "2 yemek kaşığı tereyağı",
      "1 yemek kaşığı sıvı yağ",
      "1 adet sivri biber",
      "5 su bardağı sıcak su",
      "1 çay kaşığı tuz"
    ],
    "adimlar": [
      "Bir gece önceden suda bekletilmiş fasulyeleri süzüp ayrı bir tencerede 10 dakika haşlayın ve süzün.",
      "Ana tencerede tereyağı ve sıvı yağı ısıtıp kuşbaşı etleri suyunu salıp çekene kadar yüksek ateşte mühürleyin.",
      "Yemeklik doğranmış soğan ve sivri biberi ekleyip soğanlar şeffaflaşana kadar kavurun.",
      "Domates ve biber salçalarını ekleyip kokusu çıkana kadar 2 dakika karıştırın.",
      "Ön haşlanmış fasulyeleri ve sıcak suyu ekleyin. Kaynadıktan sonra altını kısıp fasulyeler ve etler yumuşayana kadar yaklaşık 45 dakika pişirin.",
      "Tuzunu son 10 dakikada ekleyin. Ocaktan aldıktan sonra 10 dakika dinlendirip tereyağlı pirinç pilavıyla servis edin."
    ],
    "gorsel": "img/etli-kuru-fasulye.svg",
    "ozne": false
  },
  {
    "id": "sutlac",
    "baslik": "Fırın Sütlaç",
    "kategori": "Tatlı",
    "sureDakika": 50,
    "porsiyon": 6,
    "aciklama": "Üzeri fırında nar gibi kızarmış, tam kıvamında ve mis kokulu Karadeniz usulü fırın sütlaç.",
    "malzemeler": [
      "1 litre tam yağlı süt",
      "1 çay bardağı baldo pirinç",
      "2 su bardağı su (pirinci haşlamak için)",
      "1 su bardağı toz şeker",
      "2 yemek kaşığı buğday nişastası",
      "Yarım su bardağı soğuk süt (nişastayı açmak için)",
      "1 paket vanilin",
      "Üzeri için: kavrulmuş fındık kırığı"
    ],
    "adimlar": [
      "Pirinçleri yıkayıp 2 su bardağı suyla yumuşayıp suyunu çekene kadar kısık ateşte haşlayın.",
      "Haşlanan pirinçlerin üzerine 1 litre sütü döküp karıştırarak kaynamaya bırakın.",
      "Kaynayan süte toz şeker ve vanilini ekleyin, 10 dakika daha orta-kısık ateşte pişirin.",
      "Nişastayı yarım su bardağı soğuk sütte topak kalmayacak şekilde eritin ve yavaşça tencereye ekleyip kıvam alana kadar 5 dakika karıştırın.",
      "Sütlacı ısıya dayanıklı toprak güveç kaplarına paylaştırın ve kapları yarısına kadar soğuk su doldurulmuş fırın tepsisine dizin.",
      "Önceden ısıtılmış 200 derece fırının üst rafında üzeri kızarana kadar 12-15 dakika pişirin. Soğuduktan sonra fındık kırığı ile servis edin."
    ],
    "gorsel": "img/sutlac.svg",
    "ozne": true
  },
  {
    "id": "revani",
    "baslik": "Şerbetli İrmik Revani",
    "kategori": "Tatlı",
    "sureDakika": 60,
    "porsiyon": 8,
    "aciklama": "Limon kabuğu aromalı yumuşacık irmikli kek ve dengeli şerbetiyle hafif geleneksel tatlı.",
    "malzemeler": [
      "3 adet yumurta",
      "1 su bardağı toz şeker",
      "1 su bardağı yoğurt",
      "1 su bardağı sıvı yağ",
      "1 su bardağı irmik",
      "1,5 su bardağı un",
      "1 paket kabartma tozu, 1 paket vanilin",
      "1 adet limonun rendelenmiş kabuğu",
      "Şerbeti için: 3 su bardağı şeker, 3,5 su bardağı su, birkaç damla limon suyu"
    ],
    "adimlar": [
      "Önce şerbeti hazırlayın: su ve şekeri tencerede kaynatın, 10 dakika sonra limon suyunu ekleyip 2 dakika daha kaynatın ve soğumaya bırakın.",
      "Yumurta ve toz şekeri mikser veya çırpıcıyla köpürüp rengi açılana kadar çırpın.",
      "Yoğurt, sıvı yağ ve limon kabuğu rendesini ekleyip kısa süre karıştırın.",
      "İrmik, un, kabartma tozu ve vanilini eleyerek harca ilave edin ve spatula ile alttan üste karıştırın.",
      "Yağlanmış orta boy fırın kabına döküp önceden ısıtılmış 180 derece fırında üzeri kızarana kadar yaklaşık 30 dakika pişirin.",
      "Fırından çıkan sıcak kekin ilk sıcağı (5 dakika) geçince soğuk şerbeti gezdirin. Şerbeti çekince dilimleyip hindistan cevizi veya fıstıkla servis edin."
    ],
    "gorsel": "img/revani.svg",
    "ozne": false
  },
  {
    "id": "kazandibi",
    "baslik": "Karamelize Kazandibi",
    "kategori": "Tatlı",
    "sureDakika": 45,
    "porsiyon": 6,
    "aciklama": "Altı hafifçe karamelize edilmiş, ipeksi muhallebi kıvamıyla efsanevi İstanbul tatlısı.",
    "malzemeler": [
      "1 litre süt",
      "1 su bardağı toz şeker",
      "3 yemek kaşığı pirinç unu",
      "3 yemek kaşığı buğday nişastası",
      "1 yemek kaşığı tereyağı",
      "1 paket vanilin",
      "Tepsi tabanı için: 2 yemek kaşığı pudra şekeri ve 1 çay kaşığı tarçın"
    ],
    "adimlar": [
      "Geniş bir tencerede süt, toz şeker, pirinç unu ve nişastayı pürüzsüz olana kadar çırpın.",
      "Orta ateşte sürekli karıştırarak koyulaşıp göz göz olana kadar muhallebiyi pişirin. Ocaktan alıp tereyağı ve vanilini ekleyin.",
      "Metal bir fırın tepsisini tereyağıyla yağlayıp tabanına pudra şekeri ve tarçın karışımını eşit şekilde serpin.",
      "Muhallebiden ince bir tabaka tepsiye yayın ve tepsiyi ocağın üzerinde çevirerek pudra şekerinin eşit biçimde karamelize olmasını sağlayın.",
      "Kalan muhallebiyi yavaşça tepsiye döküp spatula ile düzleştirin.",
      "Oda sıcaklığına gelince buzdolabında en az 3 saat soğutun. Dilimleyip rulo şeklinde sararak servis edin."
    ],
    "gorsel": "img/kazandibi.svg",
    "ozne": false
  },
  {
    "id": "menemen",
    "baslik": "Klasik Domatesli Menemen",
    "kategori": "Kahvaltı",
    "sureDakika": 20,
    "porsiyon": 2,
    "aciklama": "Bol sulu yaz domatesi, sivri biber ve taze yumurtayla hafta sonu kahvaltılarının vazgeçilmezi.",
    "malzemeler": [
      "3 adet olgun domates",
      "3 adet yeşil sivri biber",
      "3 adet taze yumurta",
      "2 yemek kaşığı tereyağı",
      "1 yemek kaşığı zeytinyağı",
      "1 çay kaşığı tuz",
      "Yarım çay kaşığı pul biber",
      "İsteğe bağlı: yarım çay kaşığı karabiber"
    ],
    "adimlar": [
      "Biberlerin çekirdeklerini çıkarıp ince halkalar halinde doğrayın. Domateslerin kabuğunu soyup küçük küpler halinde kesin.",
      "Geniş bir sahanda tereyağı ve zeytinyağını eritip biberleri 3-4 dakika yumuşayana kadar kavurun.",
      "Doğranmış domatesleri ekleyip kapağını kapatarak orta ateşte suyunu salıp hafifçe çekene kadar yaklaşık 8 dakika pişirin.",
      "Tuz ve pul biberi ilave edip karıştırın.",
      "Yumurtaları doğrudan tavaya kırıp önce beyazlarını hafifçe karıştırın, ardından sarılarını dağıtarak istenen kıvama gelene kadar pişirin.",
      "Sıcak ekmek eşliğinde hemen servis edin."
    ],
    "gorsel": "img/menemen.svg",
    "ozne": false
  },
  {
    "id": "sucuklu-yumurta",
    "baslik": "Baharatlı Sucuklu Yumurta",
    "kategori": "Kahvaltı",
    "sureDakika": 12,
    "porsiyon": 2,
    "aciklama": "Kızarmış sucuk dilimlerinin mis kokulu tereyağında yumurtayla buluştuğu pratik kahvaltılık.",
    "malzemeler": [
      "120 gram dana sucuk",
      "3 adet yumurta",
      "1 yemek kaşığı tereyağı",
      "Yarım çay kaşığı kekik",
      "Yarım çay kaşığı pul biber",
      "Bir tutam tuz"
    ],
    "adimlar": [
      "Sucuğun zarını soyup yarım ay veya tam halka şeklinde orta kalınlıkta dilimleyin.",
      "Bakır ya da döküm sahanda tereyağını kısık ateşte eritin.",
      "Sucuk dilimlerini tek sıra halinde tavaya dizin ve her iki yüzünü yaklaşık 1-2 dakika hafifçe kızartın.",
      "Yumurtaları sucukların arasındaki boşluklara kırın ve üzerlerine bir tutam tuz serpin.",
      "Yumurtanın beyazı pişip sarısı akışkan kalana kadar yaklaşık 3 dakika kısık ateşte tutun.",
      "Kekik ve pul biber serperek sıcak servis edin."
    ],
    "gorsel": "img/sucuklu-yumurta.svg",
    "ozne": false
  },
  {
    "id": "pisi",
    "baslik": "Puf Puf Kahvaltılık Pişi",
    "kategori": "Kahvaltı",
    "sureDakika": 30,
    "porsiyon": 4,
    "aciklama": "Yağ çekmeden kabaran, dışı altın rengi çıtır, içi yumuşacık mayasız kahvaltılık hamur kızartması.",
    "malzemeler": [
      "2,5 su bardağı un",
      "1 su bardağı yoğurt",
      "1 adet yumurta",
      "1 paket kabartma tozu",
      "1 çay kaşığı tuz",
      "Kızartmak için: 1 su bardağı sıvı yağ"
    ],
    "adimlar": [
      "Geniş bir kasede yoğurt, yumurta ve tuzu çırpıcıyla pürüzsüz olana kadar karıştırın.",
      "Kabartma tozu ve unu azar azar ekleyerek ele yapışmayan yumuşak bir hamur yoğurun.",
      "Hamurun üzerini örtüp 10 dakika dinlendirin, ardından unlanmış tezgahta yarım santim kalınlığında açın.",
      "Çay bardağı ağzıyla yuvarlaklar kesin veya bıçakla dikdörtgen dilimler oluşturun.",
      "Derin bir tavada sıvı yağı orta-yüksek ateşte kızdırın ve pişileri arkalı önlü altın rengi olana kadar kızartın.",
      "Kağıt havlu üzerinde kısa süre süzdürdükten sonra peynir, zeytin ve reçel eşliğinde sıcak servis edin."
    ],
    "gorsel": "img/pisi.svg",
    "ozne": false
  }
];
