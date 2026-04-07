export interface Option {
  text: string;
  score: number;
  correct: boolean;
}

export interface Scenario {
  topic: string;
  text: string;
  icon: string;
  options: Option[];
}

export const SCENARIOS_DB: Scenario[] = [
    // SEVGİ (10 SORU)
    { topic: "Sevgi", text: "Kardeşin en sevdiğin oyuncağını yanlışlıkla kırdı. Ne yaparsın?", icon: "💔",
      options: [
        { text: "Ona bağırır ve ben de onunkini kırarım.", score: -20, correct: false },
        { text: "Üzülürüm ama 'Sorun değil, bilerek yapmadın' derim.", score: 50, correct: true }, 
        { text: "Hemen anneme şikayet ederim.", score: -5, correct: false },
        { text: "Ağlamaya başlarım.", score: 0, correct: false }
      ]
    },
    { topic: "Sevgi", text: "Annen işten çok yorgun geldi. Ona nasıl davranırsın?", icon: "ired",
      options: [
        { text: "Hemen televizyonu açıp çizgi film izlerim.", score: -10, correct: false },
        { text: "Ona sarılırım ve 'Senin için ne yapabilirim?' diye sorarım.", score: 50, correct: true }, 
        { text: "Karnım aç, yemek hazırla diye bağırırım.", score: -30, correct: false },
        { text: "Yorgunluğunu görmezden gelirim.", score: -5, correct: false }
      ]
    },
    { topic: "Sevgi", text: "Hasta olan bir aile üyesi için ne yaparsın?", icon: "🤒",
      options: [
        { text: "Onunla hiç konuşmam, hastalığı bana bulaşır diye.", score: -20, correct: false },
        { text: "Ona sıcak bir çay hazırlar ve yanına otururum.", score: 50, correct: true }, 
        { text: "Odasından uzak durup kendi işime bakarım.", score: 0, correct: false },
        { text: "Sürekli ne zaman iyileşeceğini sorarım.", score: -5, correct: false }
      ]
    },
    { topic: "Sevgi", text: "Baban sana çok istediğin bir şeyi alamadı. Tepkin ne olur?", icon: "🎁",
      options: [
        { text: "Sinirlenir ve küserim.", score: -20, correct: false },
        { text: "'Canın sağolsun baba, seni seviyorum' derim.", score: 50, correct: true }, 
        { text: "Ağlayarak baskı kurmaya çalışırım.", score: -10, correct: false },
        { text: "Diğer arkadaşlarımla kıyaslarım.", score: -15, correct: false }
      ]
    },
    { topic: "Sevgi", text: "Evcil hayvanınla nasıl ilgilenirsin?", icon: "🐶",
      options: [
        { text: "Sadece canım isteyince oynarım.", score: 0, correct: false },
        { text: "Yemeğini ve suyunu düzenli kontrol eder, onu severim.", score: 50, correct: true }, 
        { text: "Onu sürekli rahatsız eder, kuyruğunu çekerim.", score: -30, correct: false },
        { text: "Tüm gün kafeste tutarım.", score: -25, correct: false }
      ]
    },
    { topic: "Sevgi", text: "Dedenin bir şeye ihtiyacı var ama sana söyleyemiyor gibi duruyor.", icon: "👴",
      options: [
        { text: "Sormadan beklerim.", score: 0, correct: false },
        { text: "Yanına gidip 'Bir şeye ihtiyacın var mı?' diye sorarım.", score: 50, correct: true }, 
        { text: "Ondan uzak dururum.", score: -10, correct: false },
        { text: "Başkasına sormasını söylerim.", score: -5, correct: false }
      ]
    },
    { topic: "Sevgi", text: "Bir aile bireyinin doğum gününü unuttun. Ne yaparsın?", icon: "🎂",
      options: [
        { text: "Hiç bahsetmem, kimse anlamaz.", score: -20, correct: false },
        { text: "Hemen içten bir özür diler ve küçük bir sürpriz yaparım.", score: 50, correct: true }, 
        { text: "Yalan söylerim, 'Aslında unutmadım' derim.", score: -30, correct: false },
        { text: "Suçu başkasına atarım.", score: -15, correct: false }
      ]
    },
    { topic: "Sevgi", text: "Ailenle vakit geçirmek yerine arkadaşlarınla dışarı çıkmak istiyorsun. Nasıl bir denge kurarsın?", icon: "⚖️",
      options: [
        { text: "Ailenin iznini almadan kaçarım.", score: -40, correct: false },
        { text: "Önce ailenle kaliteli vakit geçirir, sonra izin isterim.", score: 50, correct: true }, 
        { text: "Ailenin isteklerini tamamen görmezden gelirim.", score: -25, correct: false },
        { text: "Sürekli şikayet ederim.", score: -10, correct: false }
      ]
    },
    { topic: "Sevgi", text: "Okulda kavga eden iki arkadaşını gördün. Nasıl bir tavır sergilersin?", icon: "🤼",
      options: [
        { text: "Kavgaya katılırım.", score: -50, correct: false },
        { text: "Onları ayırıp, birbirlerine olan sevgi ve saygıyı hatırlatırım.", score: 50, correct: true }, 
        { text: "Sadece izlerim.", score: 0, correct: false },
        { text: "Sadece gülerim.", score: -20, correct: false }
      ]
    },
    { topic: "Sevgi", text: "Küçük kardeşin sana kötü bir söz söyledi. Ne yaparsın?", icon: "🤬",
      options: [
        { text: "Ona daha kötü bir söz söylerim.", score: -30, correct: false },
        { text: "Sakin kalır ve bu tür sözlerin beni üzdüğünü söylerim.", score: 50, correct: true }, 
        { text: "Hemen vururum.", score: -50, correct: false },
        { text: "Saatlerce küs kalırım.", score: -10, correct: false }
      ]
    },

    // DOSTLUK (10 SORU)
    { topic: "Dostluk", text: "Arkadaşın sana çok önemli bir sırrını verdi. Ne yaparsın?", icon: "🤫",
      options: [
        { text: "Hemen gidip diğer arkadaşlarıma anlatırım.", score: -20, correct: false },
        { text: "Sırrını kimseye söylemem, güvenini boşa çıkarmam.", score: 50, correct: true },
        { text: "Sadece en yakın diğer arkadaşıma söylerim.", score: -10, correct: false },
        { text: "Sırrı unuttuğumu söylerim.", score: 0, correct: false }
      ]
    },
    { topic: "Dostluk", text: "Sınıfta yeni bir öğrenci var ve tek başına oturuyor.", icon: "🆕",
      options: [
        { text: "Yanına gidip 'Merhaba, bizimle oynamak ister misin?' derim.", score: 50, correct: true },
        { text: "Onu görmezden gelirim.", score: -10, correct: false },
        { text: "Ona tuhaf tuhaf bakarım.", score: -5, correct: false },
        { text: "Öğretmene söylerim.", score: 0, correct: false }
      ]
    },
    { topic: "Dostluk", text: "Arkadaşın bir oyunda hile yapıyor. Ne yaparsın?", icon: "🎮",
      options: [
        { text: "Sessiz kalır, kazanmasına izin veririm.", score: 0, correct: false },
        { text: "Onu kenara çeker ve dürüstçe oynamasını rica ederim.", score: 50, correct: true },
        { text: "Hile yaptığını bağırarak söylerim.", score: -10, correct: false },
        { text: "Ben de hile yapmaya başlarım.", score: -30, correct: false }
      ]
    },
    { topic: "Dostluk", text: "Arkadaşın zor bir durumda ve desteğe ihtiyacı var.", icon: "🫂",
      options: [
        { text: "Kaçarım, çünkü zor durumlar canımı sıkar.", score: -20, correct: false },
        { text: "Onun yanında durur, neye ihtiyacı olduğunu sorarım.", score: 50, correct: true },
        { text: "Sadece uzaktan izlerim.", score: -5, correct: false },
        { text: "Sorunu çözmesi için onu yalnız bırakırım.", score: 0, correct: false }
      ]
    },
    { topic: "Dostluk", text: "En iyi arkadaşın başka bir arkadaş edinirse ne hissedersin?", icon: "💔",
      options: [
        { text: "Kıskanır ve o yeni arkadaşı dışlamaya çalışırım.", score: -30, correct: false },
        { text: "Mutlu olurum, ne kadar çok arkadaş o kadar iyi.", score: 50, correct: true },
        { text: "Hemen ona küserim.", score: -15, correct: false },
        { text: "Onunla konuşmayı keserim.", score: -25, correct: false }
      ]
    },
    { topic: "Dostluk", text: "Arkadaşının eşyası kayboldu ve üzgün. Ne yaparsın?", icon: "🔎",
      options: [
        { text: "Bu benim sorunum değil derim.", score: -20, correct: false },
        { text: "Onunla beraber eşyayı aramaya başlarım.", score: 50, correct: true },
        { text: "Kayıp eşya için onu suçlarım.", score: -40, correct: false },
        { text: "Onu teselli etmeye çalışırım ama yardım etmem.", score: 0, correct: false }
      ]
    },
    { topic: "Dostluk", text: "Arkadaşının sırrını yanlışlıkla söyledin. Nasıl telafi edersin?", icon: "😰",
      options: [
        { text: "Yalan söyleyip kimseye anlatmadığımı iddia ederim.", score: -30, correct: false },
        { text: "Hemen özür diler, hatamı kabul eder ve durumu düzeltmeye çalışırım.", score: 50, correct: true },
        { text: "Küçük bir hediye alıp konuyu kapatırım.", score: -10, correct: false },
        { text: "Onun da benim bir sırrımı anlatmasını isterim.", score: -20, correct: false }
      ]
    },
    { topic: "Dostluk", text: "Bir arkadaşın hakkında dedikodu yapıldığını duydun.", icon: "📢",
      options: [
        { text: "Dedikoduyu yayanlara katılırım.", score: -40, correct: false },
        { text: "Dedikodu yapanları durdurur ve arkadaşımı savunurum.", score: 50, correct: true },
        { text: "Hemen arkadaşıma gidip dedikoduyu anlatırım.", score: -15, correct: false },
        { text: "Umursamam.", score: 0, correct: false }
      ]
    },
    { topic: "Dostluk", text: "Arkadaşın farklı bir dine/kültüre mensup. Nasıl davranırsın?", icon: "🕌",
      options: [
        { text: "Onunla dalga geçerim.", score: -50, correct: false },
        { text: "Ona saygı duyar, farklılıklarınızı merakla dinlerim.", score: 50, correct: true },
        { text: "Sadece benim inancımın doğru olduğunu söylerim.", score: -20, correct: false },
        { text: "Onunla arkadaşlığımı bitiririm.", score: -30, correct: false }
      ]
    },
    { topic: "Dostluk", text: "Arkadaşın senden bir eşyanı kullanmak için izin istedi.", icon: "✏️",
      options: [
        { text: "Asla izin vermem.", score: -10, correct: false },
        { text: "Nazikçe 'Elbette, dikkatli kullan' derim.", score: 50, correct: true },
        { text: "Çok pahalı olduğunu söyleyip yalan söylerim.", score: -20, correct: false },
        { text: "Onu terslerim.", score: -15, correct: false }
      ]
    },
    
    // YARDIMSEVERLİK (10 SORU)
    { topic: "Yardımseverlik", text: "Sofrada herkes yemeğini bitirdi. Sen ne yaparsın?", icon: "🍽️",
      options: [
        { text: "Hemen odama kaçar oyun oynarım.", score: -10, correct: false },
        { text: "Tabağımı kaldırır ve masayı toplamaya yardım ederim.", score: 50, correct: true }, 
        { text: "Anneme 'Meyve ne zaman?' diye sorarım.", score: 0, correct: false },
        { text: "Kardeşimin tabağını da kaldırmasını isterim.", score: -5, correct: false }
      ]
    },
    { topic: "Yardımseverlik", text: "Sokakta poşetleri taşıyan yaşlı bir teyze gördün.", icon: "👵",
      options: [
        { text: "Yanından koşarak geçerim.", score: -20, correct: false },
        { text: "Poşetlerinden birini taşımak için izin isterim.", score: 50, correct: true }, 
        { text: "Sadece bakarım.", score: -5, correct: false },
        { text: "Sadece birine yardım etmesi için başkasını beklerim.", score: -10, correct: false }
      ]
    },
    { topic: "Yardımseverlik", text: "Komşunuzun köpeği kaçtı ve komşun telaşlı.", icon: "🐕",
      options: [
        { text: "Onunla dalga geçerim.", score: -30, correct: false },
        { text: "Köpeği bulmak için yardım teklif ederim.", score: 50, correct: true }, 
        { text: "Sadece pencereden izlerim.", score: 0, correct: false },
        { text: "Köpeğin gitmesini umursamam.", score: -10, correct: false }
      ]
    },
    { topic: "Yardımseverlik", text: "Arkadaşın okul ödevinde zorlanıyor.", icon: "📝",
      options: [
        { text: "Kendi ödevimi yapmaya devam ederim.", score: 0, correct: false },
        { text: "Ona konuyu anlaması için yardım ederim.", score: 50, correct: true }, 
        { text: "Ödevin tamamını onun yerine yaparım.", score: -5, correct: false },
        { text: "Onunla alay ederim.", score: -20, correct: false }
      ]
    },
    { topic: "Yardımseverlik", text: "Okul kütüphanesinde kitaplar karışmış.", icon: "📖",
      options: [
        { text: "Kitapları daha da karıştırırım.", score: -30, correct: false },
        { text: "Kütüphane görevlisine yardım etmeyi teklif ederim.", score: 50, correct: true }, 
        { text: "Umursamam.", score: -10, correct: false },
        { text: "Sadece bir kitap alıp çıkarım.", score: 0, correct: false }
      ]
    },
    { topic: "Yardımseverlik", text: "Okul panosundaki duyurular buruşmuş.", icon: "📰",
      options: [
        { text: "Yırtarım.", score: -50, correct: false },
        { text: "Düzeltir ve bantla yapıştırırım.", score: 50, correct: true }, 
        { text: "Başkasına düzeltmesini söylerim.", score: -5, correct: false },
        { text: "Görevliyi bulmaya çalışırım.", score: 10, correct: false }
      ]
    },
    { topic: "Yardımseverlik", text: "Okulda yeni kurulan bir kulübe nasıl destek olursun?", icon: "🎭",
      options: [
        { text: "Hemen eleştirmeye başlarım.", score: -30, correct: false },
        { text: "Gönüllü olarak çalışmalara katılırım.", score: 50, correct: true }, 
        { text: "Sadece uzaktan izlerim.", score: 0, correct: false },
        { text: "Sürekli kulüp üyelerini rahatsız ederim.", score: -20, correct: false }
      ]
    },
    { topic: "Yardımseverlik", text: "Yemekte tuzu döktün. Ne yaparsın?", icon: "🧂",
      options: [
        { text: "Kimse görmeden örtmeye çalışırım.", score: -10, correct: false },
        { text: "Hemen bez alıp temizlerim.", score: 50, correct: true }, 
        { text: "Kardeşime temizletirim.", score: -20, correct: false },
        { text: "Kimsenin umurunda olmaz, derim.", score: 0, correct: false }
      ]
    },
    { topic: "Yardımseverlik", text: "Parkta düşen bir çocuğa nasıl yardım edersin?", icon: "🤕",
      options: [
        { text: "Gülerim.", score: -40, correct: false },
        { text: "Hemen yanına koşar, iyi olup olmadığını sorarım.", score: 50, correct: true }, 
        { text: "Ailesini bulmasını beklerim.", score: -5, correct: false },
        { text: "Sadece bakarım.", score: -10, correct: false }
      ]
    },
    { topic: "Yardımseverlik", text: "Okul çantan çok ağır ve merdiven çıkıyorsun. Ne yaparsın?", icon: "🎒",
      options: [
        { text: "Çantamı yere atıp sinirlenirim.", score: -20, correct: false },
        { text: "Büyüğümden yardım isterim.", score: 50, correct: true }, 
        { text: "Herkesin beni izlemesini isterim.", score: -10, correct: false },
        { text: "Kendi başıma taşımaya devam ederim.", score: 10, correct: false }
      ]
    },

    // DÜRÜSTLÜK (10 SORU)
    { topic: "Dürüstlük", text: "Okul kantininde yere düşürülmüş 50 TL buldun. Ne yaparsın?", icon: "💵", 
      options: [
        { text: "Cebime atarım, kimse görmedi.", score: -50, correct: false },
        { text: "Kantinciye veya öğretmene teslim ederim.", score: 50, correct: true },
        { text: "Arkadaşlarıma ısmarlarım.", score: -10, correct: false },
        { text: "Sadece 10 TL harcayıp gerisini teslim ederim.", score: -20, correct: false }
      ]
    },
    { topic: "Dürüstlük", text: "Testte kopya çekme fırsatın oldu. Notun çok kötü.", icon: "📚",
      options: [
        { text: "Kimse görmedi, hemen kopya çekerim.", score: -50, correct: false },
        { text: "Notum kötü olsa bile dürüst kalırım.", score: 50, correct: true }, 
        { text: "Sadece birkaç soruya bakarım, kimse anlamaz.", score: -15, correct: false },
        { text: "Kopya çekmeyi denemem ama çok üzülürüm.", score: 10, correct: false }
      ]
    },
    { topic: "Dürüstlük", text: "Bakkal sana yanlışlıkla fazla para üstü verdi.", icon: "💰",
      options: [
        { text: "Parayı hemen cebime atarım, şanslı günüm!", score: -40, correct: false },
        { text: "'Amca/Teyze, fazla verdiniz' diyerek geri veririm.", score: 50, correct: true }, 
        { text: "Bir şey demem ama içim rahat etmez.", score: -10, correct: false },
        { text: "Sadece yarısını geri veririm.", score: -20, correct: false }
      ]
    },
    { topic: "Dürüstlük", text: "Yaptığın bir hatadan dolayı suç başkasına atılıyor. Ne yaparsın?", icon: "😔",
      options: [
        { text: "Suçu onun üzerine bırakırım.", score: -50, correct: false },
        { text: "Hata benim, dürüstçe itiraf ederim.", score: 50, correct: true }, 
        { text: "Sessiz kalmayı tercih ederim.", score: -15, correct: false },
        { text: "Kimi suçlayacağımı bilemem.", score: 0, correct: false }
      ]
    },
    { topic: "Dürüstlük", text: "Arkadaşın sana verdiği sözü tutmadı. Ne dersin?", icon: "🗣️",
      options: [
        { text: "Sana küserim ve bir daha konuşmam.", score: -10, correct: false },
        { text: "'Sözünü tutman çok önemli' diyerek nazikçe uyarırım.", score: 40, correct: true }, 
        { text: "Ben de ona verdiğim sözü tutmam.", score: -20, correct: false },
        { text: "Yüksek sesle bağırarak herkesin duymasını sağlarım.", score: -15, correct: false }
      ]
    },
    { topic: "Dürüstlük", text: "Ödevini yapmadın ama öğretmen 'yaptım' diyenlere artı puan verecek.", icon: "➕",
      options: [
        { text: "Yaptım der, puanı kaparım.", score: -50, correct: false },
        { text: "Yapmadığımı söylerim, puanı almayı reddederim.", score: 50, correct: true }, 
        { text: "Sadece başımı sallar, ne evet ne hayır derim.", score: -10, correct: false },
        { text: "Ödevi yapmama engel olan kişiyi suçlarım.", score: -20, correct: false }
      ]
    },
    { topic: "Dürüstlük", text: "Arkadaşın hırsızlık yaptığını itiraf etti. Ne yapmalısın?", icon: "🚨",
      options: [
        { text: "Sırrını tutarım.", score: -20, correct: false },
        { text: "Doğru olanı yapması için onu ikna ederim.", score: 50, correct: true }, 
        { text: "Hemen herkese anlatırım.", score: -10, correct: false },
        { text: "Onunla bir daha konuşmam.", score: 0, correct: false }
      ]
    },
    { topic: "Dürüstlük", text: "Annen en sevdiğin vazoyu kimin kırdığını sordu (Sen kırmadın).", icon: "🏺",
      options: [
        { text: "Suçu kardeşime atarım.", score: -50, correct: false },
        { text: "Kırmadığımı, ama kimin kırdığını bilmediğimi söylerim.", score: 50, correct: true }, 
        { text: "Yalan söylerim, 'Ben kırmadım' derim.", score: 0, correct: false },
        { text: "Ağlarım.", score: -5, correct: false }
      ]
    },
    { topic: "Dürüstlük", text: "Arkadaşın çok çirkin bir resim çizdi. Sana fikrini sordu.", icon: "🎨",
      options: [
        { text: "Çok güzel olmuş diye yalan söylerim.", score: 0, correct: false },
        { text: "'Çizimin çok çirkin' derim.", score: -20, correct: false },
        { text: "Dürüstçe, 'Daha iyisini yapabilirsin, bu seferki pek iyi değil' derim.", score: 40, correct: true },
        { text: "Yanıt vermekten kaçınırım.", score: -10, correct: false }
      ]
    },
    { topic: "Dürüstlük", text: "Sana hediye edilen bir oyuncağın bozuk olduğunu fark ettin.", icon: "🧸",
      options: [
        { text: "Sessizce çöpe atarım.", score: -10, correct: false },
        { text: "Hediye edene teşekkür eder, bozuk olduğunu nazikçe söylerim.", score: 50, correct: true }, 
        { text: "Oyuncak bozuk diye sinirlenirim.", score: -20, correct: false },
        { text: "Bozuk olduğunu gizleyip oynamaya çalışırım.", score: -5, correct: false }
      ]
    },
    
    // SAYGI (10 SORU)
    { topic: "Saygı", text: "Büyüğün sana bir şey anlatıyor. Sen ne yaparsın?", icon: "👂",
      options: [
        { text: "Sürekli sözünü keserim.", score: -20, correct: false },
        { text: "Göz teması kurarak sonuna kadar dinlerim.", score: 50, correct: true }, 
        { text: "Telefonumla oynamaya başlarım.", score: -10, correct: false },
        { text: "Dinlemiş gibi yaparım ama aklımdan başka şeyler geçiririm.", score: -5, correct: false }
      ]
    },
    { topic: "Saygı", text: "Bir arkadaşın, senin sevmediğin bir müzik dinliyor.", icon: "🎶",
      options: [
        { text: "Müziği kapatmasını isterim.", score: -10, correct: false },
        { text: "Saygı gösterir, kendi kulaklığımı takarım.", score: 40, correct: true }, 
        { text: "Onunla dalga geçerim.", score: -20, correct: false },
        { text: "Müziğin sesini açmasını isterim.", score: 0, correct: false }
      ]
    },
    { topic: "Saygı", text: "Otobüste yaşlı bir dede bindi. Ne yaparsın?", icon: "🚏",
      options: [
        { text: "Uyuyor numarası yaparım.", score: -30, correct: false },
        { text: "Hemen kalkıp yerimi veririm.", score: 50, correct: true }, 
        { text: "Başkası versin diye beklerim.", score: -5, correct: false },
        { text: "Yer vermek için çok isteksiz davranırım.", score: -10, correct: false }
      ]
    },
    { topic: "Saygı", text: "Arkadaşının farklı bir kültüre ait olduğunu öğrendin.", icon: "🌍",
      options: [
        { text: "Onunla alay ederim.", score: -30, correct: false },
        { text: "Kültürü hakkında merakla sorular sorarım.", score: 50, correct: true }, 
        { text: "Onu görmezden gelirim.", score: -10, correct: false },
        { text: "Sadece benim kültürümün doğru olduğunu söylerim.", score: -20, correct: false }
      ]
    },
    { topic: "Saygı", text: "Kardeşin sana ait olmayan bir eşyayı kullanmak için izin istedi.", icon: "🔒",
      options: [
        { text: "Bağırarak hayır derim.", score: -20, correct: false },
        { text: "Nazikçe 'Tamam, dikkatli ol' derim.", score: 40, correct: true }, 
        { text: "Onu terslerim.", score: -15, correct: false },
        { text: "İzin almadığı için hemen cezalandırırım.", score: -25, correct: false }
      ]
    },
    { topic: "Saygı", text: "Öğretmenin sana haksız bir ceza verdiğini düşünüyorsun.", icon: "👩‍🏫",
      options: [
        { text: "Öğretmene bağırırım.", score: -50, correct: false },
        { text: "Sakin kalarak, uygun bir zamanda fikrimi nazikçe söylerim.", score: 50, correct: true }, 
        { text: "Ceza biter bitmez sınıftan kaçarım.", score: -10, correct: false },
        { text: "Öğretmen hakkında kötü konuşurum.", score: -30, correct: false }
      ]
    },
    { topic: "Saygı", text: "Okulda bir temizlik görevlisine nasıl davranırsın?", icon: "🧹",
      options: [
        { text: "Onu görmezden gelirim.", score: -10, correct: false },
        { text: "Gülümser ve teşekkür ederim.", score: 50, correct: true }, 
        { text: "Yaptığı işi küçümserim.", score: -40, correct: false },
        { text: "Ona sürekli emir veririm.", score: -20, correct: false }
      ]
    },
    { topic: "Saygı", text: "Bir tartışmada karşındaki kişi çok sinirlendi.", icon: "😠",
      options: [
        { text: "Ben de sinirlenip sesimi yükseltirim.", score: -30, correct: false },
        { text: "Sakinliğimi korur ve saygılı bir tonda konuşmaya devam ederim.", score: 50, correct: true }, 
        { text: "Hemen oradan kaçarım.", score: -5, correct: false },
        { text: "Onunla dalga geçerim.", score: -40, correct: false }
      ]
    },
    { topic: "Saygı", text: "Kardeşinin odasına girerken ne yaparsın?", icon: "🚪",
      options: [
        { text: "Kapıyı çalmadan direkt içeri girerim.", score: -20, correct: false },
        { text: "Kapıyı çalar ve izin isterim.", score: 50, correct: true }, 
        { text: "Kapıyı çalar ama cevabını beklemeden girerim.", score: -10, correct: false },
        { text: "Kapıyı çok sert çalarım.", score: -30, correct: false }
      ]
    },
    { topic: "Saygı", text: "Seninle aynı fikirde olmayan birine nasıl yaklaşırsın?", icon: "💬",
      options: [
        { text: "Fikrinin yanlış olduğunu ispatlamaya çalışırım.", score: -10, correct: false },
        { text: "Fikrini dinler ve 'Anlıyorum ama ben farklı düşünüyorum' derim.", score: 50, correct: true }, 
        { text: "Onunla alay ederim.", score: -40, correct: false },
        { text: "Onu dinlemeden kendi fikrimi tekrarlarım.", score: -20, correct: false }
      ]
    },

    // ADALET (10 SORU)
    { topic: "Adalet", text: "Kardeşinle tek bir çikolatayı bölüşeceksiniz. Ne yaparsın?", icon: "🍫",
      options: [
        { text: "Büyük parçayı kendime alırım.", score: -10, correct: false },
        { text: "Tam ortadan ikiye böler, eşit paylaşırım.", score: 50, correct: true },
        { text: "Onun payının daha küçük olması gerektiğini söylerim.", score: -20, correct: false },
        { text: "Kura çekip şans eseri bölerim.", score: 10, correct: false }
      ]
    },
    { topic: "Adalet", text: "Okul takımına seçmelerde sen çok iyi oynadın ama arkadaşın kötü.", icon: "⚽",
      options: [
        { text: "Arkadaşımın seçilmesi için koçu tehdit ederim.", score: -50, correct: false },
        { text: "Seçimi koça bırakır, arkadaşıma destek olmaya devam ederim.", score: 50, correct: true },
        { text: "Arkadaşımın kötü oynadığını koça söylerim.", score: -30, correct: false },
        { text: "Hemen takımdan ayrılırım.", score: -10, correct: false }
      ]
    },
    { topic: "Adalet", text: "Kardeşin suçsuz yere ceza aldı. Ne yaparsın?", icon: "⚖️",
      options: [
        { text: "Beni ilgilendirmez, cezasını çeksin.", score: -10, correct: false },
        { text: "Doğruyu söyleyip onun suçsuz olduğunu kanıtlarım.", score: 50, correct: true },
        { text: "Ceza almasına gülerim.", score: -30, correct: false },
        { text: "Kardeşime küserim.", score: -15, correct: false }
      ]
    },
    { topic: "Adalet", text: "Öğretmen yanlışlıkla en yüksek notu sana verdi (Aslında hak etmedin).", icon: "💯",
      options: [
        { text: "Kimseye söylemeden notu kabul ederim.", score: -40, correct: false },
        { text: "Öğretmene gidip hatasını söylerim.", score: 50, correct: true },
        { text: "Arkadaşlarıma hava atarım.", score: -20, correct: false },
        { text: "Sadece susarım.", score: -10, correct: false }
      ]
    },
    { topic: "Adalet", text: "İki arkadaşın kavga ediyor ve kimin haklı olduğunu bilmiyorsun.", icon: "❓",
      options: [
        { text: "En yakın arkadaşını desteklerim.", score: -20, correct: false },
        { text: "Tarafsız kalır, ikisini de sakinleştirip dinlerim.", score: 50, correct: true },
        { text: "Kavga etmelerine izin veririm.", score: -10, correct: false },
        { text: "İkisine de küserim.", score: -15, correct: false }
      ]
    },
    { topic: "Adalet", text: "Oyun alanında küçüklerin oyuncağını büyükler zorla aldı.", icon: "🚼",
      options: [
        { text: "Büyükleri desteklerim.", score: -50, correct: false },
        { text: "Büyüklere oyuncağı geri vermeleri gerektiğini söylerim.", score: 50, correct: true },
        { text: "Korkar ve kaçarım.", score: -10, correct: false },
        { text: "Küçüklere ağlamalarını söylerim.", score: -20, correct: false }
      ]
    },
    { topic: "Adalet", text: "Kardeşine verdiğin sözü tutmak sana zor geldi. Ne yaparsın?", icon: "🤞",
      options: [
        { text: "Söz verdiğimi unutmuş gibi yaparım.", score: -20, correct: false },
        { text: "Zor da olsa sözümü tutmaya çalışırım.", score: 50, correct: true },
        { text: "Kardeşime yalan söylerim.", score: -30, correct: false },
        { text: "Başka bir şey teklif ederim.", score: 10, correct: false }
      ]
    },
    { topic: "Adalet", text: "Öğretmen sınıfa ödül dağıtırken seni unuttu.", icon: "🎁",
      options: [
        { text: "Ağlamaya başlarım.", score: -10, correct: false },
        { text: "Uygun bir zamanda nazikçe durumu hatırlatırım.", score: 50, correct: true },
        { text: "Öğretmene bağırırım.", score: -40, correct: false },
        { text: "Ödül alanları kıskanırım.", score: -20, correct: false }
      ]
    },
    { topic: "Adalet", text: "Sana ayrımcılık yapıldığını hissettin. Ne yaparsın?", icon: "🙅",
      options: [
        { text: "Sessizce kabul ederim.", score: 0, correct: false },
        { text: "Saygılı bir şekilde itiraz eder, hakkımı ararım.", score: 50, correct: true },
        { text: "O kişiye misilleme yaparım.", score: -30, correct: false },
        { text: "Herkese küserim.", score: -15, correct: false }
      ]
    },
    { topic: "Adalet", text: "Bir grup arkadaşın, birini dışlıyor. Ne yaparsın?", icon: "🚶",
      options: [
        { text: "Gruba uyup ben de dışlarım.", score: -50, correct: false },
        { text: "Dışlanan kişiyi yanıma alır ve grupla konuşurum.", score: 50, correct: true },
        { text: "Korkar ve oradan uzaklaşırım.", score: -10, correct: false },
        { text: "Dışlanan kişinin hatası olduğunu düşünürüm.", score: -20, correct: false }
      ]
    },

    // AİLE (10 SORU)
    { topic: "Aile", text: "Akşam yemeği sırasında ailenle nasıl vakit geçirirsin?", icon: "👨‍👩‍👧‍👦",
      options: [
        { text: "Telefonumla mesajlaşmaya devam ederim.", score: -20, correct: false },
        { text: "Günün nasıl geçtiğini sorar ve anlatırım.", score: 50, correct: true },
        { text: "Sadece sessizce yemeğimi yerim.", score: 0, correct: false },
        { text: "Erken bitirip hemen odama kaçarım.", score: -5, correct: false }
      ]
    },
    { topic: "Aile", text: "Anne ve babanın bir konuda tartıştığını duydun. Ne yaparsın?", icon: "💥",
      options: [
        { text: "Odaya dalıp bağırmaya başlarım.", score: -30, correct: false },
        { text: "Sessiz kalır, bir sorun olup olmadığını sorarım.", score: 50, correct: true },
        { text: "Korkar ve saklanırım.", score: -10, correct: false },
        { text: "Onlara kimin haklı olduğunu söylerim.", score: -5, correct: false }
      ]
    },
    { topic: "Aile", text: "Ailenle beraber izlemek istediğin film ile senin izlemek istediğin film farklı.", icon: "📺",
      options: [
        { text: "Televizyonu kapatır, küserim.", score: -20, correct: false },
        { text: "Onların seçtiği filmi izlemeyi kabul ederim.", score: 50, correct: true },
        { text: "Uzlaşmaya çalışır, bir sonraki filmin benim olmasını isterim.", score: 40, correct: true },
        { text: "Sadece benim istediğim filmi izletmeye çalışırım.", score: -10, correct: false }
      ]
    },
    { topic: "Aile", text: "Yaz tatili planı yapılıyor. Senin fikrin sorulmadı.", icon: "🏖️",
      options: [
        { text: "Sinirlenir ve planlara uymayacağımı söylerim.", score: -30, correct: false },
        { text: "Fırsatını bulduğumda kendi fikirlerimi nazikçe söylerim.", score: 50, correct: true },
        { text: "Plana itiraz etmem ama surat asarım.", score: -10, correct: false },
        { text: "Kendi başıma tatile giderim.", score: -50, correct: false }
      ]
    },
    { topic: "Aile", text: "Deden/anneannen sana eski bir anısını anlattı.", icon: "👵",
      options: [
        { text: "Sürekli saatin kaç olduğunu sorarım.", score: -30, correct: false },
        { text: "İlgimi gösterir, dikkatlice dinler ve sorular sorarım.", score: 50, correct: true },
        { text: "Hikayenin yalan olduğunu söylerim.", score: -40, correct: false },
        { text: "Uykum geldiğini söylerim.", score: -15, correct: false }
      ]
    },
    { topic: "Aile", text: "Aile fotoğraflarına bakıyorsunuz.", icon: "📸",
      options: [
        { text: "Sadece kendi fotoğraflarımla ilgilenirim.", score: -10, correct: false },
        { text: "Herkesin anılarını dinler, eski günleri yâd ederim.", score: 50, correct: true },
        { text: "Fotoğrafları yırtmak isterim.", score: -50, correct: false },
        { text: "Sıkılıp ortamı terk ederim.", score: -20, correct: false }
      ]
    },
    { topic: "Aile", text: "Evin düzenli tutulması konusunda sana düşen görev ne olmalı?", icon: "🏠",
      options: [
        { text: "Hiçbir şey yapmamalıyım.", score: -40, correct: false },
        { text: "Kendi odamı ve ortak alanları düzenli tutmaya yardım etmeliyim.", score: 50, correct: true },
        { text: "Sadece kendi odamı düzenlerim.", score: 0, correct: false },
        { text: "Kardeşimin odasını da dağıtırım.", score: -20, correct: false }
      ]
    },
    { topic: "Aile", text: "Bütün aile evde canı sıkılmış ve ne yapacağını bilemiyor.", icon: " Bored",
      options: [
        { text: "Ailenin beni eğlendirmesini beklerim.", score: -10, correct: false },
        { text: "Herkesi toplayıp bir oyun veya aktivite öneririm.", score: 50, correct: true },
        { text: "Tüm gün uyurum.", score: 0, correct: false },
        { text: "Sosyal medyada takılmaya devam ederim.", score: -20, correct: false }
      ]
    },
    { topic: "Aile", text: "Aileni başka bir ailenin yaşayışıyla kıyaslıyorsun.", icon: " Comparison",
      options: [
        { text: "Sürekli 'Başkaları şöyle yapıyor' diye şikayet ederim.", score: -40, correct: false },
        { text: "Ailemin değerini bilirim ve onları olduğu gibi kabul ederim.", score: 50, correct: true },
        { text: "Ailemden onların gibi olmasını isterim.", score: -20, correct: false },
        { text: "Ailemi utandıracak şeyler yaparım.", score: -50, correct: false }
      ]
    },
    { topic: "Aile", text: "Evde bir kural sana saçma geldi. Ne yaparsın?", icon: "🚫",
      options: [
        { text: "Kuralı gizlice çiğnerim.", score: -30, correct: false },
        { text: "Kuralın nedenini sorar ve mantıklı bir şekilde itiraz ederim.", score: 50, correct: true },
        { text: "Kuralı herkese karşı eleştiririm.", score: -10, correct: false },
        { text: "Kuralı çiğnemeyi denerim.", score: -20, correct: false }
      ]
    },

    // ÖZGÜRLÜK (10 SORU)
    { topic: "Özgürlük", text: "Okul projesi için konu seçme özgürlüğün var. Nasıl seçim yaparsın?", icon: "💭",
      options: [
        { text: "En kolay konuyu seçerim.", score: 10, correct: false },
        { text: "İlgi duyduğum ama zorlayıcı bir konuyu seçerim.", score: 50, correct: true },
        { text: "En yakın arkadaşımın seçtiği konuyu seçerim.", score: -10, correct: false },
        { text: "Rastgele bir konuyu seçerim.", score: 0, correct: false }
      ]
    },
    { topic: "Özgürlük", text: "Bir karar aldın ve sonuçları kötü oldu. Ne yaparsın?", icon: "😰",
      options: [
        { text: "Başkalarını suçlarım.", score: -30, correct: false },
        { text: "Sorumluluğu alır, hatamdan ders çıkarırım.", score: 50, correct: true },
        { text: "Kimseye söylemeden gizlerim.", score: -20, correct: false },
        { text: "Ağlarım.", score: -10, correct: false }
      ]
    },
    { topic: "Özgürlük", text: "Ailen sana bir aktivite seçme özgürlüğü verdi. Ne yaparsın?", icon: "⛹️",
      options: [
        { text: "Hiçbir şey seçmem, onlar seçsin.", score: -10, correct: false },
        { text: "Kendi ilgi alanıma uygun, sorumluluk gerektiren bir aktivite seçerim.", score: 50, correct: true },
        { text: "En popüler aktiviteyi seçerim.", score: 0, correct: false },
        { text: "Sadece arkadaşımın yaptığı aktiviteyi seçerim.", score: -5, correct: false }
      ]
    },
    { topic: "Özgürlük", text: "Bir arkadaşın sürekli ne yapman gerektiğini söylüyor.", icon: "🗣️",
      options: [
        { text: "Onun dediği her şeyi yaparım.", score: -20, correct: false },
        { text: "Kendi kararlarımı kendim vermek istediğimi nazikçe söylerim.", score: 50, correct: true },
        { text: "Ona bağırırım.", score: -30, correct: false },
        { text: "Hemen ondan uzaklaşırım.", score: -10, correct: false }
      ]
    },
    { topic: "Özgürlük", text: "Akşam yemeğinde ne yeneceği konusunda ailenin fikri sana uymuyor.", icon: "🍚",
      options: [
        { text: "Yemeği yemeyi reddederim.", score: -20, correct: false },
        { text: "Herkesin seçimine saygı duyar, yemeye çalışırım.", score: 50, correct: true },
        { text: "Gizlice kendime başka yemek hazırlarım.", score: -10, correct: false },
        { text: "Sadece su içerim.", score: 0, correct: false }
      ]
    },
    { topic: "Özgürlük", text: "Sosyal medyada ne paylaşacağına nasıl karar verirsin?", icon: "📱",
      options: [
        { text: "Herkesin paylaştığı şeyleri kopyalarım.", score: -10, correct: false },
        { text: "Sorumlulukla düşünür, hem eğlenceli hem de uygun içerikler paylaşırım.", score: 50, correct: true },
        { text: "Sadece popüler olmak için uygunsuz şeyler paylaşırım.", score: -50, correct: false },
        { text: "Başkalarının beni zorladığı şeyleri paylaşırım.", score: -20, correct: false }
      ]
    },
    { topic: "Özgürlük", text: "Bütün gün evde bilgisayar oynamak istiyorsun.", icon: "💻",
      options: [
        { text: "Aileme yalan söylerim.", score: -30, correct: false },
        { text: "Önce sorumluluklarımı (ödev, ev işi) bitirir, sonra izin isterim.", score: 50, correct: true },
        { text: "Bilgisayarı kaçak oynarım.", score: -40, correct: false },
        { text: "Saatlerce ağlarım.", score: -10, correct: false }
      ]
    },
    { topic: "Özgürlük", text: "Bir grup aktivitesinde fikrini söylemek zor geldi.", icon: "🤫",
      options: [
        { text: "Sessiz kalmayı tercih ederim.", score: -10, correct: false },
        { text: "Korkmama rağmen cesaretimi toplar ve fikrimi söylerim.", score: 50, correct: true },
        { text: "Fikrimi arkadaşıma söylerim.", score: 0, correct: false },
        { text: "Fikri olanlara bağırırım.", score: -20, correct: false }
      ]
    },
    { topic: "Özgürlük", text: "Arkadaşların kötü bir şey yapmaya çalışıyor. Ne yaparsın?", icon: "🛑",
      options: [
        { text: "Onlara katılırım.", score: -50, correct: false },
        { text: "Karşı çıkar ve onlardan uzaklaşırım.", score: 50, correct: true },
        { text: "Görmezden gelirim.", score: -20, correct: false },
        { text: "Onları polise şikayet ederim.", score: 10, correct: false }
      ]
    },
    { topic: "Özgürlük", text: "Okul kurallarına uymak sana zor geldi.", icon: "📚",
      options: [
        { text: "Kuralları sürekli çiğnerim.", score: -40, correct: false },
        { text: "Kuralların nedenini sorar ve uymaya çalışırım.", score: 50, correct: true },
        { text: "Arkadaşlarıma kuralları eleştiririm.", score: -10, correct: false },
        { text: "Sadece sevdiğim kurallara uyarım.", score: -5, correct: false }
      ]
    },

    // VATANSEVERLİK (10 SORU)
    { topic: "Vatanseverlik", text: "Milli bayramlarda nasıl davranırsın?", icon: "🇹🇷",
      options: [
        { text: "Bayramları önemsemem, evde otururum.", score: -20, correct: false },
        { text: "Törenlere katılır veya evimi bayrakla süslerim.", score: 50, correct: true },
        { text: "Sadece tatil olmasına sevinirim.", score: 0, correct: false },
        { text: "Törendekilerle alay ederim.", score: -40, correct: false }
      ]
    },
    { topic: "Vatanseverlik", text: "Okul bahçesinde Türk Bayrağı buruşmuş veya yerde.", icon: "🚩",
      options: [
        { text: "Görmezden gelirim.", score: -20, correct: false },
        { text: "Hemen yerden alıp, katlar ve uygun bir yere koyarım.", score: 50, correct: true },
        { text: "Yanındaki arkadaşıma gösteririm.", score: -5, correct: false },
        { text: "Üzerine basarım.", score: -50, correct: false }
      ]
    },
    { topic: "Vatanseverlik", text: "Ülkemizin tarihi bir yapısını ziyaret ediyorsun.", icon: "🏰",
      options: [
        { text: "Duvarlarına adımı yazarım.", score: -50, correct: false },
        { text: "Yapıyı inceler, tarihi hakkında bilgi edinirim.", score: 50, correct: true },
        { text: "Sıkılırım.", score: -10, correct: false },
        { text: "Yapıyı kirletirim.", score: -40, correct: false }
      ]
    },
    { topic: "Vatanseverlik", text: "Yurtdışından gelen bir turiste nasıl davranırsın?", icon: "🗺️",
      options: [
        { text: "Onunla dalga geçerim.", score: -30, correct: false },
        { text: "Nazikçe karşılar, yardım etmeye çalışırım.", score: 50, correct: true },
        { text: "Ondan uzak dururum.", score: -10, correct: false },
        { text: "Ona yalan söylerim.", score: -20, correct: false }
      ]
    },
    { topic: "Vatanseverlik", text: "Okulda İstiklal Marşı okunurken ne yaparsın?", icon: "🎵",
      options: [
        { text: "Yüksek sesle konuşmaya devam ederim.", score: -40, correct: false },
        { text: "Hazırolda durur, saygı gösterir, Marş'a eşlik ederim.", score: 50, correct: true },
        { text: "Sadece başımı öne eğerim.", score: 0, correct: false },
        { text: "Gülerim.", score: -30, correct: false }
      ]
    },
    { topic: "Vatanseverlik", text: "Sokakları temiz tutmak için ne yaparsın?", icon: "♻️",
      options: [
        { text: "Çöpümü yere atarım.", score: -50, correct: false },
        { text: "Çöpümü yanımda taşır, çöp kutusu bulduğumda atarım.", score: 50, correct: true },
        { text: "Çöp kutusu görene kadar beklerim.", score: 10, correct: false },
        { text: "Başkalarının çöp atmasını beklerim.", score: -5, correct: false }
      ]
    },
    { topic: "Vatanseverlik", text: "Yerli ürünleri kullanma konusunda ne düşünürsün?", icon: "🛍️",
      options: [
        { text: "Sadece yabancı ürünleri alırım.", score: -20, correct: false },
        { text: "Kaliteli yerli ürünleri tercih ederim.", score: 50, correct: true },
        { text: "Marka takıntım olduğu için önemsemem.", score: -10, correct: false },
        { text: "Fiyatı ucuzsa alırım.", score: 0, correct: false }
      ]
    },
    { topic: "Vatanseverlik", text: "Ülkemizin doğasını korumak için ne yaparsın?", icon: "🌲",
      options: [
        { text: "Ağaçları keserim.", score: -50, correct: false },
        { text: "Çevre temizliği etkinliklerine katılırım.", score: 50, correct: true },
        { text: "Sadece piknik yaparım.", score: -10, correct: false },
        { text: "Ormanda ateş yakarım.", score: -40, correct: false }
      ]
    },
    { topic: "Vatanseverlik", text: "Türk kültürünü yurtdışında nasıl temsil edersin?", icon: "💃",
      options: [
        { text: "Kültürüm hakkında kötü konuşurum.", score: -40, correct: false },
        { text: "Kültürümüzün güzel yönlerini gururla anlatırım.", score: 50, correct: true },
        { text: "Sadece kendi adıma konuşurum.", score: -10, correct: false },
        { text: "Yalan söylerim.", score: -30, correct: false }
      ]
    },
    { topic: "Vatanseverlik", text: "Yerel bir festival veya etkinliğe nasıl yaklaşırsın?", icon: "🎉",
      options: [
        { text: "Sıkılır ve eleştiririm.", score: -10, correct: false },
        { text: "Katılır, öğrenir ve eğlenirim.", score: 50, correct: true },
        { text: "Sadece arkadaşlarım giderse katılırım.", score: 0, correct: false },
        { text: "Gereksiz bulurum.", score: -20, correct: false }
      ]
    },

    // SABIR (10 SORU)
    { topic: "Sabır", text: "Sıraya girmeden önce birisi senin önüne geçti. Tepkin ne olur?", icon: "🧘",
      options: [
        { text: "Bağırarak onu itmeye çalışırım.", score: -30, correct: false },
        { text: "Sakin kalır, sıramı beklemeye devam ederim.", score: 50, correct: true },
        { text: "Hemen yanındaki arkadaşıma şikayet ederim.", score: -5, correct: false },
        { text: "Görmezden gelirim ama içten içe sinirlenirim.", score: 0, correct: false }
      ]
    },
    { topic: "Sabır", text: "Bir video oyunda hemen geçemediğin bir bölümle karşılaştın.", icon: "🕹️",
      options: [
        { text: "Klavyeyi/kumandayı fırlatırım.", score: -40, correct: false },
        { text: "Sakin kalır, denemeye ve hatalarımı analiz etmeye devam ederim.", score: 50, correct: true },
        { text: "Oyunu kapatır, bir daha oynamam.", score: -10, correct: false },
        { text: "Hemen başkasından benim için oynamasını isterim.", score: -5, correct: false }
      ]
    },
    { topic: "Sabır", text: "Annen yemek hazırlıyor ama sen çok açsın.", icon: "🍕",
      options: [
        { text: "Sürekli 'Ne zaman hazır?' diye sorarım.", score: -20, correct: false },
        { text: "Sessizce bekler ve anneme yardım etmeyi teklif ederim.", score: 50, correct: true },
        { text: "Mutfağı dağıtırım.", score: -30, correct: false },
        { text: "Atıştırmalıkları gizlice yerim.", score: -10, correct: false }
      ]
    },
    { topic: "Sabır", text: "Arkadaşın bir sırrını anlatıyor ama çok yavaş konuşuyor.", icon: "🐢",
      options: [
        { text: "Konuşmasını keser ve 'Hızlı ol!' diye uyarırım.", score: -30, correct: false },
        { text: "Sabırla onu dinler, sözünü bitirmesini beklerim.", score: 50, correct: true },
        { text: "Göz deviririm.", score: -10, correct: false },
        { text: "Sırrını tahmin etmeye çalışırım.", score: 0, correct: false }
      ]
    },
    { topic: "Sabır", text: "Bir arkadaşın sana sinirli bir şekilde bağırdı.", icon: "😡",
      options: [
        { text: "Ona daha yüksek sesle bağırırım.", score: -40, correct: false },
        { text: "Sakin kalır, siniri geçene kadar beklerim.", score: 50, correct: true },
        { text: "Hemen ağlamaya başlarım.", score: -10, correct: false },
        { text: "Ona küserim.", score: -20, correct: false }
      ]
    },
    { topic: "Sabır", text: "Okulda bir deney yapıyorsunuz ve sonuçlanması uzun sürdü.", icon: "🧪",
      options: [
        { text: "Sıkılır ve deneyi bozarım.", score: -50, correct: false },
        { text: "Sonuçları sabırla bekler, bu süreçte gözlem yapmaya devam ederim.", score: 50, correct: true },
        { text: "Öğretmene şikayet ederim.", score: -10, correct: false },
        { text: "Başka şeylerle ilgilenmeye başlarım.", score: 0, correct: false }
      ]
    },
    { topic: "Sabır", text: "Birine telefonla ulaşmaya çalışıyorsun ama açmıyor.", icon: "📞",
      options: [
        { text: "Sürekli art arda ararım.", score: -20, correct: false },
        { text: "Biraz bekler, sonra tekrar denerim veya mesaj bırakırım.", score: 50, correct: true },
        { text: "Sinirlenir, telefonumu yere atarım.", score: -40, correct: false },
        { text: "Ona kızgın mesajlar yazarım.", score: -30, correct: false }
      ]
    },
    { topic: "Sabır", text: "Yağmur yağıyor ve eve gitmek için beklemek zorundasın.", icon: "🌧️",
      options: [
        { text: "Islanma pahasına koşarak eve gitmeye çalışırım.", score: -10, correct: false },
        { text: "Şemsiye veya yağmurun dinmesini sabırla beklerim.", score: 50, correct: true },
        { text: "Hava durumuna şikayet ederim.", score: -20, correct: false },
        { text: "Yüksek sesle ağlarım.", score: -30, correct: false }
      ]
    },
    { topic: "Sabır", text: "Bir şeyi öğrenmekte zorlandın ve tekrar etmen gerekiyor.", icon: "🔁",
      options: [
        { text: "Hemen pes ederim.", score: -30, correct: false },
        { text: "Sabırla ve azimle tekrar çalışmaya devam ederim.", score: 50, correct: true },
        { text: "Başkasının benim için öğrenmesini isterim.", score: -10, correct: false },
        { text: "Kendimi aptal gibi hissederim.", score: -5, correct: false }
      ]
    },
    { topic: "Sabır", text: "Büyük bir yapbozun son parçası kayboldu. Ne yaparsın?", icon: "🧩",
      options: [
        { text: "Yapbozu dağıtır, sinirimi çıkarırım.", score: -40, correct: false },
        { text: "Evi sabırla arar, bulamazsam da sakin kalırım.", score: 50, correct: true },
        { text: "Yapbozun geri kalanını saklarım.", score: 0, correct: false },
        { text: "Başka bir yapboz alırım.", score: -10, correct: false }
      ]
    },

    // EMPATİ (10 SORU)
    { topic: "Empati", text: "Arkadaşın sınavdan kötü not aldığı için ağlıyor. Ne yaparsın?", icon: "😭",
      options: [
        { text: "Ona gülerim.", score: -50, correct: false },
        { text: "Ona sarılır, onu dinler ve teselli etmeye çalışırım.", score: 50, correct: true },
        { text: "Onunla alay ederim.", score: -40, correct: false },
        { text: "Ona daha kötü not aldığımı söylerim.", score: -10, correct: false }
      ]
    },
    { topic: "Empati", text: "Kardeşin sana haksızlık yaptığını söyledi.", icon: "⚖️",
      options: [
        { text: "Ona bağırmaya başlarım.", score: -30, correct: false },
        { text: "Durur, onun açısından düşünmeye çalışır ve özür dilerim.", score: 50, correct: true },
        { text: "Onun ne hissettiğini önemsemem.", score: -20, correct: false },
        { text: "Haksızlık yapmadığımı kanıtlamaya çalışırım.", score: 0, correct: false }
      ]
    },
    { topic: "Empati", text: "Birisi seninle konuşurken sürekli gözlerini kaçırıyor.", icon: "😳",
      options: [
        { text: "Ben de ondan uzaklaşırım.", score: -10, correct: false },
        { text: "Onun çekingen olduğunu anlar, daha nazik ve yavaş konuşurum.", score: 50, correct: true },
        { text: "Gözlerini kaçırdığı için onu suçlarım.", score: -20, correct: false },
        { text: "Yüksek sesle gülerim.", score: -30, correct: false }
      ]
    },
    { topic: "Empati", text: "Bir arkadaşının yemeği yere düştü ve çok üzüldü.", icon: "🥨",
      options: [
        { text: "Gülerim.", score: -40, correct: false },
        { text: "Ona üzüldüğümü söyler ve yardım etmeye çalışırım.", score: 50, correct: true },
        { text: "Başka bir arkadaşımın yemeği yere düşer diye korkarım.", score: -5, correct: false },
        { text: "Yemeğin parasını ödemeyi teklif ederim.", score: 10, correct: false }
      ]
    },
    { topic: "Empati", text: "Okulda yalnız oturan birini gördün.", icon: "🧍",
      options: [
        { text: "Yanına gider, neden yalnız oturduğunu sorarım.", score: 0, correct: false },
        { text: "Onu görmezden gelmemeye çalışır, gülümserim.", score: 50, correct: true },
        { text: "Onunla alay ederim.", score: -50, correct: false },
        { text: "Herkesin beni izlemesini isterim.", score: -10, correct: false }
      ]
    },
    { topic: "Empati", text: "Biri sana bir sorununun olduğunu anlattı.", icon: "😔",
      options: [
        { text: "Onun sorununu küçümserim.", score: -30, correct: false },
        { text: "Onu yargılamadan dinler, ona destek olurum.", score: 50, correct: true },
        { text: "Benim sorunum daha büyük derim.", score: -40, correct: false },
        { text: "Ona öğüt vermeye çalışırım.", score: -10, correct: false }
      ]
    },
    { topic: "Empati", text: "Ailenin maddi sıkıntısı olduğunu öğrendin.", icon: "💸",
      options: [
        { text: "Hemen yeni oyuncaklar isterim.", score: -50, correct: false },
        { text: "İsteklerimi kısıtlar ve tasarruf etmeye çalışırım.", score: 50, correct: true },
        { text: "Bu durumu herkese anlatırım.", score: -20, correct: false },
        { text: "Sürekli para isterim.", score: -40, correct: false }
      ]
    },
    { topic: "Empati", text: "Biri sana bir hediye verdi ama beğenmedin.", icon: "🎁",
      options: [
        { text: "Beğenmediğimi söylerim.", score: -30, correct: false },
        { text: "Düşüncesine teşekkür eder, beğenmesem de mutlu görünürüm.", score: 50, correct: true },
        { text: "Yüzümü asarım.", score: -10, correct: false },
        { text: "Hediyeyi çöpe atarım.", score: -50, correct: false }
      ]
    },
    { topic: "Empati", text: "Bir arkadaşın sakatlandı ve oyuna katılamıyor.", icon: "♿",
      options: [
        { text: "Onu dışlar, oyuna devam ederim.", score: -40, correct: false },
        { text: "Onu oyuna dahil etmenin yollarını ararım (hakemlik vb.).", score: 50, correct: true },
        { text: "Ona acırım.", score: -10, correct: false },
        { text: "Onunla alay ederim.", score: -50, correct: false }
      ]
    },
    { topic: "Empati", text: "Kardeşin hasta olduğu için uyuyamıyor.", icon: "💤",
      options: [
        { text: "Yüksek sesle müzik dinlerim.", score: -40, correct: false },
        { text: "Sessiz olur, ona rahatlaması için yardım ederim.", score: 50, correct: true },
        { text: "Sürekli 'Ne zaman iyileşeceksin?' diye sorarım.", score: -20, correct: false },
        { text: "Onun odasına girerim.", score: -10, correct: false }
      ]
    },
    
    // CESARET (10 SORU)
    { topic: "Cesaret", text: "Sınıfta zor bir soru soruldu. Cevabı biliyorsun ama utanıyorsun.", icon: "❓",
      options: [
        { text: "Cevabı içimden söyler, parmak kaldırmam.", score: 0, correct: false },
        { text: "Utansam da parmak kaldırır, cevabı söylerim.", score: 50, correct: true },
        { text: "Başkası söylesin diye beklerim.", score: -10, correct: false },
        { text: "Cevabı fısıldarım.", score: -5, correct: false }
      ]
    },
    { topic: "Cesaret", text: "Karanlık bir odada tek başına kalmak zorundasın.", icon: "🕯️",
      options: [
        { text: "Hemen ağlamaya başlarım.", score: -30, correct: false },
        { text: "Korkmama rağmen sakin kalmaya çalışır, ışığı açarım.", score: 50, correct: true },
        { text: "Kapıyı kilitleyip kimseye haber vermem.", score: -20, correct: false },
        { text: "Çok korktuğumu söylerim.", score: -10, correct: false }
      ]
    },
    { topic: "Cesaret", text: "Arkadaşların kötü bir şey yapmaya seni zorluyor.", icon: "👎",
      options: [
        { text: "Onlara uyarım.", score: -50, correct: false },
        { text: "Onlara 'Hayır' der, gerekirse oradan uzaklaşırım.", score: 50, correct: true },
        { text: "Sadece susarım.", score: -20, correct: false },
        { text: "Ağlayarak kaçarım.", score: -10, correct: false }
      ]
    },
    { topic: "Cesaret", text: "Yeni bir spor dalı denemekten çekiniyorsun.", icon: "🤸",
      options: [
        { text: "Asla denemem.", score: -20, correct: false },
        { text: "Korksam da denerim, başarısız olmaktan çekinmem.", score: 50, correct: true },
        { text: "Sadece izlerim.", score: -10, correct: false },
        { text: "Arkadaşımın benim yerime denemesini isterim.", score: -5, correct: false }
      ]
    },
    { topic: "Cesaret", text: "Bir arkadaşın sana zorbalık yapıyor. Ne yaparsın?", icon: " bullies",
      options: [
        { text: "Korkar, aileme ve öğretmenime söylemem.", score: -30, correct: false },
        { text: "Hemen bir büyüğüme durumu anlatırım.", score: 50, correct: true },
        { text: "Ona misilleme yaparım.", score: -40, correct: false },
        { text: "Onunla yalnız konuşmaya çalışırım.", score: 0, correct: false }
      ]
    },
    { topic: "Cesaret", text: "Okul gösterisinde sahneye çıkmaktan korkuyorsun.", icon: "🎤",
      options: [
        { text: "Hasta olduğumu söyleyip gelmem.", score: -20, correct: false },
        { text: "Korkuma rağmen sahneye çıkarım.", score: 50, correct: true },
        { text: "Sadece seyircilerin arasında kalırım.", score: -10, correct: false },
        { text: "Kaçıp gizlenirim.", score: -30, correct: false }
      ]
    },
    { topic: "Cesaret", text: "Yapmakta zorlandığın bir iş için ailenden yardım isterken utanıyorsun.", icon: "🆘",
      options: [
        { text: "Utancımdan sorunu çözmeye çalışmam.", score: -20, correct: false },
        { text: "Utansam da yardım isterim.", score: 50, correct: true },
        { text: "Yalan söylerim.", score: -30, correct: false },
        { text: "Kardeşimden benim için sormasını isterim.", score: -10, correct: false }
      ]
    },
    { topic: "Cesaret", text: "Gecenin bir yarısı evde tuhaf bir ses duydun.", icon: "👻",
      options: [
        { text: "Yorganın altına saklanırım.", score: -10, correct: false },
        { text: "Bir yetişkini uyandırır veya kontrol ederim.", score: 50, correct: true },
        { text: "Ağlarım.", score: -20, correct: false },
        { text: "Sesi görmezden gelirim.", score: 0, correct: false }
      ]
    },
    { topic: "Cesaret", text: "Bir haksızlık gördün ama yapanlar senden büyük.", icon: "✊",
      options: [
        { text: "Haksızlığı görmezden gelirim.", score: -20, correct: false },
        { text: "Bir büyüğe söylerim.", score: 50, correct: true },
        { text: "Kendi başıma onlarla kavga ederim.", score: -40, correct: false },
        { text: "Sadece küçüklere söylerim.", score: -10, correct: false }
      ]
    },
    { topic: "Cesaret", text: "Ailemle seyahat ederken kayboldun. Ne yaparsın?", icon: "🧭",
      options: [
        { text: "Ağlayıp paniklerim.", score: -30, correct: false },
        { text: "Sakin kalır, bir yetkiliye veya polise başvururum.", score: 50, correct: true },
        { text: "Bulunduğum yerden ayrılırım.", score: -20, correct: false },
        { text: "Yanımda telefon yoksa aramazdım.", score: -10, correct: false }
      ]
    },

    // TEVAZU (10 SORU)
    { topic: "Tevazu", text: "Sınıfın en zekisi sensin ve herkes sana hayran.", icon: "🧠",
      options: [
        { text: "Herkese ne kadar zeki olduğumu söylerim.", score: -30, correct: false },
        { text: "Yardımsever olur, kimseyi küçümsemem.", score: 50, correct: true },
        { text: "Diğer öğrencilere alay ederim.", score: -50, correct: false },
        { text: "Sadece sınavlarıma odaklanırım.", score: 0, correct: false }
      ]
    },
    { topic: "Tevazu", text: "Sana bir iltifat edildiğinde nasıl tepki verirsin?", icon: "👏",
      options: [
        { text: "İltifatı kabul eder, daha çok iltifat beklerim.", score: -10, correct: false },
        { text: "Nazikçe 'Teşekkür ederim' derim.", score: 50, correct: true },
        { text: "Sürekli kendimi överim.", score: -30, correct: false },
        { text: "İltifatı geri çeviririm.", score: 0, correct: false }
      ]
    },
    { topic: "Tevazu", text: "Bir yarışmayı kazandın. Ne yaparsın?", icon: "🏆",
      options: [
        { text: "Kaybedenlerle alay ederim.", score: -50, correct: false },
        { text: "Tebrikleri kabul eder, rakiplerime saygı gösteririm.", score: 50, correct: true },
        { text: "Kupayı herkese gösteririm.", score: -10, correct: false },
        { text: "Kazandığımı gizlerim.", score: 0, correct: false }
      ]
    },
    { topic: "Tevazu", text: "Bir hata yaptın ama kimse fark etmedi.", icon: "🙈",
      options: [
        { text: "Hatamı düzeltmeye çalışmam.", score: -20, correct: false },
        { text: "Hatamı sessizce düzeltir, bir dahaki sefere dikkat ederim.", score: 50, correct: true },
        { text: "Kimseden özür dilemem.", score: -10, correct: false },
        { text: "Hatamı başkasına atarım.", score: -40, correct: false }
      ]
    },
    { topic: "Tevazu", text: "Bir arkadaşın senden daha iyi bir yeteneğe sahip.", icon: "⭐",
      options: [
        { text: "Onu kıskanır ve kötülemeye çalışırım.", score: -40, correct: false },
        { text: "Ondan bir şeyler öğrenmeye çalışırım.", score: 50, correct: true },
        { text: "Onunla konuşmayı keserim.", score: -20, correct: false },
        { text: "Kendi yeteneğimi abartırım.", score: -30, correct: false }
      ]
    },
    { topic: "Tevazu", text: "Bir işi başkalarının yardımıyla bitirdin.", icon: "🤝",
      options: [
        { text: "Sadece kendi başıma yaptığımı söylerim.", score: -30, correct: false },
        { text: "Yardım edenlere teşekkür eder, başarıyı onlarla paylaşırım.", score: 50, correct: true },
        { text: "Yardım edenleri küçümserim.", score: -50, correct: false },
        { text: "Yardım edenleri görmezden gelirim.", score: -20, correct: false }
      ]
    },
    { topic: "Tevazu", text: "Sana 'Sınıfın en iyisi' dediler. Nasıl tepki verirsin?", icon: "👑",
      options: [
        { text: "Hemen herkese meydan okurum.", score: -30, correct: false },
        { text: "Teşekkür eder, herkesin bir alanda iyi olduğunu söylerim.", score: 50, correct: true },
        { text: "Gururlanır, kimseyle konuşmam.", score: -10, correct: false },
        { text: "Bunun yalan olduğunu söylerim.", score: 0, correct: false }
      ]
    },
    { topic: "Tevazu", text: "Yeni biriyle tanıştın. Kendini nasıl tanıtırsın?", icon: "👤",
      options: [
        { text: "Sadece başarılarımdan bahsederim.", score: -20, correct: false },
        { text: "Sıradan bir dille, basitçe kendimi tanıtırım.", score: 50, correct: true },
        { text: "Tanıtımımı çok abartırım.", score: -40, correct: false },
        { text: "Onu küçümserim.", score: -50, correct: false }
      ]
    },
    { topic: "Tevazu", text: "Birisi senin için bir hata yaptı. Ne yaparsın?", icon: "🔧",
      options: [
        { text: "Hatasından dolayı onu herkese şikayet ederim.", score: -40, correct: false },
        { text: "Sakin kalır, hatanın düzeltilebileceğini söylerim.", score: 50, correct: true },
        { text: "Onunla bir daha konuşmam.", score: -20, correct: false },
        { text: "Ona bağırırım.", score: -30, correct: false }
      ]
    },
    { topic: "Tevazu", text: "Bir tartışmada haklı olduğunu kanıtladın.", icon: "✅",
      options: [
        { text: "Haklı olduğumu sürekli tekrarlarım.", score: -20, correct: false },
        { text: "Haklı olduğumu gösterir, karşındakini utandırmamaya çalışırım.", score: 50, correct: true },
        { text: "Karşımdakini küçümserim.", score: -40, correct: false },
        { text: "Gülerim.", score: -30, correct: false }
      ]
    },

    // ÇALIŞKANLIK (10 SORU)
    { topic: "Çalışkanlık", text: "Ödevin çok zor ve uzun. Ne yaparsın?", icon: "📚",
      options: [
        { text: "Hemen pes eder, ödevi yapmam.", score: -40, correct: false },
        { text: "Zor olsa da sabırla parçalara ayırıp bitirmeye çalışırım.", score: 50, correct: true },
        { text: "Ağlarım.", score: -10, correct: false },
        { text: "Sadece kolay kısımlarını yaparım.", score: -20, correct: false }
      ]
    },
    { topic: "Çalışkanlık", text: "Oyun oynamak yerine ders çalışmak zorundasın.", icon: "🎮",
      options: [
        { text: "Aileme yalan söyler, gizlice oyun oynarım.", score: -40, correct: false },
        { text: "Önce dersimi bitirir, sonra oyun oynamayı hak ederim.", score: 50, correct: true },
        { text: "Ders çalışırken mola vermem.", score: 10, correct: false },
        { text: "Ders çalışmayı ertelerim.", score: -30, correct: false }
      ]
    },
    { topic: "Çalışkanlık", text: "Yataktan kalkmakta zorlandın ve uykun geliyor.", icon: "😴",
      options: [
        { text: "Okula gitmem.", score: -50, correct: false },
        { text: "Zorlansam da kalkar, güne başlarım.", score: 50, correct: true },
        { text: "Geri uyurum.", score: -40, correct: false },
        { text: "Okul servisini kaçırırım.", score: -30, correct: false }
      ]
    },
    { topic: "Çalışkanlık", text: "Ev işlerine yardım etmen gerekiyor ama canın istemiyor.", icon: "🧹",
      options: [
        { text: "Görmezden gelirim.", score: -30, correct: false },
        { text: "Sorumluluğumu hatırlar, yaparım.", score: 50, correct: true },
        { text: "Sadece izlerim.", score: -20, correct: false },
        { text: "Kardeşimden yapmasını isterim.", score: -10, correct: false }
      ]
    },
    { topic: "Çalışkanlık", text: "Bir projede lider sensin.", icon: "👑",
      options: [
        { text: "Tüm işi başkalarına yaptırırım.", score: -40, correct: false },
        { text: "Örnek olur, herkesle çalışır, işleri denetlerim.", score: 50, correct: true },
        { text: "Sadece emir veririm.", score: -20, correct: false },
        { text: "İşleri erteleyip son güne bırakırım.", score: -30, correct: false }
      ]
    },
    { topic: "Çalışkanlık", text: "Bir hobinde (müzik, resim) ilerlemek istiyorsun.", icon: "🎻",
      options: [
        { text: "Sadece canım isteyince çalışırım.", score: -10, correct: false },
        { text: "Düzenli olarak pratik yapar, kendimi geliştiririm.", score: 50, correct: true },
        { text: "Hemen mükemmel olmayınca bırakırım.", score: -30, correct: false },
        { text: "Başkalarının çalışmasını beklerim.", score: -20, correct: false }
      ]
    },
    { topic: "Çalışkanlık", text: "Sınavdan düşük not aldın.", icon: "📉",
      options: [
        { text: "Okumayı/öğrenmeyi bırakırım.", score: -50, correct: false },
        { text: "Hatamı kabul eder, daha çok çalışmaya söz veririm.", score: 50, correct: true },
        { text: "Öğretmeni suçlarım.", score: -30, correct: false },
        { text: "Sınavın kolay olduğunu söylerim.", score: -10, correct: false }
      ]
    },
    { topic: "Çalışkanlık", text: "Bir kitap okuyorsun ama sıkıldın.", icon: "📖",
      options: [
        { text: "Hemen bırakırım.", score: -20, correct: false },
        { text: "Zorlansam da bitirmeye kararlı olurum.", score: 50, correct: true },
        { text: "Kitabı saklarım.", score: -10, correct: false },
        { text: "Kitap okumaktan kaçınırım.", score: -30, correct: false }
      ]
    },
    { topic: "Çalışkanlık", text: "Okulda boş dersin var. Ne yaparsın?", icon: "⏰",
      options: [
        { text: "Arkadaşlarımla gürültü yaparım.", score: -30, correct: false },
        { text: "Sessizce tekrar yapar veya bir sonraki derse hazırlanırım.", score: 50, correct: true },
        { text: "Uyurum.", score: -10, correct: false },
        { text: "Öğretmene şikayet ederim.", score: -5, correct: false }
      ]
    },
    { topic: "Çalışkanlık", text: "Başka birinin işini yapması için onu zorluyorsun.", icon: " coercing",
      options: [
        { text: "Onun işini zorla yaptırırım.", score: -50, correct: false },
        { text: "Kendi işimi yaparım ve başkasına yardım etmeyi teklif ederim.", score: 50, correct: true },
        { text: "Onu küçümserim.", score: -40, correct: false },
        { text: "Onun işini yapmasını beklerim.", score: -20, correct: false }
      ]
    },
    
    // TASARRUF (10 SORU)
    { topic: "Tasarruf", text: "Odadan çıkarken ışığı açık bıraktın. Ne yaparsın?", icon: "💡",
      options: [
        { text: "Görmezden gelirim.", score: -20, correct: false },
        { text: "Geri döner, ışığı kapatırım.", score: 50, correct: true },
        { text: "Anneme kapattırırım.", score: -10, correct: false },
        { text: "Kardeşimden kapattırmasını isterim.", score: -5, correct: false }
      ]
    },
    { topic: "Tasarruf", text: "Dişlerini fırçalarken su akmaya devam ediyor.", icon: "🚿",
      options: [
        { text: "Su akmaya devam ederken fırçalamaya devam ederim.", score: -40, correct: false },
        { text: "Suyu sadece ihtiyacım varken açıp kapatırım.", score: 50, correct: true },
        { text: "Suyun parasını annem ödüyor derim.", score: -30, correct: false },
        { text: "Sadece biraz kapatırım.", score: -10, correct: false }
      ]
    },
    { topic: "Tasarruf", text: "Kumbaranda para biriktiriyorsun ama çok istediğin bir oyuncak çıktı.", icon: "💰",
      options: [
        { text: "Hemen kumbarayı kırar, oyuncağı alırım.", score: -30, correct: false },
        { text: "Sabırla biriktirmeye devam eder, oyuncağı sonra alırım.", score: 50, correct: true },
        { text: "Ağlayarak ailemden almasını isterim.", score: -10, correct: false },
        { text: "Sadece yarısını harcarım.", score: -20, correct: false }
      ]
    },
    { topic: "Tasarruf", text: "Okulda yiyecek artığı bıraktın.", icon: "🍎",
      options: [
        { text: "Çöpe atarım.", score: -20, correct: false },
        { text: "Başka zaman yemek için saklamaya çalışırım.", score: 50, correct: true },
        { text: "Sadece suyu içerim.", score: -10, correct: false },
        { text: "Yemeği yere atarım.", score: -40, correct: false }
      ]
    },
    { topic: "Tasarruf", text: "Evin ısınma masrafı çok yüksek. Ne yaparsın?", icon: "🔥",
      options: [
        { text: "Pencereleri açarım.", score: -50, correct: false },
        { text: "Daha kalın giyinir, gereksiz yere kalorifer açmam.", score: 50, correct: true },
        { text: "Sadece kendi odamı ısıtırım.", score: -10, correct: false },
        { text: "Ailemden daha çok ısıtmasını isterim.", score: -20, correct: false }
      ]
    },
    { topic: "Tasarruf", text: "Telefonunda gereksiz uygulamalar var.", icon: "📱",
      options: [
        { text: "Hepsini silerim.", score: 10, correct: false },
        { text: "İhtiyacım olmayanları siler, şarj ve veri tasarrufu yaparım.", score: 50, correct: true },
        { text: "Hepsini tutarım.", score: -10, correct: false },
        { text: "Sürekli yeni uygulama indiririm.", score: -20, correct: false }
      ]
    },
    { topic: "Tasarruf", text: "Ailen sana yeni kıyafetler almak istiyor (Eskilerin sağlam).", icon: "👕",
      options: [
        { text: "Hemen yeni ve pahalı kıyafetler seçerim.", score: -30, correct: false },
        { text: "Eskilerin hala iyi olduğunu, yenisine gerek olmadığını söylerim.", score: 50, correct: true },
        { text: "Eskileri atar, yenileri alırım.", score: -40, correct: false },
        { text: "Sadece bir tane yeni kıyafet alırım.", score: 10, correct: false }
      ]
    },
    { topic: "Tasarruf", text: "Okul eşyaların yıprandı. Ne yaparsın?", icon: "🎒",
      options: [
        { text: "Hemen yenilerini isterim.", score: -20, correct: false },
        { text: "Onları tamir etmeye çalışır, gerekirse yenisini isterim.", score: 50, correct: true },
        { text: "Başkalarının eşyalarını kullanırım.", score: -40, correct: false },
        { text: "Eskileri atarım.", score: -30, correct: false }
      ]
    },
    { topic: "Tasarruf", text: "Su içeceksin ama bardağını bulamadın.", icon: "🥤",
      options: [
        { text: "Yeni bir bardak kirletirim.", score: -20, correct: false },
        { text: "Eski bardağımı arar veya temizlerim.", score: 50, correct: true },
        { text: "Su içmekten vazgeçerim.", score: -5, correct: false },
        { text: "Kardeşimin bardağını kirletirim.", score: -10, correct: false }
      ]
    },
    { topic: "Tasarruf", text: "Ailenin fatura ödemekte zorlandığını gördün.", icon: "🧾",
      options: [
        { text: "Gereksiz yere elektriği harcarım.", score: -50, correct: false },
        { text: "Gereksiz harcamaları en aza indirmeye çalışırım.", score: 50, correct: true },
        { text: "Bu durumu arkadaşlarıma anlatırım.", score: -20, correct: false },
        { text: "Evden kaçarım.", score: -40, correct: false }
      ]
    }
];
