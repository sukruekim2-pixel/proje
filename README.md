EcoCampus - Sürdürülebilir Kampüs Pazaryeri
EcoCampus, üniversite öğrencilerinin kullanmadıkları ders materyallerini, kitaplarını veya eşyalarını satabilecekleri ya da ihtiyaç sahiplerine ücretsiz bağışlayabilecekleri bir platformdur. Bu proje, döngüsel ekonomi ve öğrenci dayanışması temasıyla geliştirilmiş bir Fullstack uygulamasıdır.

Proje Mimarisi
Proje, gereksinimler doğrultusunda 3-katmanlı mimari (Backend API, Web Dashboard ve Mobil Uygulama) ile inşa edilmiştir:


Backend: Node.js ve Express.js kullanılarak MVC yapısında geliştirilmiştir.
Web: React (Vite) kullanılarak ilan yönetim paneli olarak kurgulanmıştır.
Mobil: React Native (Expo) ile son kullanıcı vitrini olarak tasarlanmıştır.
Veritabanı: PostgreSQL ile ilişkisel veri yapısı sağlanmıştır.


Teknolojiler

Sunucu: Node.js, Express.js, JWT, Bcrypt.
Veritabanı: PostgreSQL. 
Web: React, React Router.
Mobil: React Native, Expo.
Kurulum ve Çalıştırma
1. Veritabanı Hazırlığı
PostgreSQL üzerinde users, categories ve products tablolarını raporunuzda belirtilen şemaya uygun şekilde oluşturun.

2. Backend Kurulumu
Bash

cd backend
npm install
.env dosyasını oluşturun ve bilgileri girin:

Kod snippet'i

DATABASE_URL=postgres://kullanici:sifre@localhost:5432/veritabani_adi
JWT_SECRET=gizli_anahtar_buraya
Sunucuyu başlatın:

Bash

npm start
3. Web Dashboard Kurulumu
Bash

cd web
npm install
npm start
4. Mobil Uygulama Kurulumu
Bash

cd mobile
npm install
npx expo start
Fonksiyonel Özellikler

Kimlik Doğrulama: Kayıt olma ve JWT tabanlı giriş yapma süreçleri.
Ürün Listeleme: Tüm kullanıcıların ürünleri görebildiği dinamik vitrin.
İlan Verme: Başlık, fiyat (0 TL ise Bağış etiketi) ve kategori ile ilan oluşturma.
Yönetim Paneli: Web üzerinden kendi ilanlarını güncelleme ve silme.# proje
