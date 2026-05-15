# React Galaxy - Grafik Arayüz Tasarımı Final Projesi

Bu proje, "Grafik Arayüz Tasarımı" dersi final ödevi kapsamında geliştirilmiş, React ve TypeScript tabanlı modern ve etkileşimli bir eğitim sayfasıdır.

## 🌟 Proje Özellikleri

- **Modern ve Çarpıcı Tasarım:** Canlı neon renk geçişleri (gradient), cam efekti (glassmorphism) ve uzay/galaksi temalı koyu mod (dark mode) tasarımı.
- **Bileşen Tabanlı Mimari:** `Header`, `HeroSection`, `LessonCard`, `CodeBlock`, `InteractiveTab`, `InteractiveCounter` gibi yeniden kullanılabilir React bileşenleri.
- **Tip Güvenliği:** TypeScript kullanılarak geliştirilmiş Props ve Type/Interface tanımları.
- **Etkileşim:** React State mantığını kavramayı sağlayan etkileşimli sayaç ve sekmeli gezinme alanları.
- **Responsive (Mobil Uyumlu):** Tüm cihaz ekranlarına uyumlu yerleşim.
- **Teknoloji Yığını:** React, TypeScript, Vite, Vanilla CSS Modules.

## 🚀 Çalıştırma Adımları

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1. Bu proje klasörünün içinde olduğunuzdan emin olun (Bu dizinde `package.json` dosyası olmalıdır).
2. Proje bağımlılıklarını yüklemek için terminalde şu komutu çalıştırın:
   ```bash
   npm install
   ```
3. Geliştirme sunucusunu başlatmak için şu komutu çalıştırın (Projeyi Vite ile oluşturduğumuz için `npm start` yerine `npm run dev` kullanılır, ancak kolaylık sağlamak için `package.json` dosyasına start komutu da eklenmiştir):
   ```bash
   npm run dev
   ```
   *Alternatif olarak:* `npm start`
4. Terminalde beliren yerel sunucu bağlantısına (genellikle `http://localhost:5173`) tıklayarak projeyi tarayıcınızda görüntüleyebilirsiniz.

## 📂 Proje Yapısı

- `src/components/` - Yeniden kullanılabilir React bileşenleri
- `src/App.tsx` - Ana uygulama sayfası ve içerik yerleşimi
- `src/index.css` - Global stiller, CSS değişkenleri ve temalandırma

**Not:** Proje Vite ile oluşturulduğu için çalıştırma scripti `npm run dev`'dir. İstenirse `npm start` komutu da çalışacak şekilde ayarlanmıştır.
