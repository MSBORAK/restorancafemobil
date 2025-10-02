# 🍽️ RestoranCafe - Restoran Yönetim Uygulaması

Modern ve kullanıcı dostu bir restoran/cafe yönetim sistemi. Müşterilerin yakındaki restoranları keşfetmesine, masa rezervasyonu yapmasına, menüden sipariş vermesine ve siparişlerini takip etmesine olanak tanır.

## ✨ Özellikler

### 🔐 Kullanıcı Yönetimi
- **Login/Register**: Email/Telefon + şifre ile giriş
- **Sosyal Medya Girişi**: Google ve Apple ile hızlı giriş
- **Profil Yönetimi**: Kullanıcı bilgileri ve tercihler

### 🏠 Ana Sayfa
- **Son Siparişler**: Geçmiş siparişlerin hızlı görünümü
- **Hızlı İşlemler**: Restoran keşfi, sipariş takibi, favoriler
- **Navigasyon**: Harita, profil ve sipariş erişimi

### 🗺️ Restoran Keşfi
- **Harita Görünümü**: Yakındaki restoranları haritada görme
- **Liste Görünümü**: Restoran listesi ve detayları
- **Filtreleme**: Kategori ve mesafeye göre filtreleme
- **Restoran Bilgileri**: Puan, mesafe, açık/kapalı durumu, masa uygunluğu

### 🪑 Masa Yönetimi
- **Görsel Masa Planı**: Restoranın masa düzenini görme
- **Rezervasyon**: Masa seçimi ve rezervasyon yapma
- **Durum Takibi**: Boş/dolu masa durumları
- **Tarih/Saat Seçimi**: Rezervasyon zamanı belirleme

### 📋 Menü ve Sipariş
- **Kategorili Menü**: Yemek, içecek, tatlı kategorileri
- **Ürün Detayları**: Fotoğraf, fiyat, açıklama, hazırlanma süresi
- **Sepet Yönetimi**: Ürün ekleme/çıkarma, miktar ayarlama
- **Özel Notlar**: Sipariş için özel istekler

### 💳 Ödeme Sistemi
- **Çoklu Ödeme**: Kredi kartı, Apple Pay, Google Pay
- **Güvenli Ödeme**: Stripe/iyzico entegrasyonu
- **Fiyat Detayları**: Ara toplam, servis ücreti, toplam

### 📱 Sipariş Takibi
- **Gerçek Zamanlı Durum**: Hazırlanıyor → Hazır → Teslim
- **Zaman Tahmini**: Kalan süre gösterimi
- **Bildirimler**: Push notification desteği
- **Değerlendirme**: Sipariş sonrası puanlama

### 👤 Profil ve Ayarlar
- **Kullanıcı Bilgileri**: Ad, email, telefon düzenleme
- **Ödeme Yöntemleri**: Kayıtlı kartları yönetme
- **Tercihler**: Bildirim, konum izinleri
- **Geçmiş**: Sipariş geçmişi ve favoriler

## 🎨 Tasarım Sistemi

### Renk Paleti
- **Ana Renk**: 🟣 Mor (#8B5CF6) - Marka rengi
- **İkincil Renk**: 🟢 Yeşil (#10B981) - Onay/masa uygun
- **Uyarı Rengi**: 🔴 Kırmızı (#EF4444) - Masa dolu/hata

### UI Prensipleri
- **Modern & Minimalist**: Apple tarzı, beyaz ağırlıklı tasarım
- **Pastel Renkler**: Yumuşak ve göze hoş gelen renkler
- **Tutarlı İkonlar**: Ionicons kütüphanesi kullanımı
- **Responsive**: Farklı ekran boyutlarına uyumlu

## 🛠️ Teknoloji Stack

### Frontend
- **React Native**: Cross-platform mobil uygulama
- **Expo**: Geliştirme ve dağıtım platformu
- **TypeScript**: Tip güvenli kod yazımı
- **React Navigation**: Ekran yönlendirme

### UI Kütüphaneleri
- **Expo Vector Icons**: İkon kütüphanesi
- **Expo Linear Gradient**: Gradyan efektleri
- **React Native Safe Area Context**: Güvenli alan yönetimi
- **React Native Gesture Handler**: Dokunma etkileşimleri

### Özellikler
- **Expo Location**: Konum servisleri
- **Expo Notifications**: Push bildirimleri
- **Expo Camera**: Kamera erişimi
- **Expo Barcode Scanner**: QR kod okuma
- **React Native Maps**: Harita entegrasyonu

## 📱 Ekran Yapısı

### 1. Login/Register Ekranı
- Email/Telefon + şifre girişi
- Google/Apple sosyal medya girişi
- Kayıt olma formu
- Şifre sıfırlama

### 2. Ana Sayfa
- Son siparişler listesi
- Hızlı işlem butonları
- Alt navigasyon menüsü
- Profil erişimi

### 3. Restoran Listesi
- Harita ve liste görünümü
- Arama ve filtreleme
- Restoran kartları
- Mesafe ve puan bilgisi

### 4. Masa Seçimi
- Görsel masa planı
- Tarih/saat seçimi
- Rezervasyon onayı
- Masa durumu göstergeleri

### 5. Menü Ekranı
- Kategorili ürün listesi
- Ürün detayları
- Sepet yönetimi
- Sipariş notları

### 6. Sepet ve Ödeme
- Sipariş özeti
- Ödeme yöntemi seçimi
- Fiyat hesaplaması
- Sipariş onayı

### 7. Sipariş Takibi
- Gerçek zamanlı durum
- Adım adım takip
- Zaman tahmini
- Değerlendirme sistemi

### 8. Profil Ekranı
- Kullanıcı bilgileri
- Ödeme yöntemleri
- Tercihler ve ayarlar
- Geçmiş siparişler

## 🚀 Kurulum

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn
- Expo CLI
- iOS Simulator veya Android Emulator

### Adımlar

1. **Projeyi klonlayın**
   ```bash
   git clone <repository-url>
   cd restorancafe
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   ```

3. **Expo CLI'yi yükleyin** (eğer yoksa)
   ```bash
   npm install -g @expo/cli
   ```

4. **Uygulamayı başlatın**
   ```bash
   npm start
   ```

5. **Platform seçin**
   - iOS için: `i` tuşuna basın
   - Android için: `a` tuşuna basın
   - Web için: `w` tuşuna basın

## 📦 Proje Yapısı

```
restorancafe/
├── App.tsx                 # Ana uygulama dosyası
├── app.json               # Expo konfigürasyonu
├── package.json           # Bağımlılıklar
├── src/
│   ├── components/        # Ortak UI bileşenleri
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Card.tsx
│   ├── constants/         # Sabitler ve tema
│   │   └── Colors.ts
│   └── screens/          # Uygulama ekranları
│       ├── LoginScreen.tsx
│       ├── HomeScreen.tsx
│       ├── RestaurantScreen.tsx
│       ├── TableSelectScreen.tsx
│       ├── MenuScreen.tsx
│       ├── CartScreen.tsx
│       ├── OrderTrackScreen.tsx
│       └── ProfileScreen.tsx
└── README.md
```

## 🔧 Geliştirme Notları

### Özellik Durumu
- ✅ **Tamamlanan**: Tüm temel ekranlar ve navigasyon
- 🔄 **Geliştirilmesi Gereken**: API entegrasyonu, gerçek veri
- 📋 **Gelecek Özellikler**: Push bildirimleri, harita entegrasyonu

### API Entegrasyonu
Uygulama şu anda mock verilerle çalışmaktadır. Gerçek kullanım için:
- Backend API'leri entegre edilmeli
- Kullanıcı kimlik doğrulama sistemi kurulmalı
- Ödeme sistemi (Stripe/iyzico) entegre edilmeli
- Push bildirim servisi kurulmalı

### Performans Optimizasyonu
- Lazy loading implementasyonu
- Image caching
- State management (Redux/Context API)
- Memory leak kontrolü

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit yapın (`git commit -m 'Add some AmazingFeature'`)
4. Push yapın (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## 📞 İletişim

Proje hakkında sorularınız için:
- Email: [email@example.com]
- GitHub: [@username]

---

**Not**: Bu uygulama geliştirme amaçlıdır ve ticari kullanım için ek geliştirmeler gerektirebilir.
