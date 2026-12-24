# Portfolio Website - Bevan

Portfolio website profesional dengan desain minimalis dan responsif untuk Software Engineer.

## 🎨 Fitur

- ✨ **Desain Minimalis** - Tema grafit gelap bernada dingin, aksen biru, dan huruf Plus Jakarta Sans
- 📱 **Fully Responsive** - Tampilan optimal di semua ukuran layar
- 🎯 **Single Page Application** - Semua konten dalam satu halaman dengan smooth scrolling
- 🧭 **Smooth Navigation** - Navbar dengan animasi smooth scroll ke setiap section
- 💫 **Slider Project** - Berjalan sendiri, bisa digeser, dan bisa diklik untuk melihat detail
- ⚡ **Performance Optimized** - Build dengan Vite untuk kecepatan maksimal

## 📋 Sections

### 1. **Home / Hero Section**

- Tampilan nama dan role (Software Engineer)
- Kotak kode
- Tombol View My Work dan Contact Me
- Tombol Download CV muncul kalau `src/assets/cv.pdf` ada

### 2. **About Me**

- Deskripsi personal
- Informasi kontak (Email, Phone)
- Lokasi dan availability
- Timeline riwayat pendidikan

### 3. **Skills**

- Kategori yang bisa dipencet, masing-masing berisi ikon dan nama teknologi
- Daftar core skills

### 4. **Projects**

- Slider project dengan gambar
- Deskripsi setiap project
- Tags teknologi yang digunakan
- Popup detail teknis dan fitur

### 5. **Certificates**

- Showcase sertifikasi profesional
- Gambar sertifikat, 6 per halaman, dengan tautan verifikasi
- Detail issuer dan tahun

### 6. **Footer**

- Quick links
- Social media links
- Copyright info

## 🎨 Color Scheme

- **Latar**: `#0c0c0d`, dan `#111112` untuk bagian selang-seling
- **Teks**: `#f4f2ed`, dan `#aaa69e` untuk teks sekunder
- **Champagne**: `#d6c39c`

## 🛠️ Teknologi

- **Vue 3** - Framework JavaScript modern
- **Vite** - Build tool yang super cepat
- **CSS3** - Untuk styling dan animasi
- **Responsive Design** - Mobile-first approach

## 📦 Instalasi

1. Clone repository atau pastikan Anda berada di folder project

2. Install dependencies:

```bash
npm install
```

3. **PENTING**: Pastikan Node.js version Anda >= 20.19.0 atau >= 22.12.0

   Cek versi Node.js:

   ```bash
   node --version
   ```

   Jika versi Anda di bawah requirement, upgrade Node.js dari: https://nodejs.org/

4. Jalankan development server:

```bash
npm run dev
```

5. Build untuk production:

```bash
npm run build
```

## 📝 Kustomisasi

### Mengubah Data Personal

#### 1. **Hero Section** ([src/components/HeroSection.vue](src/components/HeroSection.vue))

- Ubah nama di bagian `<h1 class="name">`
- Ubah role di `<h2 class="role">`
- Ubah tagline sesuai keinginan

#### 2. **About Section** ([src/components/AboutSection.vue](src/components/AboutSection.vue))

- Edit deskripsi personal
- Ubah email, phone, dan lokasi
- Update riwayat pendidikan

#### 3. **Skills Section** ([src/components/SkillsSection.vue](src/components/SkillsSection.vue))

- Modifikasi array `skills` di `<script setup>`
- Tambah/hapus teknologi sesuai keahlian Anda

#### 4. **Projects Section** ([src/components/ProjectsSection.vue](src/components/ProjectsSection.vue))

- Update array `projects` dengan project Anda
- Ganti URL gambar dengan screenshot project asli
- Edit judul, deskripsi, dan tags

#### 5. **Certificates Section** ([src/components/CertificatesSection.vue](src/components/CertificatesSection.vue))

- Update array `certificates`
- Ganti gambar dengan foto sertifikat asli

### Mengubah Warna

Edit file [src/assets/base.css](src/assets/base.css) di bagian `:root`:

```css
:root {
  --bg: #0b0d11; /* Latar utama */
  --text: #f4f7fd; /* Warna teks */
  --accent: #93b8ff; /* Aksen untuk teks, ikon, dan garis */
  --primary: #2f62ee; /* Tombol dan tab yang aktif */
}
```

## 📱 Responsive Breakpoints

- **Desktop dan tablet**: > 860px
- **Mobile**: ≤ 860px

## 🚀 Deploy

Setelah build, folder `dist` berisi static files yang siap di-deploy ke:

- Vercel
- Netlify
- GitHub Pages
- Atau hosting lainnya

## 💡 Tips

1. **Gambar Project**: Gunakan gambar dengan resolusi minimal 800x600px untuk hasil terbaik
2. **Sertifikat**: Scan sertifikat dengan kualitas tinggi
3. **SEO**: Update meta tags di [index.html](index.html)
4. **Social Media**: Tambahkan link social media asli di Footer component

## 📄 Struktur File

```
src/
├── components/
│   ├── Navbar.vue              # Navigation bar
│   ├── HeroSection.vue         # Home section
│   ├── AboutSection.vue        # About section
│   ├── SkillsSection.vue       # Skills section
│   ├── ProjectsSection.vue     # Projects section
│   ├── CertificatesSection.vue # Certificates section
│   └── Footer.vue              # Footer
├── assets/
│   ├── base.css               # Base styles & theme
│   └── main.css               # Main styles
├── App.vue                    # Root component
└── main.js                    # Entry point
```

## 🎯 Fitur Tambahan yang Bisa Ditambahkan

- [ ] Dark/Light theme toggle
- [ ] Form kontak dengan EmailJS
- [ ] Blog section
- [ ] Testimonials
- [ ] Download CV button
- [ ] Loading animation
- [ ] Particle.js background effect
- [ ] Internationalization (i18n) untuk multi-bahasa

## 📞 Support

Jika ada pertanyaan atau butuh bantuan, silakan hubungi atau buat issue di repository.

---

**Made with ❤️ using Vue 3 + Vite**
