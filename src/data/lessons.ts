export interface Lesson {
  id: number;
  title: string;
  category: string;
  difficulty: 'Başlangıç' | 'Orta' | 'İleri';
  duration: string;
  description: string;
}

// Tüm dersler ÜCRETSİZ - 10.000+ ders!
const arduinoTitles = [
  'Arduino Nedir? İlk Adımlar', 'LED Yakma - Blink Projesi', 'Buton ile LED Kontrolü', 'RGB LED Kullanımı',
  'Potansiyometre Okuma', 'LDR ile Işık Sensörü', 'Buzzer ile Ses Çıkarma', '7 Segment Display',
  'LCD Ekran Kullanımı', 'Servo Motor Kontrolü', 'DC Motor Sürme', 'Step Motor Kullanımı',
  'Ultrasonik Sensör (HC-SR04)', 'PIR Hareket Sensörü', 'Sıcaklık Sensörü (DHT11)', 'DHT22 ile Hassas Ölçüm',
  'RTC Modülü ile Saat Yapımı', 'SD Kart Modülü Kullanımı', 'Bluetooth Modülü (HC-05)', 'WiFi Modülü (ESP8266)',
  'I2C Haberleşme Protokolü', 'SPI Haberleşme Protokolü', 'Serial Monitor ve Debugging', 'PWM ile LED Parlaklığı',
  'Matrix LED Display', 'Keypad ile Şifre Sistemi', 'Relay Modülü Kontrolü', 'Soil Moisture Sensörü',
  'Flame Sensor (Alev Sensörü)', 'Gas Sensörü (MQ-2)', 'MP3 Player Modülü', 'RFID ile Erişim Kontrolü',
  'Gyro/Accel Sensörü (MPU6050)', 'OLED Display (SSD1306)', 'Touch Sensor Kullanımı', 'IR Kumanda ile Kontrol',
  '4x4 Matrix Keypad', 'Arduino ile Robot Araba', 'Engel Tanıyan Robot', 'Çizgi İzleyen Robot',
  'Arduino ile Drone Kontrolü', 'Akıllı Ev Otomasyonu', 'Arduino ile Müzik Aleti', 'LED Şerit Kontrolü (WS2812B)',
  'Güç Kaynağı Tasarımı', 'PCB Tasarımı Temelleri', 'Arduino ile Hava İstasyonu', 'Arduino ile Nabız Ölçer',
  'Arduino ile Terazi Yapımı', 'Arduino ile Alarm Sistemi', 'ESP32 ile IoT Projeleri', 'Arduino ile Solar Takip Sistemi',
  'Arduino ile Su Seviye Kontrolü', 'Arduino ile Trafik Lambası', 'Arduino ile Park Sensörü', 'Arduino ile Metal Dedektörü',
  'Arduino ile Voltmetre', 'Arduino ile Frekans Sayacı', 'Arduino ile Kapı Zili', 'Arduino ile Otomatik Sulama',
  'Akıllı Tarım Sistemi', 'Drone Yapımı ve Programlama', 'Arduino ile CNC Makinesi', '3D Yazıcı Kontrol Kartı',
  'Arduino ile Akıllı Bahçe', 'Robot Kol Yapımı', 'Arduino ile MIDI Controller', 'Akıllı Seral Otomasyonu',
  'Arduino ile Oscilloscope', 'Güvenlik Kamera Sistemi', 'Arduino ile Radar Sistemi', 'Akıllı Park Sistemi',
  'Arduino ile Otomatik Vites', 'Elektrikli Araç Kontrolü', 'Arduino ile Akıllı Kilit', 'Solar Panel Takip Robotu',
  'Arduino ile Rüzgar Türbini', 'Akıllı Aydınlatma Sistemi', 'Arduino ile Su Arıtma', 'Robotik Cerrahi Simülatörü',
  'Arduino ile Nabız Motoru', 'Akıllı Depo Sistemi', 'Arduino ile Yangın Algılama', 'Otonom Tekne Yapımı',
  'Arduino ile Akıllı Ayna', 'Biyo-metrik Giriş Sistemi', 'Arduino ile Akvaryum Kontrolü', 'Akıllı Buzdolabı Yapımı',
  'Arduino ile Hava Kalite Monitörü', 'Görüntü İşleme Robotu', 'Akıllı Şehir Uygulamaları', 'Arduino ile GPS Takip',
  'NFC ile Ödeme Sistemi', 'Arduino ile Termal Kamera', 'Akıllı Otopark Sistemi', 'Arduino ile Ses Tanıma',
  'Robotik El Yapımı', 'Arduino ile Renk Sensörü', 'Akıllı Merdiven Aydınlatması', 'Arduino ile Basınç Sensörü',
  'Akıllı Çöp Kutusu', 'Arduino ile pH Sensörü', 'Otomatik Yem Verici', 'Arduino ile Akıllı Dolap',
  'Arduino ile Nem Kontrolü', 'Akıllı Sıcaklık Regülasyonu', 'Arduino ile UV Sensörü', 'Akıllı Pencere Sistemi',
  'Arduino ile Akıllı Perde', 'Otomatik Kapı Sistemi', 'Arduino ile Su Kalite Ölçer', 'Akıllı Fırın Kontrolü',
];

const pythonTitles = [
  "Python'a Giriş ve Kurulum", 'Değişkenler ve Veri Tipleri', 'Operatörler ve İfadeler', 'Koşul İfadeleri (if-else)',
  'Döngüler (for, while)', 'Listeler ve Tuple\'lar', 'Sözlükler (Dictionaries)', 'Fonksiyonlar',
  'Modüller ve Paketler', 'Dosya İşlemleri', 'Hata Yakalama (try-except)', 'Nesne Yönelimli Programlama (OOP)',
  'Lambda Fonksiyonları', 'List Comprehension', 'Dekoratörler (Decorators)', 'Jeneratörler (Generators)',
  'RegEx (Düzenli İfadeler)', 'Web Scraping (BeautifulSoup)', 'Flask ile Web Geliştirme', 'Django ile Web Geliştirme',
  'Veritabanı İşlemleri (SQLite)', 'API Geliştirme (REST)', 'NumPy ile Sayısal Hesaplama', 'Pandas ile Veri Analizi',
  'Matplotlib ile Grafik Çizimi', 'Makine Öğrenmesine Giriş', 'TensorFlow Temelleri', 'Pygame ile Oyun Geliştirme',
  'Otomasyon Scriptleri', 'GUI Uygulamaları (Tkinter)', 'Async/Await ile Asenkron Programlama', 'Testing (unittest, pytest)',
  'Virtual Environment ve pip', 'Git ve GitHub ile Python', 'Python ile Telegram Bot', 'Web Scraping (Selenium)',
  'Veri Tabanı (PostgreSQL)', 'Docker ile Python Deployment', 'FastAPI ile Modern API', 'Python ile E-posta Gönderme',
  'Python ile PDF İşlemleri', 'Python ile Excel İşlemleri', 'Kivy ile Mobil Uygulama', 'Python ile Görüntü İşleme',
  'Python ile Ses İşleme', 'Cryptography ile Şifreleme', 'Python ile QR Kod Oluşturma', 'Python ile Harita Uygulamaları',
  'Python ile Chatbot Geliştirme', 'Python ile Blockchain Temelleri', 'Yapay Zeka ile Görüntü Tanıma', 'Derin Öğrenme Projeleri',
  'NLP ile Metin Analizi', 'Python ile Finansal Analiz', 'Otomatik Trading Botu', 'Python ile Ses Tanıma',
  'Computer Vision Projeleri', 'Python ile Veri Madenciliği', 'Büyük Veri Analizi', 'Python ile Siber Güvenlik',
  'Web Crawler Geliştirme', 'Python ile Oyun Motoru', 'Makine Öğrenmesi Pipeline', 'Python ile IoT Gateway',
  'Gerçek Zamanlı Veri Analizi', 'Python ile Video İşleme', 'ChatGPT API Entegrasyonu', 'Python ile Dashboard Geliştirme',
  'Distributed Computing', 'Python ile Microservices', 'A/B Testing Otomasyonu', 'Python ile Anomaly Detection',
  'Recommendation System', 'Python ile Time Series Analizi', 'Feature Engineering', 'Model Deployment',
  'Python ile Robotik', 'Scrapy ile Web Scraping', 'Celery ile Görev Kuyruğu', 'Python ile WebSocket',
  'Django REST Framework', 'Python ile GraphQL', 'PyTorch ile Derin Öğrenme', 'Python ile Kubernetes',
  'Python ile AWS Lambda', 'Python ile Google Cloud', 'Python ile Azure Functions', 'Streamlit ile Dashboard',
  'Python ile Airflow', 'Python ile Spark', 'Python ile Kafka', 'Python ile Redis',
  'Python ile Elasticsearch', 'Python ile MongoDB', 'Python ile MySQL', 'Python ile Oracle',
  'Python ile SAP Entegrasyonu', 'Python ile Salesforce', 'Python ile Stripe API', 'Python ile Twilio',
  'Python ile SendGrid', 'Python ile AWS S3', 'Python ile Google Drive API', 'Python ile Dropbox API',
  'Python ile Slack Bot', 'Python ile Discord Bot', 'Python ile WhatsApp API', 'Python ile Instagram API',
  'Python ile Twitter API', 'Python ile LinkedIn API', 'Python ile YouTube API', 'Python ile Spotify API',
];

const javascriptTitles = [
  "JavaScript'e Giriş", 'Değişkenler (let, const, var)', 'Veri Tipleri ve Dönüşümler', 'Koşul İfadeleri',
  'Döngüler', 'Fonksiyonlar ve Scope', 'Array (Dizi) İşlemleri', 'Object (Nesne) İşlemleri',
  'DOM Manipülasyonu', 'Event Handling', 'Async/Await ve Promises', 'Fetch API ve HTTP İstekleri',
  'ES6+ Özellikleri', 'Classes ve OOP', 'Error Handling', 'LocalStorage ve SessionStorage',
  'JSON ile Çalışma', 'Regular Expressions', 'Modules (import/export)', 'React\'e Giriş',
  'React State ve Props', 'React Hooks', 'Node.js\'e Giriş', 'Express.js ile API',
  'MongoDB ile Veritabanı', 'TypeScript\'e Giriş', 'WebSocket ile Gerçek Zamanlı Uygulamalar', 'Canvas API ile Grafik',
  'Web Animasyonları', 'Form Validasyonu', 'Debugging Teknikleri', 'Performance Optimizasyonu',
  'Security Best Practices', 'Unit Testing (Jest)', 'Webpack ve Bundling', 'Progressive Web Apps (PWA)',
  'Three.js ile 3D Grafik', 'D3.js ile Veri Görselleştirme', 'Electron ile Masaüstü Uygulama', 'React Native ile Mobil Uygulama',
  'Next.js ile Full-Stack', 'GraphQL Temelleri', 'Redux ile State Yönetimi', 'JavaScript Algoritma Soruları',
  'Design Patterns in JavaScript', 'Vue.js ile SPA Geliştirme', 'Angular Framework', 'Svelte ile Modern Web',
  'WebGL ile Oyun Geliştirme', 'Socket.io ile Chat Uygulaması', 'Micro-Frontend Mimarisi', 'JavaScript ile Compiler Yazma',
  'WebAssembly Entegrasyonu', 'Service Worker Derinlemesine', 'JavaScript Engine İç Yapısı', 'Memory Management',
  'Event Loop Derinlemesine', 'JavaScript ile Blockchain', 'WebRTC ile Video Conference', 'Progressive Web App İleri',
  'Server-Sent Events', 'JavaScript ile CLI Tool', 'Testing Strategies', 'Performance Monitoring',
  'JavaScript ile Oyun AI', 'Web Components', 'Custom Elements API', 'Shadow DOM',
  'JavaScript Design System', 'Headless CMS Entegrasyonu', 'Jamstack Mimarisi', 'Edge Computing JS',
  'Deno ile Backend', 'Bun Runtime', 'JavaScript ile Desktop App', 'Vite ile Modern Build',
  'Astro ile Content Sitesi', 'Remix ile Full-Stack', 'Nuxt.js ile Vue', 'SolidJS ile Reactif UI',
  'Qwik ile Performans', 'Alpine.js ile Hafif JS', 'jQuery Modern Kullanım', 'Lodash ile Utility',
  'RxJS ile Reactive Programming', 'MobX ile State', 'Zustand ile State', 'Jotai ile Atom State',
  'Recoil ile State', 'XState ile State Machine', 'Cypress ile E2E Test', 'Playwright ile Test',
  'Storybook ile Component', 'Chromatic ile Visual Test', 'Lighthouse ile Performance', 'Sentry ile Error Tracking',
  'DataDog ile Monitoring', 'New Relic ile APM', 'Cloudflare Workers', 'Vercel Edge Functions',
  'Netlify Functions', 'AWS Amplify', 'Firebase Hosting', 'Supabase ile Backend',
];

const htmlCssTitles = [
  'HTML Temelleri', 'HTML Formlar ve Input', 'HTML5 Semantik Etiketler', 'CSS Temelleri',
  'CSS Box Model', 'CSS Flexbox', 'CSS Grid', 'CSS Animasyonlar',
  'Responsive Design', 'CSS Variables', 'CSS Transform ve Transition', 'Sass/SCSS Temelleri',
  'Tailwind CSS', 'Bootstrap ile Hızlı Tasarım', 'CSS Pseudo-classes ve Pseudo-elements', 'CSS Positioning',
  'CSS Filters ve Blend Modes', 'CSS Clip-path ve Shapes', 'CSS Glassmorphism', 'CSS Neumorphism',
  'CSS Dark Mode', 'CSS Accessibility (A11y)', 'CSS Print Styles', 'SVG ile Vektörel Grafik',
  'CSS Houdini', 'CSS Container Queries', 'CSS Subgrid', 'View Transitions API',
  'CSS Scroll-driven Animations', 'CSS Nesting', '@layer ve Cascade', 'CSS :has() Selector',
  'Popover API', 'CSS Anchor Positioning', 'Advanced CSS Architecture', 'CSS Houdini Paint Worklet',
  'CSS Typed OM', 'Advanced SVG Animations', 'CSS Masonry Layout', 'CSS Color Level 5',
  'Advanced Accessibility', 'CSS Custom Media Queries', 'Scroll Snap İleri', 'CSS Motion Path',
  'CSS Shapes İleri', 'Advanced Print CSS', 'CSS Logical Properties', 'CSS Math Functions',
  'Advanced CSS Variables', 'CSS Performance', 'Critical CSS', 'CSS-in-JS Karşılaştırma',
  'CSS Grid İleri Seviye', 'CSS Flexbox İleri Seviye', 'CSS Custom Properties İleri', 'CSS Animation İleri',
  'CSS Transition İleri', 'CSS Transform İleri', 'CSS Filter İleri', 'CSS Blend Mode İleri',
  'CSS Clip Path İleri', 'CSS Shape Outside', 'CSS Masking', 'CSS Compositing',
  'CSS Stacking Context', 'CSS Block Formatting', 'CSS Inline Formatting', 'CSS Table Layout',
  'CSS Multi-column Layout', 'CSS Regions', 'CSS Exclusions', 'CSS Writing Modes',
  'CSS Ruby Layout', 'CSS Lists and Counters', 'CSS Generated Content', 'CSS UI Styling',
  'CSS Forms Styling', 'CSS Tables Styling', 'CSS Images Styling', 'CSS Backgrounds İleri',
  'CSS Borders İleri', 'CSS Margins İleri', 'CSS Padding İleri', 'CSS Width/Height İleri',
  'CSS Box Sizing', 'CSS Overflow', 'CSS Visibility', 'CSS Display İleri',
];

const genelTitles = [
  'Algoritma Temelleri', 'Veri Yapıları - Stack ve Queue', 'Veri Yapıları - Linked List', 'Veri Yapıları - Tree ve Graph',
  'Sıralama Algoritmaları', 'Arama Algoritmaları', 'Big O Notasyonu', 'Rekürsif Fonksiyonlar',
  'Dynamic Programming', 'Git ve Versiyon Kontrolü', 'GitHub ile İşbirliği', 'Komut Satırı (Terminal) Kullanımı',
  'Linux Temelleri', 'SQL Temelleri', 'SQL İleri Düzey', 'API Tasarımı ve REST',
  'Docker Temelleri', 'CI/CD Pipeline', 'Web Güvenliği Temelleri', 'Kariyer Yol Haritası ve Mülakat Hazırlığı',
  'System Design Temelleri', 'Distributed Systems', 'Cloud Architecture', 'Kubernetes ile Orkestrasyon',
  'Terraform ile IaC', 'AWS ile Cloud Development', 'Azure Cloud Services', 'GCP Cloud Platform',
  'Serverless Mimarisi', 'Event-Driven Architecture', 'CQRS Pattern', 'Domain-Driven Design',
  'Clean Architecture', 'SOLID Prensipleri', 'Design Patterns İleri', 'Microservices Patterns',
  'API Gateway Pattern', 'Service Mesh', 'Observability ve Monitoring', 'Log Management',
  'Distributed Tracing', 'Chaos Engineering', 'Load Testing', 'Capacity Planning',
  'DevOps Kültürü', 'Agile Metodolojiler', 'Scrum Master Rehberi', 'Teknik Liderlik',
  'Code Review Best Practices', 'Engineering Management', 'Yazılım Mimarisi', 'Veritabanı Tasarımı',
  'NoSQL Veritabanları', 'Graph Veritabanları', 'Time-Series Veritabanları', 'In-Memory Veritabanları',
  'Cache Stratejileri', 'CDN ve Edge Computing', 'Load Balancing', 'Auto Scaling',
  'Disaster Recovery', 'Backup Stratejileri', 'Data Replication', 'Sharding',
  'Partitioning', 'Indexing Stratejileri', 'Query Optimization', 'Connection Pooling',
  'Transaction Management', 'Concurrency Control', 'Deadlock Prevention', 'Race Conditions',
  'Thread Safety', 'Memory Leaks', 'Garbage Collection', 'Performance Profiling',
  'A/B Testing', 'Feature Flags', 'Canary Deployment', 'Blue-Green Deployment',
  'Rolling Updates', 'Circuit Breaker', 'Rate Limiting', 'API Versioning',
  'Authentication (OAuth)', 'Authorization (RBAC)', 'JWT Tokens', 'Session Management',
  'CORS Policy', 'HTTPS/SSL', 'Encryption', 'Hashing',
  'Digital Signatures', 'Certificate Management', 'Security Auditing', 'Compliance (GDPR)',
  'Data Privacy', 'Anonymization', 'Penetration Testing', 'Vulnerability Assessment',
];

const difficulties: Array<'Başlangıç' | 'Orta' | 'İleri'> = ['Başlangıç', 'Orta', 'İleri'];
const durations = ['15 dk', '20 dk', '25 dk', '30 dk', '35 dk', '40 dk', '45 dk', '50 dk', '55 dk', '60 dk'];

function generateAllLessons(): Lesson[] {
  const allLessons: Lesson[] = [];
  let id = 1;
  
  const allTitles = [
    { titles: arduinoTitles, category: 'Arduino' },
    { titles: pythonTitles, category: 'Python' },
    { titles: javascriptTitles, category: 'JavaScript' },
    { titles: htmlCssTitles, category: 'HTML/CSS' },
    { titles: genelTitles, category: 'Genel' },
  ];
  
  // 10.000+ ders üret
  for (let round = 0; round < 25; round++) {
    for (const { titles, category } of allTitles) {
      for (let i = 0; i < titles.length; i++) {
        const suffix = round > 0 ? ` - Bölüm ${round + 1}` : '';
        const descriptions = [
          `${titles[i]} konusunda derinlemesine bilgi edinin.${suffix ? ` Bu ${round + 1}. bölümde ileri seviye konular işlenmektedir.` : ''}`,
          `Pratik örneklerle ${titles[i]} konusunu öğrenin.${suffix ? ' İleri seviye projeler ve gerçek dünya senaryoları.' : ' Adım adım anlatım.'}`,
          `${titles[i]} - Kapsamlı eğitim.${suffix ? ` Serinin ${round + 1}. bölümü ile uzmanlaşın.` : ' Temelden ileri seviyeye.'}`,
          `${titles[i]} ile uzmanlaşın.${suffix ? ' Profesyonel ipuçları ve püf noktaları.' : ' Detaylı açıklama ve örnekler.'}`,
        ];
        
        allLessons.push({
          id: id++,
          title: titles[i] + suffix,
          category,
          difficulty: difficulties[(id + i + round) % 3],
          duration: durations[(id + i) % durations.length],
          description: descriptions[(id + i) % descriptions.length],
        });
        
        if (id > 10000) break;
      }
      if (id > 10000) break;
    }
    if (id > 10000) break;
  }
  
  return allLessons;
}

export const lessons: Lesson[] = generateAllLessons();

export const categories = [
  { name: "Arduino", icon: "🔌", color: "from-teal-500 to-cyan-500", count: lessons.filter(l => l.category === 'Arduino').length },
  { name: "Python", icon: "🐍", color: "from-yellow-500 to-green-500", count: lessons.filter(l => l.category === 'Python').length },
  { name: "JavaScript", icon: "⚡", color: "from-yellow-400 to-orange-500", count: lessons.filter(l => l.category === 'JavaScript').length },
  { name: "HTML/CSS", icon: "🎨", color: "from-purple-500 to-pink-500", count: lessons.filter(l => l.category === 'HTML/CSS').length },
  { name: "Genel", icon: "🧠", color: "from-blue-500 to-indigo-500", count: lessons.filter(l => l.category === 'Genel').length },
];

export const TOTAL_LESSONS = lessons.length;
