# 🌟 Aile Değerleri — Mobil Eğitim Uygulaması

> Çocuklara aile değerlerini oyunlaştırılmış aktiviteler, testler ve günlük görevler aracılığıyla öğreten interaktif bir React Native (Expo) uygulaması.

---

## 📱 Uygulama Hakkında

**Aile Değerleri**, 6-17 yaş arası çocukların; dürüstlük, saygı, sevgi, sorumluluk gibi temel insani ve aile değerlerini eğlenceli bir şekilde keşfetmesine yardımcı olan mobil bir eğitim platformudur.

Her bir değer için:
- 📺 **Video Ders** — Konuyu görsel olarak öğren
- 📝 **Testtixs Macerası** — 10 soruluk interaktif test
- 🎈 **Balon Avcısı** — Doğru kavramları yakala, yanlışlardan kaç
- 🧠 **Büyük Hafıza Oyunu** — Kartları eşleştir, beynini çalıştır
- 🌟 **Günlük Görevler** — 3 farklı zorluk seviyesinde gerçek hayat aktiviteleri

---

## 🎮 Özellikler

| Özellik | Açıklama |
|---|---|
| 👾 **Kahraman Profilleri** | Birden fazla çocuk için ayrı profil oluşturma |
| ⭐ **Seviye & XP Sistemi** | Görev tamamladıkça puan kazan, seviyeleri aşalım |
| 🏅 **Rozet Koleksiyonu** | Her değer için özel nişan kazan |
| 💾 **Kalıcı Kayıt** | AsyncStorage ile tüm veriler cihaza kaydedilir |
| 🏡 **Alt Menü Navigasyonu** | Ana Sayfa, Rozetler, Profil sekmeleri |

---

## 🛠 Teknoloji Yığını

- **React Native** (Expo SDK 54)
- **TypeScript**
- **React Navigation** (Native Stack + Bottom Tabs)
- **AsyncStorage** — Kalıcı yerel veri saklama
- **expo-linear-gradient** — Gradient tasarım bileşenleri
- **Context API** — Global durum yönetimi

---

## 📂 Proje Yapısı

```
aile-degerleri/
├── App.tsx                          # Ana giriş noktası
├── src/
│   ├── context/
│   │   └── GameContext.tsx          # Global state (profil, puan, rozet)
│   ├── data/
│   │   ├── values.ts                # 15 değer verisi (görevler, alıntılar, videolar)
│   │   └── scenarios.ts             # Testtixs oyunu soruları (160+ soru)
│   ├── navigation/
│   │   └── AppNavigator.tsx         # Stack + Tab navigasyon yapısı
│   ├── components/
│   │   ├── CustomButton.tsx         # Tekrar kullanılabilir buton
│   │   ├── ValueCard.tsx            # Değer kartı bileşeni
│   │   └── ProgressBar.tsx          # XP ilerleme çubuğu
│   └── screens/
│       ├── HomeScreen.tsx           # Ana sayfa (değerler ızgarası)
│       ├── ProfileScreen.tsx        # Kahraman oluştur / seç
│       ├── BadgesScreen.tsx         # Rozet koleksiyonu
│       ├── TopicDetailScreen.tsx    # Değer detay ve aktivite menüsü
│       ├── ScenarioGameScreen.tsx   # Testtixs soru-cevap oyunu
│       ├── MemoryGameScreen.tsx     # Kart eşleştirme hafıza oyunu
│       └── BalloonGameScreen.tsx    # Balon avcısı oyunu
```

---

## 🚀 Kurulum & Çalıştırma

```bash
# Bağımlılıkları yükle
npm install

# Web tarayıcısında çalıştır (Chrome)
npx expo start --web

# Android/iOS için QR kod ile çalıştır
npx expo start
```

> Telefonunuzda **Expo Go** uygulaması ile QR kodu okutarak uygulamayı anında test edebilirsiniz.

---

## 📚 İçerilen Değerler (15 Adet)

Dürüstlük • Saygı • Sevgi • Sorumluluk • Yardımseverlik  
Adalet • Sabır • Çalışkanlık • Empati • Cesaret  
Şükran • Paylaşma • Hoşgörü • Doğa Sevgisi • Vatanseverlik

---

## 📄 Lisans

MIT © 2024 — Aile Değerleri Projesi
