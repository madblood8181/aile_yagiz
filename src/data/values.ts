export interface Task {
  easy: string;
  medium: string;
  hard: string;
}

export interface ValueItem {
  key: string;
  icon: string;
  video: string;
  tasks: Task;
  quote: string;
  concepts: string[];
  bad_concepts: string[];
}

export const VALUES: ValueItem[] = [
  {key:"Sevgi", icon:"❤️", video:"https://www.youtube.com/embed/Jk_3qTqW1M8", 
    tasks: {easy: "Bir aile üyene sarıl ve 'Seni seviyorum' de.", medium: "Ailen için küçük, el yapımı bir sevgi kartı hazırla.", hard: "Tüm gün şikayet etmeden herkese güleryüzle davran."},
    quote:"Sevgi her kapıyı açar.", concepts:["Şefkat","Kucaklama","Özen gösterme","Yardım"], bad_concepts:["Kıskançlık","Vurma","Küsme","İlgisizlik"]},
  
  {key:"Dostluk", icon:"🤝", video:"https://www.youtube.com/embed/Xj-0w21hX4w", 
    tasks: {easy: "Bir arkadaşına halini hatrını soran bir mesaj at.", medium: "Bir arkadaşınla oyuncağını veya yiyeceğini paylaş.", hard: "Küs olduğun veya az konuştuğun biriyle barışmak için ilk adımı at."},
    quote:"Gerçek dost zor zamanda belli olur.", concepts:["Paylaşma","Sır tutma","Omuz verme","Sadakat"], bad_concepts:["İhanet","Alay etme","Yalan söyleme","Kavga"]},
  
  {key:"Yardımseverlik", icon:"🤲", video:"https://www.youtube.com/embed/L3s-15f-D9U", 
    tasks: {easy: "Yemek masasından bir tabağı kaldırmaya yardım et.", medium: "Odanı kimse söylemeden topla.", hard: "Bir gün boyunca evdeki herkese 'Sana nasıl yardım edebilirim?' diye sor ve yap."},
    quote:"İyilik yap, denize at.", concepts:["Destekleme","Gönüllülük","Paylaşma","Cömertlik"], bad_concepts:["Bencillik","Görmezden gelme","Tembellik","Kayıtsızlık"]},
  
  {key:"Dürüstlük", icon:"✨", video:"https://www.youtube.com/embed/0k4mR_D-1kY", 
    tasks: {easy: "Bugün hiç yalan söyleme.", medium: "Yaptığın bir hatayı ailene dürüstçe itiraf et.", hard: "Zor durumda kalsan bile doğruyu söylemeyi seçtiğin bir anı günlüğüne yaz."},
    quote:"Doğruluk en büyük hazinedir.", concepts:["Gerçeği söyleme","Sözünü tutma","Şeffaflık","Güvenilirlik"], bad_concepts:["Yalan","Gizleme","Hile","Sözünden dönme"]},
  
  {key:"Saygı", icon:"🙌", video:"https://www.youtube.com/embed/z1g5aB41y9I", 
    tasks: {easy: "Söz kesme.", medium: "Büyüklerine 'Siz' diye hitap etmeye dikkat et.", hard: "Farklı düşünen birini yargılamadan sonuna kadar dinle."},
    quote:"Saygı, sevginin anahtarıdır.", concepts:["Dinleme","Nazik olma","Hoşgörü","Selamlama"], bad_concepts:["Alay etme","Hakaret","Kaba konuşma","Küçümseme"]},

  {key:"Adalet", icon:"⚖️", video:"https://www.youtube.com/embed/wKzVdK1k7w0", 
    tasks: {easy: "Bir yiyeceği kardeşinle tam eşit bölüş.", medium: "Oyun oynarken hile yapmadan kurallara uy.", hard: "Haksızlığa uğrayan bir arkadaşını nazikçe savun."},
    quote:"Adalet mülkün temelidir.", concepts:["Eşitlik","Tarafsızlık","Dürüstlük","Hakkaniyet"], bad_concepts:["Haksızlık","Kayrırma","Kopya","Ayrımcılık"]},

  {key:"Aile", icon:"🏡", video:"https://www.youtube.com/embed/example", 
    tasks: {easy: "Akşam yemeğinde ailenle sohbet et.", medium: "Telefonu bırakıp ailenle 30 dk oyun oyna.", hard: "Aile büyüklerinden birini (dede/anneanne) arayıp hatrını sor."},
    quote:"Aile, en büyük zenginliğimizdir.", concepts:["Birlik","Sohbet","Yardımlaşma","Dayanışma"], bad_concepts:["Kavga","Yalnızlık","İletişimsizlik","Sorumsuzluk"]},

  {key:"Özgürlük", icon:"🕊️", video:"https://www.youtube.com/embed/example", 
    tasks: {easy: "Bugün ne giyeceğine kendin karar ver.", medium: "Kendi başına bir kitap seç ve 10 sayfa oku.", hard: "Aldığın bir kararın sonucunu (iyi veya kötü) kabullen."},
    quote:"Özgürlük, sorumlulukla başlar.", concepts:["Karar","Sorumluluk","Bağımsızlık","Seçim"], bad_concepts:["Bağımlılık","İtaatsizlik","Baskı","Kısıtlama"]},

  {key:"Vatanseverlik", icon:"🇹🇷", video:"https://www.youtube.com/embed/example", 
    tasks: {easy: "İstiklal Marşı'nı güzelce oku.", medium: "Yerde gördüğün bir çöpü alıp çöpe at.", hard: "Ülkemizin bir şehrini araştır ve ailene anlat."},
    quote:"Vatan sevgisi imandan gelir.", concepts:["Koruma","Temizlik","Saygı","Birlik"], bad_concepts:["Kirletme","Zarar verme","İhanet","Umursamama"]},

  {key:"Sabır", icon:"⏳", video:"https://www.youtube.com/embed/example", 
    tasks: {easy: "İstediğin bir şey için 5 dakika bekle.", medium: "Sıranı beklemen gereken bir yerde şikayet etme.", hard: "Zor bir bulmacayı veya ödevi sinirlenmeden bitir."},
    quote:"Sabır acıdır ama meyvesi tatlıdır.", concepts:["Bekleme","Sakinlik","Tahammül","Azim"], bad_concepts:["Acelecilik","Öfke","Tepki","Sinir"]},

  {key:"Empati", icon:"🧠", video:"https://www.youtube.com/embed/example", 
    tasks: {easy: "Üzgün görünen birine 'Nasılsın?' de.", medium: "Kardeşinin/arkadaşının yerine kendini koyarak düşün.", hard: "Birinin hislerini anlamaya çalış ve ona destek ol."},
    quote:"Kendini başkasının yerine koy.", concepts:["Anlama","Duygu","Destek","Hassasiyet"], bad_concepts:["Umursamama","Alay","Yargılama","Dikkatsizlik"]},

  {key:"Cesaret", icon:"🦁", video:"https://www.youtube.com/embed/example", 
    tasks: {easy: "Karanlık bir odaya girip ışığı aç.", medium: "Sınıfta veya evde parmak kaldırıp fikrini söyle.", hard: "Yapmaktan çekindiğin (iyi) bir şeyi dene."},
    quote:"Korkuya rağmen adım atmaktır.", concepts:["Girişim","Güven","Korkusuzluk","Özgüven"], bad_concepts:["Korkaklık","Kaçma","Çekingenlik","Gizlenme"]},

  {key:"Tevazu", icon:"🌱", video:"https://www.youtube.com/embed/example", 
    tasks: {easy: "Bugün kendini övmekten kaçın.", medium: "Sana iltifat edildiğinde sadece 'Teşekkür ederim' de.", hard: "Başarını başkalarının yardımıyla kazandığını kabul et."},
    quote:"Mütevazılık yüceltir.", concepts:["Sadelik","Alçakgönüllülük","Şükran","Dengeli"], bad_concepts:["Kibir","Övünme","Büyüklük taslama","Gurur"]},

  {key:"Çalışkanlık", icon:"🐜", video:"https://www.youtube.com/embed/example", 
    tasks: {easy: "Yatağını topla.", medium: "Ödevlerini zamanında bitir.", hard: "Ekstra bir konu çalış veya kitap oku."},
    quote:"İşleyen demir ışıldar.", concepts:["Gayret","Çaba","Sorumluluk","Erken Başlama"], bad_concepts:["Tembellik","Erteleme","Üşengeçlik","Kaçınma"]},

  {key:"Tasarruf", icon:"💡", video:"https://www.youtube.com/embed/example", 
    tasks: {easy: "Odadan çıkarken ışığı kapat.", medium: "Diş fırçalarken suyu kapat.", hard: "Kumbarana para at ve gereksiz bir isteğinden vazgeç."},
    quote:"Damlaya damlaya göl olur.", concepts:["Biriktirme","Dikkat","İhtiyat","Ölçülü"], bad_concepts:["İsraf","Savurganlık","Dikkatsizlik","Harcama"]}
];
