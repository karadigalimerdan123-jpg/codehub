export interface Lesson {
  id: number;
  title: string;
  category: string;
  difficulty: 'Başlangıç' | 'Orta' | 'İleri';
  duration: string;
  description: string;
  isPlus?: boolean;
}

// Ücretsiz dersler (1-200)
const freeLessons: Lesson[] = [
  // Arduino Dersleri (1-60)
  { id: 1, title: "Arduino Nedir? İlk Adımlar", category: "Arduino", difficulty: "Başlangıç", duration: "15 dk", description: "Arduino platformuna giriş, kurulum ve ilk projenizi yapın." },
  { id: 2, title: "LED Yakma - Blink Projesi", category: "Arduino", difficulty: "Başlangıç", duration: "20 dk", description: "İlk LED'inizi Arduino ile yakın ve söndürün." },
  { id: 3, title: "Buton ile LED Kontrolü", category: "Arduino", difficulty: "Başlangıç", duration: "25 dk", description: "Buton kullanarak LED'i kontrol etmeyi öğrenin." },
  { id: 4, title: "RGB LED Kullanımı", category: "Arduino", difficulty: "Başlangıç", duration: "30 dk", description: "RGB LED ile farklı renkler oluşturun." },
  { id: 5, title: "Potansiyometre Okuma", category: "Arduino", difficulty: "Başlangıç", duration: "20 dk", description: "Analog giriş ile potansiyometre değerlerini okuyun." },
  { id: 6, title: "LDR ile Işık Sensörü", category: "Arduino", difficulty: "Başlangıç", duration: "25 dk", description: "Işık sensörü kullanarak ortam ışığını ölçün." },
  { id: 7, title: "Buzzer ile Ses Çıkarma", category: "Arduino", difficulty: "Başlangıç", duration: "20 dk", description: "Piezo buzzer ile melodiler çalın." },
  { id: 8, title: "7 Segment Display", category: "Arduino", difficulty: "Orta", duration: "35 dk", description: "7 segment display ile sayıları gösterin." },
  { id: 9, title: "LCD Ekran Kullanımı", category: "Arduino", difficulty: "Orta", duration: "40 dk", description: "16x2 LCD ekran ile metin gösterimi." },
  { id: 10, title: "Servo Motor Kontrolü", category: "Arduino", difficulty: "Orta", duration: "30 dk", description: "Servo motorları programlayarak hareket ettirin." },
  { id: 11, title: "DC Motor Sürme", category: "Arduino", difficulty: "Orta", duration: "35 dk", description: "L298N motor sürücü ile DC motor kontrolü." },
  { id: 12, title: "Step Motor Kullanımı", category: "Arduino", difficulty: "Orta", duration: "40 dk", description: "Step motor ile hassas hareket kontrolü." },
  { id: 13, title: "Ultrasonik Sensör (HC-SR04)", category: "Arduino", difficulty: "Orta", duration: "30 dk", description: "Mesafe ölçümü için ultrasonik sensör kullanımı." },
  { id: 14, title: "PIR Hareket Sensörü", category: "Arduino", difficulty: "Orta", duration: "25 dk", description: "Hareket algılama sistemi kurun." },
  { id: 15, title: "Sıcaklık Sensörü (DHT11)", category: "Arduino", difficulty: "Orta", duration: "30 dk", description: "Sıcaklık ve nem ölçümü yapın." },
  { id: 16, title: "DHT22 ile Hassas Ölçüm", category: "Arduino", difficulty: "Orta", duration: "35 dk", description: "Daha hassas sıcaklık ve nem sensörü kullanımı." },
  { id: 17, title: "RTC Modülü ile Saat Yapımı", category: "Arduino", difficulty: "İleri", duration: "45 dk", description: "Gerçek zamanlı saat modülü ile dijital saat yapın." },
  { id: 18, title: "SD Kart Modülü Kullanımı", category: "Arduino", difficulty: "İleri", duration: "40 dk", description: "Verileri SD karta kaydedin ve okuyun." },
  { id: 19, title: "Bluetooth Modülü (HC-05)", category: "Arduino", difficulty: "İleri", duration: "45 dk", description: "Bluetooth ile kablosuz iletişim kurun." },
  { id: 20, title: "WiFi Modülü (ESP8266)", category: "Arduino", difficulty: "İleri", duration: "50 dk", description: "ESP8266 ile internet bağlantısı kurun." },
  { id: 21, title: "I2C Haberleşme Protokolü", category: "Arduino", difficulty: "İleri", duration: "40 dk", description: "I2C ile cihazlar arası iletişim kurun." },
  { id: 22, title: "SPI Haberleşme Protokolü", category: "Arduino", difficulty: "İleri", duration: "40 dk", description: "SPI protokolü ile hızlı veri transferi." },
  { id: 23, title: "Serial Monitor ve Debugging", category: "Arduino", difficulty: "Başlangıç", duration: "20 dk", description: "Hata ayıklama ve seri iletişim temelleri." },
  { id: 24, title: "PWM ile LED Parlaklığı", category: "Arduino", difficulty: "Başlangıç", duration: "20 dk", description: "PWM kullanarak LED parlaklığını ayarlayın." },
  { id: 25, title: "Matrix LED Display", category: "Arduino", difficulty: "Orta", duration: "35 dk", description: "8x8 LED matris ile animasyonlar yapın." },
  { id: 26, title: "Keypad ile Şifre Sistemi", category: "Arduino", difficulty: "Orta", duration: "40 dk", description: "Tuş takımı ile şifre korumalı sistem yapın." },
  { id: 27, title: "Relay Modülü Kontrolü", category: "Arduino", difficulty: "Orta", duration: "25 dk", description: "Yüksek voltajlı cihazları kontrol edin." },
  { id: 28, title: "Soil Moisture Sensörü", category: "Arduino", difficulty: "Başlangıç", duration: "20 dk", description: "Toprak nem sensörü ile bitki sulama sistemi." },
  { id: 29, title: "Flame Sensor (Alev Sensörü)", category: "Arduino", difficulty: "Başlangıç", duration: "20 dk", description: "Alev algılama sistemi kurun." },
  { id: 30, title: "Gas Sensörü (MQ-2)", category: "Arduino", difficulty: "Orta", duration: "30 dk", description: "Gaz kaçağı algılama sistemi." },
  { id: 31, title: "MP3 Player Modülü", category: "Arduino", difficulty: "İleri", duration: "45 dk", description: "Arduino ile MP3 çalar yapın." },
  { id: 32, title: "RFID ile Erişim Kontrolü", category: "Arduino", difficulty: "İleri", duration: "50 dk", description: "RFID kart okuyucu ile kapı kontrol sistemi." },
  { id: 33, title: "Gyro/Accel Sensörü (MPU6050)", category: "Arduino", difficulty: "İleri", duration: "45 dk", description: "İvmeölçer ve jiroskop kullanımı." },
  { id: 34, title: "OLED Display (SSD1306)", category: "Arduino", difficulty: "Orta", duration: "35 dk", description: "OLED ekran ile grafik gösterimi." },
  { id: 35, title: "Touch Sensor Kullanımı", category: "Arduino", difficulty: "Başlangıç", duration: "15 dk", description: "Dokunmatik sensör ile etkileşimli projeler." },
  { id: 36, title: "IR Kumanda ile Kontrol", category: "Arduino", difficulty: "Orta", duration: "30 dk", description: "Kızılötesi kumanda ile cihaz kontrolü." },
  { id: 37, title: "4x4 Matrix Keypad", category: "Arduino", difficulty: "Orta", duration: "30 dk", description: "Büyük tuş takımı ile giriş sistemi." },
  { id: 38, title: "Arduino ile Robot Araba", category: "Arduino", difficulty: "İleri", duration: "60 dk", description: "Uzaktan kumandalı robot araba yapımı." },
  { id: 39, title: "Engel Tanıyan Robot", category: "Arduino", difficulty: "İleri", duration: "55 dk", description: "Ultrasonik sensör ile engel tanıyan robot." },
  { id: 40, title: "Çizgi İzleyen Robot", category: "Arduino", difficulty: "İleri", duration: "50 dk", description: "IR sensörler ile çizgi izleyen robot yapımı." },
  { id: 41, title: "Arduino ile Drone Kontrolü", category: "Arduino", difficulty: "İleri", duration: "60 dk", description: "Quadcopter kontrol sistemi." },
  { id: 42, title: "Akıllı Ev Otomasyonu", category: "Arduino", difficulty: "İleri", duration: "60 dk", description: "IoT tabanlı akıllı ev sistemi." },
  { id: 43, title: "Arduino ile Müzik Aleti", category: "Arduino", difficulty: "Orta", duration: "40 dk", description: "Arduino ile dijital müzik aleti yapımı." },
  { id: 44, title: "LED Şerit Kontrolü (WS2812B)", category: "Arduino", difficulty: "Orta", duration: "35 dk", description: "Adreslenebilir LED şerit kontrolü." },
  { id: 45, title: "Güç Kaynağı Tasarımı", category: "Arduino", difficulty: "İleri", duration: "45 dk", description: "Arduino projeleri için güç kaynağı tasarımı." },
  { id: 46, title: "PCB Tasarımı Temelleri", category: "Arduino", difficulty: "İleri", duration: "50 dk", description: "Projelerinizi PCB'ye dönüştürün." },
  { id: 47, title: "Arduino ile Hava İstasyonu", category: "Arduino", difficulty: "İleri", duration: "55 dk", description: "Kapsamlı hava durumu istasyonu yapımı." },
  { id: 48, title: "Arduino ile Nabız Ölçer", category: "Arduino", difficulty: "Orta", duration: "35 dk", description: "Heart rate sensor ile nabız ölçümü." },
  { id: 49, title: "Arduino ile Terazi Yapımı", category: "Arduino", difficulty: "Orta", duration: "40 dk", description: "Load cell ile hassas terazi yapımı." },
  { id: 50, title: "Arduino ile Alarm Sistemi", category: "Arduino", difficulty: "İleri", duration: "50 dk", description: "Kapsamlı güvenlik alarm sistemi." },
  { id: 51, title: "ESP32 ile IoT Projeleri", category: "Arduino", difficulty: "İleri", duration: "55 dk", description: "ESP32 ile internet bağlantılı projeler." },
  { id: 52, title: "Arduino ile Solar Takip Sistemi", category: "Arduino", difficulty: "İleri", duration: "50 dk", description: "Güneş paneli takip sistemi yapımı." },
  { id: 53, title: "Arduino ile Su Seviye Kontrolü", category: "Arduino", difficulty: "Orta", duration: "35 dk", description: "Su tankı seviye kontrol sistemi." },
  { id: 54, title: "Arduino ile Trafik Lambası", category: "Arduino", difficulty: "Başlangıç", duration: "25 dk", description: "Maket trafik lambası simülasyonu." },
  { id: 55, title: "Arduino ile Park Sensörü", category: "Arduino", difficulty: "Orta", duration: "30 dk", description: "Araba park sensörü yapımı." },
  { id: 56, title: "Arduino ile Metal Dedektörü", category: "Arduino", difficulty: "İleri", duration: "45 dk", description: "Metal algılama devresi yapımı." },
  { id: 57, title: "Arduino ile Voltmetre", category: "Arduino", difficulty: "Orta", duration: "30 dk", description: "Dijital voltmetre yapımı." },
  { id: 58, title: "Arduino ile Frekans Sayacı", category: "Arduino", difficulty: "İleri", duration: "45 dk", description: "Frekans ölçüm cihazı yapımı." },
  { id: 59, title: "Arduino ile Kapı Zili", category: "Arduino", difficulty: "Başlangıç", duration: "20 dk", description: "Akıllı kapı zili yapımı." },
  { id: 60, title: "Arduino ile Otomatik Sulama", category: "Arduino", difficulty: "Orta", duration: "35 dk", description: "Bitkiler için otomatik sulama sistemi." },
  // Python Dersleri (61-110)
  { id: 61, title: "Python'a Giriş ve Kurulum", category: "Python", difficulty: "Başlangıç", duration: "20 dk", description: "Python kurulumu ve ilk programınız." },
  { id: 62, title: "Değişkenler ve Veri Tipleri", category: "Python", difficulty: "Başlangıç", duration: "25 dk", description: "Python'da değişkenler, sayılar ve stringler." },
  { id: 63, title: "Operatörler ve İfadeler", category: "Python", difficulty: "Başlangıç", duration: "20 dk", description: "Aritmetik, karşılaştırma ve mantıksal operatörler." },
  { id: 64, title: "Koşul İfadeleri (if-else)", category: "Python", difficulty: "Başlangıç", duration: "25 dk", description: "if, elif, else ile karar yapıları." },
  { id: 65, title: "Döngüler (for, while)", category: "Python", difficulty: "Başlangıç", duration: "30 dk", description: "for ve while döngüleri ile tekrarlayan işlemler." },
  { id: 66, title: "Listeler ve Tuple'lar", category: "Python", difficulty: "Başlangıç", duration: "30 dk", description: "Liste ve tuple veri yapıları." },
  { id: 67, title: "Sözlükler (Dictionaries)", category: "Python", difficulty: "Başlangıç", duration: "30 dk", description: "Dictionary veri yapısı ve kullanımı." },
  { id: 68, title: "Fonksiyonlar", category: "Python", difficulty: "Orta", duration: "35 dk", description: "Fonksiyon tanımlama, parametreler ve return." },
  { id: 69, title: "Modüller ve Paketler", category: "Python", difficulty: "Orta", duration: "25 dk", description: "Modül import etme ve kullanma." },
  { id: 70, title: "Dosya İşlemleri", category: "Python", difficulty: "Orta", duration: "30 dk", description: "Dosya okuma, yazma ve düzenleme." },
  { id: 71, title: "Hata Yakalama (try-except)", category: "Python", difficulty: "Orta", duration: "25 dk", description: "Exception handling ve hata yönetimi." },
  { id: 72, title: "Nesne Yönelimli Programlama (OOP)", category: "Python", difficulty: "Orta", duration: "40 dk", description: "Class, object, inheritance kavramları." },
  { id: 73, title: "Lambda Fonksiyonları", category: "Python", difficulty: "Orta", duration: "20 dk", description: "Anonim fonksiyonlar ve kullanımı." },
  { id: 74, title: "List Comprehension", category: "Python", difficulty: "Orta", duration: "25 dk", description: "Tek satırda liste oluşturma teknikleri." },
  { id: 75, title: "Dekoratörler (Decorators)", category: "Python", difficulty: "İleri", duration: "35 dk", description: "Fonksiyon dekoretörleri ve kullanımı." },
  { id: 76, title: "Jeneratörler (Generators)", category: "Python", difficulty: "İleri", duration: "30 dk", description: "yield ile jeneratör fonksiyonlar." },
  { id: 77, title: "RegEx (Düzenli İfadeler)", category: "Python", difficulty: "İleri", duration: "35 dk", description: "Düzenli ifadeler ile metin işleme." },
  { id: 78, title: "Web Scraping (BeautifulSoup)", category: "Python", difficulty: "İleri", duration: "40 dk", description: "Web sayfalarından veri çekme." },
  { id: 79, title: "Flask ile Web Geliştirme", category: "Python", difficulty: "İleri", duration: "50 dk", description: "Flask framework ile web uygulaması." },
  { id: 80, title: "Django ile Web Geliştirme", category: "Python", difficulty: "İleri", duration: "60 dk", description: "Django framework ile tam kapsamlı web uygulaması." },
  { id: 81, title: "Veritabanı İşlemleri (SQLite)", category: "Python", difficulty: "Orta", duration: "35 dk", description: "SQLite ile veritabanı programlama." },
  { id: 82, title: "API Geliştirme (REST)", category: "Python", difficulty: "İleri", duration: "45 dk", description: "RESTful API oluşturma ve kullanımı." },
  { id: 83, title: "NumPy ile Sayısal Hesaplama", category: "Python", difficulty: "Orta", duration: "35 dk", description: "NumPy kütüphanesi ile matematiksel işlemler." },
  { id: 84, title: "Pandas ile Veri Analizi", category: "Python", difficulty: "Orta", duration: "40 dk", description: "Pandas ile veri manipülasyonu ve analizi." },
  { id: 85, title: "Matplotlib ile Grafik Çizimi", category: "Python", difficulty: "Orta", duration: "30 dk", description: "Veri görselleştirme ve grafik oluşturma." },
  { id: 86, title: "Makine Öğrenmesine Giriş", category: "Python", difficulty: "İleri", duration: "45 dk", description: "Scikit-learn ile makine öğrenmesi temelleri." },
  { id: 87, title: "TensorFlow Temelleri", category: "Python", difficulty: "İleri", duration: "50 dk", description: "TensorFlow ile derin öğrenmeye giriş." },
  { id: 88, title: "Pygame ile Oyun Geliştirme", category: "Python", difficulty: "Orta", duration: "45 dk", description: "2D oyun geliştirme temelleri." },
  { id: 89, title: "Otomasyon Scriptleri", category: "Python", difficulty: "Orta", duration: "35 dk", description: "Günlük işleri otomatikleştirme." },
  { id: 90, title: "GUI Uygulamaları (Tkinter)", category: "Python", difficulty: "Orta", duration: "40 dk", description: "Masaüstü uygulama geliştirme." },
  { id: 91, title: "Async/Await ile Asenkron Programlama", category: "Python", difficulty: "İleri", duration: "40 dk", description: "Asenkron Python programlama." },
  { id: 92, title: "Testing (unittest, pytest)", category: "Python", difficulty: "Orta", duration: "30 dk", description: "Birim testleri yazma ve çalıştırma." },
  { id: 93, title: "Virtual Environment ve pip", category: "Python", difficulty: "Başlangıç", duration: "20 dk", description: "Python ortam yönetimi." },
  { id: 94, title: "Git ve GitHub ile Python", category: "Python", difficulty: "Başlangıç", duration: "25 dk", description: "Versiyon kontrolü ile Python projeleri." },
  { id: 95, title: "Python ile Telegram Bot", category: "Python", difficulty: "İleri", duration: "40 dk", description: "Telegram bot geliştirme." },
  { id: 96, title: "Web Scraping (Selenium)", category: "Python", difficulty: "İleri", duration: "40 dk", description: "Tarayıcı otomasyonu ile web scraping." },
  { id: 97, title: "Veri Tabanı (PostgreSQL)", category: "Python", difficulty: "İleri", duration: "40 dk", description: "PostgreSQL ile ileri düzey veritabanı işlemleri." },
  { id: 98, title: "Docker ile Python Deployment", category: "Python", difficulty: "İleri", duration: "45 dk", description: "Docker konteynerleri ile uygulama dağıtımı." },
  { id: 99, title: "FastAPI ile Modern API", category: "Python", difficulty: "İleri", duration: "45 dk", description: "FastAPI framework ile hızlı API geliştirme." },
  { id: 100, title: "Python ile E-posta Gönderme", category: "Python", difficulty: "Orta", duration: "25 dk", description: "SMTP ile otomatik e-posta gönderimi." },
  { id: 101, title: "Python ile PDF İşlemleri", category: "Python", difficulty: "Orta", duration: "30 dk", description: "PDF oluşturma ve düzenleme." },
  { id: 102, title: "Python ile Excel İşlemleri", category: "Python", difficulty: "Orta", duration: "30 dk", description: "Excel dosyaları ile çalışma." },
  { id: 103, title: "Kivy ile Mobil Uygulama", category: "Python", difficulty: "İleri", duration: "50 dk", description: "Kivy framework ile mobil uygulama geliştirme." },
  { id: 104, title: "Python ile Görüntü İşleme", category: "Python", difficulty: "İleri", duration: "45 dk", description: "OpenCV ile görüntü işleme temelleri." },
  { id: 105, title: "Python ile Ses İşleme", category: "Python", difficulty: "İleri", duration: "40 dk", description: "PyDub ile ses dosyası işleme." },
  { id: 106, title: "Cryptography ile Şifreleme", category: "Python", difficulty: "İleri", duration: "35 dk", description: "Veri şifreleme ve güvenlik." },
  { id: 107, title: "Python ile QR Kod Oluşturma", category: "Python", difficulty: "Orta", duration: "20 dk", description: "QR kod oluşturma ve okuma." },
  { id: 108, title: "Python ile Harita Uygulamaları", category: "Python", difficulty: "Orta", duration: "35 dk", description: "Folium ile interaktif harita oluşturma." },
  { id: 109, title: "Python ile Chatbot Geliştirme", category: "Python", difficulty: "İleri", duration: "45 dk", description: "NLP tabanlı chatbot yapımı." },
  { id: 110, title: "Python ile Blockchain Temelleri", category: "Python", difficulty: "İleri", duration: "50 dk", description: "Blockchain teknolojisi ve Python implementasyonu." },
  // JavaScript Dersleri (111-155)
  { id: 111, title: "JavaScript'e Giriş", category: "JavaScript", difficulty: "Başlangıç", duration: "20 dk", description: "JavaScript temelleri ve tarayıcı konsolu." },
  { id: 112, title: "Değişkenler (let, const, var)", category: "JavaScript", difficulty: "Başlangıç", duration: "20 dk", description: "Değişken tanımlama ve kapsam kuralları." },
  { id: 113, title: "Veri Tipleri ve Dönüşümler", category: "JavaScript", difficulty: "Başlangıç", duration: "25 dk", description: "String, number, boolean ve tip dönüşümleri." },
  { id: 114, title: "Koşul İfadeleri", category: "JavaScript", difficulty: "Başlangıç", duration: "25 dk", description: "if, else, switch kullanımı." },
  { id: 115, title: "Döngüler", category: "JavaScript", difficulty: "Başlangıç", duration: "30 dk", description: "for, while, do-while döngüleri." },
  { id: 116, title: "Fonksiyonlar ve Scope", category: "JavaScript", difficulty: "Başlangıç", duration: "30 dk", description: "Fonksiyon tanımlama ve kapsam." },
  { id: 117, title: "Array (Dizi) İşlemleri", category: "JavaScript", difficulty: "Orta", duration: "35 dk", description: "Dizi metotları: map, filter, reduce." },
  { id: 118, title: "Object (Nesne) İşlemleri", category: "JavaScript", difficulty: "Orta", duration: "30 dk", description: "Nesne oluşturma ve erişim." },
  { id: 119, title: "DOM Manipülasyonu", category: "JavaScript", difficulty: "Orta", duration: "35 dk", description: "HTML elementlerini JavaScript ile değiştirme." },
  { id: 120, title: "Event Handling", category: "JavaScript", difficulty: "Orta", duration: "30 dk", description: "Olay dinleyicileri ve event yönetimi." },
  { id: 121, title: "Async/Await ve Promises", category: "JavaScript", difficulty: "İleri", duration: "40 dk", description: "Asenkron programlama ve promise zincirleri." },
  { id: 122, title: "Fetch API ve HTTP İstekleri", category: "JavaScript", difficulty: "İleri", duration: "35 dk", description: "API'lerden veri çekme ve gönderme." },
  { id: 123, title: "ES6+ Özellikleri", category: "JavaScript", difficulty: "Orta", duration: "35 dk", description: "Arrow functions, destructuring, spread operator." },
  { id: 124, title: "Classes ve OOP", category: "JavaScript", difficulty: "İleri", duration: "40 dk", description: "ES6 class sözdizimi ve kalıtım." },
  { id: 125, title: "Error Handling", category: "JavaScript", difficulty: "Orta", duration: "25 dk", description: "try-catch ile hata yönetimi." },
  { id: 126, title: "LocalStorage ve SessionStorage", category: "JavaScript", difficulty: "Orta", duration: "25 dk", description: "Tarayıcı depolama API'leri." },
  { id: 127, title: "JSON ile Çalışma", category: "JavaScript", difficulty: "Orta", duration: "25 dk", description: "JSON parse, stringify ve kullanımı." },
  { id: 128, title: "Regular Expressions", category: "JavaScript", difficulty: "İleri", duration: "35 dk", description: "Regex ile metin eşleştirme." },
  { id: 129, title: "Modules (import/export)", category: "JavaScript", difficulty: "Orta", duration: "25 dk", description: "ES6 modül sistemi." },
  { id: 130, title: "React'e Giriş", category: "JavaScript", difficulty: "İleri", duration: "40 dk", description: "React kütüphanesi ile component tabanlı geliştirme." },
  { id: 131, title: "React State ve Props", category: "JavaScript", difficulty: "İleri", duration: "35 dk", description: "State yönetimi ve props kullanımı." },
  { id: 132, title: "React Hooks", category: "JavaScript", difficulty: "İleri", duration: "40 dk", description: "useState, useEffect ve custom hooks." },
  { id: 133, title: "Node.js'e Giriş", category: "JavaScript", difficulty: "İleri", duration: "35 dk", description: "Node.js ile sunucu taraflı JavaScript." },
  { id: 134, title: "Express.js ile API", category: "JavaScript", difficulty: "İleri", duration: "45 dk", description: "Express framework ile REST API." },
  { id: 135, title: "MongoDB ile Veritabanı", category: "JavaScript", difficulty: "İleri", duration: "40 dk", description: "NoSQL veritabanı ile çalışma." },
  { id: 136, title: "TypeScript'e Giriş", category: "JavaScript", difficulty: "İleri", duration: "35 dk", description: "TypeScript ile tip güvenli JavaScript." },
  { id: 137, title: "WebSocket ile Gerçek Zamanlı Uygulamalar", category: "JavaScript", difficulty: "İleri", duration: "45 dk", description: "WebSocket ile canlı veri akışı." },
  { id: 138, title: "Canvas API ile Grafik", category: "JavaScript", difficulty: "Orta", duration: "35 dk", description: "HTML5 Canvas ile çizim ve animasyon." },
  { id: 139, title: "Web Animasyonları", category: "JavaScript", difficulty: "Orta", duration: "30 dk", description: "CSS ve JS ile web animasyonları." },
  { id: 140, title: "Form Validasyonu", category: "JavaScript", difficulty: "Orta", duration: "25 dk", description: "İstemci tarafı form doğrulama." },
  { id: 141, title: "Debugging Teknikleri", category: "JavaScript", difficulty: "Orta", duration: "25 dk", description: "Chrome DevTools ile hata ayıklama." },
  { id: 142, title: "Performance Optimizasyonu", category: "JavaScript", difficulty: "İleri", duration: "40 dk", description: "JavaScript performans iyileştirme teknikleri." },
  { id: 143, title: "Security Best Practices", category: "JavaScript", difficulty: "İleri", duration: "35 dk", description: "XSS, CSRF ve güvenlik önlemleri." },
  { id: 144, title: "Unit Testing (Jest)", category: "JavaScript", difficulty: "İleri", duration: "35 dk", description: "Jest ile JavaScript testleri." },
  { id: 145, title: "Webpack ve Bundling", category: "JavaScript", difficulty: "İleri", duration: "40 dk", description: "Module bundler yapılandırması." },
  { id: 146, title: "Progressive Web Apps (PWA)", category: "JavaScript", difficulty: "İleri", duration: "45 dk", description: "PWA geliştirme ve service worker." },
  { id: 147, title: "Three.js ile 3D Grafik", category: "JavaScript", difficulty: "İleri", duration: "50 dk", description: "WebGL ve Three.js ile 3D görselleştirme." },
  { id: 148, title: "D3.js ile Veri Görselleştirme", category: "JavaScript", difficulty: "İleri", duration: "45 dk", description: "D3.js ile interaktif grafikler." },
  { id: 149, title: "Electron ile Masaüstü Uygulama", category: "JavaScript", difficulty: "İleri", duration: "50 dk", description: "Electron framework ile masaüstü uygulama." },
  { id: 150, title: "React Native ile Mobil Uygulama", category: "JavaScript", difficulty: "İleri", duration: "55 dk", description: "React Native ile cross-platform mobil geliştirme." },
  { id: 151, title: "Next.js ile Full-Stack", category: "JavaScript", difficulty: "İleri", duration: "50 dk", description: "Next.js ile SSR ve full-stack geliştirme." },
  { id: 152, title: "GraphQL Temelleri", category: "JavaScript", difficulty: "İleri", duration: "40 dk", description: "GraphQL sorgu dili ve Apollo." },
  { id: 153, title: "Redux ile State Yönetimi", category: "JavaScript", difficulty: "İleri", duration: "40 dk", description: "Redux ile global state yönetimi." },
  { id: 154, title: "JavaScript Algoritma Soruları", category: "JavaScript", difficulty: "İleri", duration: "45 dk", description: "Kodlama mülakatları için algoritma pratikleri." },
  { id: 155, title: "Design Patterns in JavaScript", category: "JavaScript", difficulty: "İleri", duration: "45 dk", description: "Yazılım tasarım desenleri." },
  // HTML/CSS Dersleri (156-180)
  { id: 156, title: "HTML Temelleri", category: "HTML/CSS", difficulty: "Başlangıç", duration: "20 dk", description: "HTML yapısı, etiketler ve temel kavramlar." },
  { id: 157, title: "HTML Formlar ve Input", category: "HTML/CSS", difficulty: "Başlangıç", duration: "25 dk", description: "Form elementleri ve input tipleri." },
  { id: 158, title: "HTML5 Semantik Etiketler", category: "HTML/CSS", difficulty: "Başlangıç", duration: "20 dk", description: "header, nav, section, article etiketleri." },
  { id: 159, title: "CSS Temelleri", category: "HTML/CSS", difficulty: "Başlangıç", duration: "25 dk", description: "CSS seçiciler, özellikler ve değerler." },
  { id: 160, title: "CSS Box Model", category: "HTML/CSS", difficulty: "Başlangıç", duration: "20 dk", description: "Margin, padding, border ve content." },
  { id: 161, title: "CSS Flexbox", category: "HTML/CSS", difficulty: "Orta", duration: "35 dk", description: "Flexbox ile esnek düzen oluşturma." },
  { id: 162, title: "CSS Grid", category: "HTML/CSS", difficulty: "Orta", duration: "35 dk", description: "Grid layout ile 2 boyutlu düzen." },
  { id: 163, title: "CSS Animasyonlar", category: "HTML/CSS", difficulty: "Orta", duration: "30 dk", description: "Transition ve animation kullanımı." },
  { id: 164, title: "Responsive Design", category: "HTML/CSS", difficulty: "Orta", duration: "35 dk", description: "Media queries ve mobil uyumlu tasarım." },
  { id: 165, title: "CSS Variables", category: "HTML/CSS", difficulty: "Orta", duration: "20 dk", description: "CSS custom properties kullanımı." },
  { id: 166, title: "CSS Transform ve Transition", category: "HTML/CSS", difficulty: "Orta", duration: "30 dk", description: "2D/3D dönüşümler ve geçiş efektleri." },
  { id: 167, title: "Sass/SCSS Temelleri", category: "HTML/CSS", difficulty: "Orta", duration: "30 dk", description: "CSS ön işlemcisi ile verimli stil yazımı." },
  { id: 168, title: "Tailwind CSS", category: "HTML/CSS", difficulty: "Orta", duration: "35 dk", description: "Utility-first CSS framework kullanımı." },
  { id: 169, title: "Bootstrap ile Hızlı Tasarım", category: "HTML/CSS", difficulty: "Başlangıç", duration: "30 dk", description: "Bootstrap framework ile responsive tasarım." },
  { id: 170, title: "CSS Pseudo-classes ve Pseudo-elements", category: "HTML/CSS", difficulty: "Orta", duration: "25 dk", description: ":hover, ::before, ::after kullanımı." },
  { id: 171, title: "CSS Positioning", category: "HTML/CSS", difficulty: "Orta", duration: "25 dk", description: "static, relative, absolute, fixed, sticky." },
  { id: 172, title: "CSS Filters ve Blend Modes", category: "HTML/CSS", difficulty: "İleri", duration: "25 dk", description: "Görsel efektler ve filtreler." },
  { id: 173, title: "CSS Clip-path ve Shapes", category: "HTML/CSS", difficulty: "İleri", duration: "30 dk", description: "Şekil oluşturma ve kırpma." },
  { id: 174, title: "CSS Glassmorphism", category: "HTML/CSS", difficulty: "İleri", duration: "25 dk", description: "Modern cam efektli tasarım." },
  { id: 175, title: "CSS Neumorphism", category: "HTML/CSS", difficulty: "İleri", duration: "25 dk", description: "Yumuşak UI tasarım trendi." },
  { id: 176, title: "CSS Dark Mode", category: "HTML/CSS", difficulty: "Orta", duration: "25 dk", description: "Karanlık tema implementasyonu." },
  { id: 177, title: "CSS Accessibility (A11y)", category: "HTML/CSS", difficulty: "Orta", duration: "30 dk", description: "Erişilebilir web tasarımı." },
  { id: 178, title: "CSS Print Styles", category: "HTML/CSS", difficulty: "Orta", duration: "20 dk", description: "Yazdırma için stil optimizasyonu." },
  { id: 179, title: "SVG ile Vektörel Grafik", category: "HTML/CSS", difficulty: "İleri", duration: "35 dk", description: "SVG oluşturma ve animasyon." },
  { id: 180, title: "CSS Houdini", category: "HTML/CSS", difficulty: "İleri", duration: "40 dk", description: "CSS Paint API ve custom properties." },
  // Genel Programlama (181-200)
  { id: 181, title: "Algoritma Temelleri", category: "Genel", difficulty: "Başlangıç", duration: "30 dk", description: "Algoritma nedir, nasıl düşünülür?" },
  { id: 182, title: "Veri Yapıları - Stack ve Queue", category: "Genel", difficulty: "Orta", duration: "35 dk", description: "Stack ve Queue veri yapıları." },
  { id: 183, title: "Veri Yapıları - Linked List", category: "Genel", difficulty: "Orta", duration: "35 dk", description: "Bağlı liste implementasyonu." },
  { id: 184, title: "Veri Yapıları - Tree ve Graph", category: "Genel", difficulty: "İleri", duration: "45 dk", description: "Ağaç ve grafik veri yapıları." },
  { id: 185, title: "Sıralama Algoritmaları", category: "Genel", difficulty: "Orta", duration: "40 dk", description: "Bubble, merge, quick sort ve daha fazlası." },
  { id: 186, title: "Arama Algoritmaları", category: "Genel", difficulty: "Orta", duration: "30 dk", description: "Linear search, binary search." },
  { id: 187, title: "Big O Notasyonu", category: "Genel", difficulty: "Orta", duration: "30 dk", description: "Zaman ve alan karmaşıklığı analizi." },
  { id: 188, title: "Rekürsif Fonksiyonlar", category: "Genel", difficulty: "Orta", duration: "35 dk", description: "Özyinelemeli fonksiyonlar ve kullanımı." },
  { id: 189, title: "Dynamic Programming", category: "Genel", difficulty: "İleri", duration: "50 dk", description: "Dinamik programlama teknikleri." },
  { id: 190, title: "Git ve Versiyon Kontrolü", category: "Genel", difficulty: "Başlangıç", duration: "30 dk", description: "Git temel komutları ve workflow." },
  { id: 191, title: "GitHub ile İşbirliği", category: "Genel", difficulty: "Başlangıç", duration: "25 dk", description: "Pull request, issues ve collaboration." },
  { id: 192, title: "Komut Satırı (Terminal) Kullanımı", category: "Genel", difficulty: "Başlangıç", duration: "25 dk", description: "Terminal komutları ve dosya sistemi." },
  { id: 193, title: "Linux Temelleri", category: "Genel", difficulty: "Orta", duration: "35 dk", description: "Linux işletim sistemi ve komutları." },
  { id: 194, title: "SQL Temelleri", category: "Genel", difficulty: "Başlangıç", duration: "30 dk", description: "SQL sorguları ve veritabanı temelleri." },
  { id: 195, title: "SQL İleri Düzey", category: "Genel", difficulty: "İleri", duration: "40 dk", description: "JOIN, subquery, index ve optimizasyon." },
  { id: 196, title: "API Tasarımı ve REST", category: "Genel", difficulty: "Orta", duration: "35 dk", description: "RESTful API tasarım prensipleri." },
  { id: 197, title: "Docker Temelleri", category: "Genel", difficulty: "Orta", duration: "35 dk", description: "Konteyner teknolojisi ve Docker kullanımı." },
  { id: 198, title: "CI/CD Pipeline", category: "Genel", difficulty: "İleri", duration: "40 dk", description: "Sürekli entegrasyon ve dağıtım." },
  { id: 199, title: "Web Güvenliği Temelleri", category: "Genel", difficulty: "Orta", duration: "35 dk", description: "XSS, SQL injection, CSRF ve korunma." },
  { id: 200, title: "Kariyer Yol Haritası ve Mülakat Hazırlığı", category: "Genel", difficulty: "Orta", duration: "45 dk", description: "Yazılım kariyeri planlama ve teknik mülakat hazırlığı." },
];

// Plus dersler - Programatik olarak oluşturulur (5000+)
const plusTitles = {
  'Arduino': [
    'Arduino ile Akıllı Tarım Sistemi', 'Drone Yapımı ve Programlama', 'Arduino ile CNC Makinesi', 
    '3D Yazıcı Kontrol Kartı', 'Arduino ile Akıllı Bahçe', 'Robot Kol Yapımı', 'Arduino ile MIDI Controller',
    'Akıllı Seral Otomasyonu', 'Arduino ile Oscilloscope', 'Güvenlik Kamera Sistemi', 'Arduino ile Radar Sistemi',
    'Akıllı Park Sistemi', 'Arduino ile Otomatik Vites', 'Elektrikli Araç Kontrolü', 'Arduino ile Akıllı Kilit',
    'Solar Panel Takip Robotu', 'Arduino ile Rüzgar Türbini', 'Akıllı Aydınlatma Sistemi', 'Arduino ile Su Arıtma',
    'Robotik Cerrahi Simülatörü', 'Arduino ile Nabız Motoru', 'Akıllı Depo Sistemi', 'Arduino ile Yangın Algılama',
    'Otonom Tekne Yapımı', 'Arduino ile Akıllı Ayna', 'Biyo-metrik Giriş Sistemi', 'Arduino ile Akvaryum Kontrolü',
    'Akıllı Buzdolabı Yapımı', 'Arduino ile Hava Kalite Monitörü', 'Görüntü İşleme Robotu'
  ],
  'Python': [
    'Yapay Zeka ile Görüntü Tanıma', 'Derin Öğrenme Projeleri', 'NLP ile Metin Analizi', 
    'Python ile Finansal Analiz', 'Otomatik Trading Botu', 'Python ile Ses Tanıma',
    'Computer Vision Projeleri', 'Python ile Veri Madenciliği', 'Büyük Veri Analizi',
    'Python ile Siber Güvenlik', 'Web Crawler Geliştirme', 'Python ile Oyun Motoru',
    'Makine Öğrenmesi Pipeline', 'Python ile Blockchain', 'Kuantum Hesaplama Simülasyonu',
    'Python ile Biyoinformatik', 'Otomatik Raporlama Sistemi', 'Python ile IoT Gateway',
    'Gerçek Zamanlı Veri Analizi', 'Python ile Video İşleme', 'ChatGPT API Entegrasyonu',
    'Python ile Dashboard Geliştirme', 'Distributed Computing', 'Python ile Microservices',
    'A/B Testing Otomasyonu', 'Python ile Anomaly Detection', 'Recommendation System',
    'Python ile Time Series Analizi', 'Feature Engineering', 'Model Deployment'
  ],
  'JavaScript': [
    'Vue.js ile SPA Geliştirme', 'Angular Framework', 'Svelte ile Modern Web',
    'WebGL ile Oyun Geliştirme', 'Socket.io ile Chat Uygulaması', 'Micro-Frontend Mimarisi',
    'JavaScript ile Compiler Yazma', 'WebAssembly Entegrasyonu', 'Service Worker Derinlemesine',
    'JavaScript Engine İç Yapısı', 'Memory Management', 'Event Loop Derinlemesine',
    'JavaScript ile Blockchain', 'WebRTC ile Video Conference', 'Progressive Web App İleri',
    'Server-Sent Events', 'JavaScript ile CLI Tool', 'Testing Strategies',
    'Performance Monitoring', 'JavaScript ile Oyun AI', 'Web Components',
    'Custom Elements API', 'Shadow DOM', 'JavaScript Design System',
    'Headless CMS Entegrasyonu', 'Jamstack Mimarisi', 'Edge Computing JS',
    'Deno ile Backend', 'Bun Runtime', 'JavaScript ile Desktop App'
  ],
  'HTML/CSS': [
    'CSS Container Queries', 'CSS Subgrid', 'View Transitions API',
    'CSS Scroll-driven Animations', 'CSS Nesting', '@layer ve Cascade',
    'CSS :has() Selector', 'Popover API', 'CSS Anchor Positioning',
    'Advanced CSS Architecture', 'CSS Houdini Paint Worklet', 'CSS Typed OM',
    'Advanced SVG Animations', 'CSS Masonry Layout', 'CSS Color Level 5',
    'Advanced Accessibility', 'CSS Custom Media Queries', 'Scroll Snap İleri',
    'CSS Motion Path', 'CSS Shapes İleri', 'Advanced Print CSS',
    'CSS Logical Properties', 'CSS Math Functions', 'Advanced CSS Variables',
    'CSS Performance', 'Critical CSS', 'CSS-in-JS Karşılaştırma'
  ],
  'Genel': [
    'System Design Temelleri', 'Distributed Systems', 'Cloud Architecture',
    'Kubernetes ile Orkestrasyon', 'Terraform ile IaC', 'AWS ile Cloud Development',
    'Azure Cloud Services', 'GCP Cloud Platform', 'Serverless Mimarisi',
    'Event-Driven Architecture', 'CQRS Pattern', 'Domain-Driven Design',
    'Clean Architecture', 'SOLID Prensipleri', 'Design Patterns İleri',
    'Microservices Patterns', 'API Gateway Pattern', 'Service Mesh',
    'Observability ve Monitoring', 'Log Management', 'Distributed Tracing',
    'Chaos Engineering', 'Load Testing', 'Capacity Planning',
    'DevOps Kültürü', 'Agile Metodolojiler', 'Scrum Master Rehberi',
    'Teknik Liderlik', 'Code Review Best Practices', 'Engineering Management'
  ]
};

const difficulties: Array<'Başlangıç' | 'Orta' | 'İleri'> = ['Başlangıç', 'Orta', 'İleri'];
const durations = ['15 dk', '20 dk', '25 dk', '30 dk', '35 dk', '40 dk', '45 dk', '50 dk', '55 dk', '60 dk'];

function generatePlusLessons(): Lesson[] {
  const plusLessons: Lesson[] = [];
  let id = 201;
  
  const categories = Object.keys(plusTitles) as Array<keyof typeof plusTitles>;
  
  // Her kategoriden çok sayıda ders üret
  for (let round = 0; round < 170; round++) {
    for (const category of categories) {
      const titles = plusTitles[category];
      for (let i = 0; i < titles.length; i++) {
        const suffix = round > 0 ? ` - Bölüm ${round + 1}` : '';
        plusLessons.push({
          id: id++,
          title: titles[i] + suffix,
          category,
          difficulty: difficulties[(id + i) % 3],
          duration: durations[(id + i) % durations.length],
          description: `${titles[i]} konusunda derinlemesine bilgi edinin. ${suffix ? `Bu ${round + 1}. bölümde ileri seviye konular işlenmektedir.` : 'Pratik projeler ve örneklerle zenginleştirilmiş içerik.'}`,
          isPlus: true,
        });
        if (id > 5200) break;
      }
      if (id > 5200) break;
    }
    if (id > 5200) break;
  }
  
  return plusLessons;
}

export const lessons: Lesson[] = [...freeLessons, ...generatePlusLessons()];

export const categories = [
  { name: "Arduino", icon: "🔌", color: "from-teal-500 to-cyan-500", freeCount: 60 },
  { name: "Python", icon: "🐍", color: "from-yellow-500 to-green-500", freeCount: 50 },
  { name: "JavaScript", icon: "⚡", color: "from-yellow-400 to-orange-500", freeCount: 45 },
  { name: "HTML/CSS", icon: "🎨", color: "from-purple-500 to-pink-500", freeCount: 25 },
  { name: "Genel", icon: "🧠", color: "from-blue-500 to-indigo-500", freeCount: 20 },
];

export const TOTAL_LESSONS = lessons.length;
export const FREE_LESSONS_COUNT = freeLessons.length;
export const PLUS_LESSONS_COUNT = lessons.filter(l => l.isPlus).length;
