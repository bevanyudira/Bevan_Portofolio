<template>
  <section id="projects" class="projects">
    <div class="container">
      <h2 class="section-title">My Projects</h2>
      <p class="section-subtitle">Some of my recent work</p>

      <div class="projects-grid">
        <div
          class="project-card"
          v-for="project in projects"
          :key="project.id"
          @click="openModal(project)"
        >
          <div class="project-image">
            <img :src="project.image" :alt="project.title" />
            <div class="project-overlay">
              <span class="view-details">View Details</span>
            </div>
          </div>
          <div class="project-content">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="project-tags">
              <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Detail -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="selectedProject" class="modal-overlay" @click="closeModal">
          <div class="modal-container" @click.stop>
            <button class="modal-close" @click="closeModal">✕</button>

            <div class="modal-content">
              <div class="modal-image">
                <img :src="selectedProject.image" :alt="selectedProject.title" />
              </div>

              <div class="modal-info">
                <h2>{{ selectedProject.title }}</h2>

                <div class="modal-tags">
                  <span v-for="tag in selectedProject.tags" :key="tag" class="tag">{{ tag }}</span>
                </div>

                <div class="modal-description">
                  <h3>📋 Description</h3>
                  <p>{{ selectedProject.description }}</p>
                </div>

                <div class="modal-details">
                  <h3>🔧 Technical Details</h3>
                  <ul>
                    <li v-for="detail in selectedProject.details" :key="detail">{{ detail }}</li>
                  </ul>
                </div>

                <div class="modal-features">
                  <h3>✨ Key Features</h3>
                  <ul>
                    <li v-for="feature in selectedProject.features" :key="feature">
                      {{ feature }}
                    </li>
                  </ul>
                </div>

                <div class="modal-links" v-if="selectedProject.github || selectedProject.demo">
                  <a
                    v-if="selectedProject.github"
                    :href="selectedProject.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-link"
                  >
                    💻 View Code
                  </a>
                  <a
                    v-if="selectedProject.demo"
                    :href="selectedProject.demo"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-link"
                  >
                    🚀 Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const selectedProject = ref(null)

const assetBase = import.meta.env.BASE_URL

const projects = ref([
  {
    id: 1,
    title: 'BITS Web Portal',
    description:
      'BITS (BI Tiga Serangkai) adalah portal web yang mengumpulkan dashboard Business Intelligence dari berbagai platform dalam satu tempat, dengan hak akses berdasarkan jabatan. Dikerjakan dalam tim berisi 4 orang; saya berperan sebagai Backend Developer.',
    image: `${assetBase}projects/bits-portal.svg`,
    tags: ['Node.js', 'Express', 'Vue.js', 'PostgreSQL', 'ASP.NET Core', 'Docker'],
    details: [
      'Peran saya: skema database, autentikasi dan otorisasi, API pengguna dan profil, sinkronisasi dashboard DevExpress, serta setup Docker',
      'Monorepo berisi REST API, portal pengguna, panel admin, dan server dashboard .NET',
      'Backend menggunakan Express 5 dan Sequelize di atas PostgreSQL, dengan migrasi dan seeder',
      'Autentikasi JWT, hashing password bcrypt, dan middleware peran admin/user',
      'Konfigurasi embed tiap dashboard dienkripsi dengan AES-256-GCM sebelum disimpan',
      'Server dashboard ASP.NET Core 8 dengan DevExpress Dashboard, diakses lewat proxy backend yang memeriksa hak akses',
      'Sinkronisasi definisi dashboard dari SQL Server ke PostgreSQL',
      'Frontend Vue 3, Vite, Pinia, CoreUI, dan PrimeVue, dengan proyek Android berbasis Capacitor',
      'Docker multi-stage dan Docker Compose untuk deployment',
    ],
    features: [
      'Satu portal untuk dashboard Power BI, Looker, Looker Studio, Metabase, Tableau, dan DevExpress',
      'Hak akses dashboard berdasarkan jabatan dan struktur organisasi',
      'Sidebar menu mengikuti hierarki organisasi dan akses pengguna',
      'Slideshow dashboard mode manual atau otomatis dengan layar penuh',
      'Preset slideshow per pengguna dengan pengurutan drag-and-drop',
      'Bagan organisasi interaktif dengan drag-and-drop dan ekspor ke PNG',
      'Manajemen perusahaan, departemen, jabatan, pengguna, dan menu dashboard',
      'Ekspor daftar pengguna ke Excel dan PDF',
      'Log aktivitas perubahan data oleh admin',
    ],
  },
  {
    id: 2,
    title: 'POS Tiga Serangkai',
    description:
      'Aplikasi kasir (Point of Sale) untuk operasional toko ritel. Transaksi disimpan di database lokal SQLite, sedangkan data master ditarik dari SQL Server pusat. Dikerjakan dalam tim berisi 4 orang; saya membangun fondasi backend pada fase awal.',
    image: `${assetBase}projects/pos-tigaserangkai.svg`,
    tags: ['Express', 'Vue.js', 'SQLite', 'SQL Server', 'Sequelize'],
    details: [
      'Peran saya: model data awal, sinkronisasi data master, logika checkout multi-pembayaran, dan pengelolaan sesi kasir',
      'Backend REST API Node.js dan Express 5 yang dipisah menjadi routes, controllers, middleware, helpers, dan models',
      'Frontend SPA Vue 3, Vite, Pinia, Tailwind CSS 4, dan Naive UI',
      'Database lokal SQLite dengan Sequelize, lengkap dengan migration dan seeder',
      'Sinkronisasi satu arah data master dari Microsoft SQL Server ke database lokal',
      'Autentikasi JWT dan hashing password bcrypt',
      'Sesi satu akun per mesin dengan session token dan heartbeat',
      'Proses checkout dan shift dibungkus transaksi database agar data konsisten',
      'Tim kemudian menyatukan UI dan API dalam versi Nuxt 4',
    ],
    features: [
      'Buka shift dengan modal awal dan tutup shift dengan perhitungan selisih kas',
      'Pencarian dan scan barang lewat kode, nama, barcode timbangan, atau kamera',
      'Pembayaran gabungan tunai, kartu, dan voucher dalam satu transaksi',
      'Perhitungan PPN dan diskon promo',
      'Member: scan kartu, penambahan poin, dan nomor kupon undian',
      'Tunda transaksi untuk melayani antrean berikutnya, lalu lanjutkan kembali',
      'Otorisasi supervisor untuk tindakan sensitif seperti hapus barang dan cetak ulang nota',
      'Cetak struk 80 mm lewat fitur cetak browser',
      'Laporan transaksi dengan filter dan ekspor CSV, serta dashboard harian',
    ],
  },
  {
    id: 3,
    title: 'Sistem Informasi Masyarakat',
    description:
      'Sistem Informasi Masyarakat (SIMAS) adalah aplikasi administrasi RT/RW untuk mengelola data warga, iuran, keuangan, program kerja, serta kritik dan saran. Dikembangkan secara tim; kontribusi utama saya adalah membangun ulang backend menjadi REST API.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766824775/sirtrw_iioqnu.png',
    tags: ['Laravel', 'MySQL', 'Sanctum', 'Swagger', 'Bootstrap', 'Chart.js'],
    details: [
      'Peran saya: membangun ulang backend menjadi REST API',
      'REST API menggunakan Laravel 10 (PHP 8.1+) dengan API resource controller',
      'Autentikasi berbasis Bearer token menggunakan Laravel Sanctum',
      'Database MySQL dengan struktur berjenjang RW, RT, warga, dan akun pengguna',
      'Dokumentasi API interaktif dengan Swagger (L5-Swagger)',
      'Format respons API yang seragam melalui helper khusus',
      'Factory dan Seeder untuk data development',
      'Antarmuka web Blade dan Bootstrap 5 yang mengonsumsi API dengan Axios',
      'Visualisasi dashboard dengan Chart.js',
    ],
    features: [
      'Login dan logout berbasis token, dengan aktivasi akun',
      'Pengajuan akun berdasarkan NIK warga yang sudah terdaftar',
      'Enam peran pengguna: Super Admin, Admin RW, Admin RT, Ketua RW, Ketua RT, dan Warga',
      'Pengelolaan data warga, RT, dan RW',
      'Manajemen iuran bulanan dan tambahan tingkat RT/RW',
      'Pembayaran iuran dari saldo dompet atau dengan unggah bukti transfer',
      'Dompet digital warga dengan top up (simulasi) dan riwayat transaksi',
      'Pencatatan dan cetak laporan pemasukan serta pengeluaran kas',
      'Program kerja RT/RW dengan gambar dan status pelaksanaan',
      'Kritik dan saran dengan pelacakan status',
    ],
    github: 'https://github.com/bevanyudira/SI_RTRW',
  },
  {
    id: 4,
    title: 'Sistem Informasi Pajak Bumi dan Bangunan',
    description:
      'Platform web full-stack untuk pengelolaan data PBB: wajib pajak memverifikasi kepemilikan lewat NOP lalu melihat tagihan dan SPPT miliknya, sementara admin memantau realisasi dan tunggakan. Dibangun secara tim; saya mengerjakan modul SPOP, peta GIS, serta penyempurnaan Docker dan Google OAuth.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766818997/ipbb_dp1wmm.png',
    tags: ['Next.js', 'FastAPI', 'TypeScript', 'MySQL', 'Leaflet', 'Docker'],
    details: [
      'Peran saya: modul SPOP, peta GIS, serta penyempurnaan Docker dan Google OAuth',
      'Frontend Next.js 15 dengan React 19 dan TypeScript',
      'Backend REST API FastAPI (Python 3.12) dengan SQLModel/SQLAlchemy async dan validasi Pydantic',
      'Database MySQL 8.0 dengan migrasi Alembic',
      'Autentikasi JWT (access dan refresh token) serta login Google OAuth 2.0',
      'UI dengan Tailwind CSS 4, komponen Radix UI, dan grafik Recharts',
      'Shapefile diolah dengan GeoPandas, disimpan di MySQL, dan disajikan sebagai GeoJSON ke peta Leaflet',
      'Docker Compose untuk MySQL, backend, frontend, dan phpMyAdmin',
    ],
    features: [
      'Registrasi dan login dengan email atau akun Google',
      'Verifikasi wajib pajak berdasarkan NOP dan nama',
      'Detail SPPT per tahun pajak beserta NJOP, PBB terutang, dan riwayat pembayaran',
      'Perhitungan denda keterlambatan',
      'Cetak ringkasan tagihan dan SPPT dari browser',
      'Pendaftaran dan pembaruan data objek pajak (SPOP) dengan pilihan wilayah berjenjang',
      'Peta bidang objek pajak berdasarkan NOP',
      'Dashboard admin: ketetapan, realisasi, dan tunggakan dengan filter tahun dan kecamatan',
      'Manajemen pengguna oleh admin',
    ],
  },
  {
    id: 5,
    title: 'Notes App',
    description:
      'Aplikasi manajemen catatan berbasis REST API Laravel dengan autentikasi, kategori, tag, dan attachment. Dilengkapi frontend SPA Vue.js, dokumentasi Swagger, Docker Compose, serta monitoring cAdvisor, Prometheus, dan Grafana.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766818997/notes_app_e1xcrn.png',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Docker'],
    details: [
      'REST API menggunakan Laravel 11 (PHP 8.2)',
      'Database MySQL 8.0 dengan foreign key constraints',
      'Autentikasi API berbasis Bearer token dengan Laravel Sanctum',
      'Dokumentasi API interaktif dengan Swagger/OpenAPI (L5-Swagger)',
      'Frontend Vue.js 3 dengan Pinia dan Vue Router',
      'UI menggunakan Tailwind CSS dan Flowbite',
      'Docker Compose dengan 7 layanan, termasuk Nginx dan phpMyAdmin',
      'Metrik container: cAdvisor, Prometheus, dan Grafana',
      'GitLab CI/CD dengan stage build, test, dan deploy manual',
    ],
    features: [
      'Register, login, dan logout berbasis token',
      'CRUD catatan dengan banyak attachment per catatan',
      'Kategori serta tag berwarna dengan relasi many-to-many',
      'Pencarian tag berdasarkan nama dan filter berdasarkan warna',
      'Pagination pada daftar tag dan attachment',
      'Upload attachment maksimal 5 MB dengan whitelist tipe file dan download',
      'Penanda pin untuk catatan penting (lewat API)',
      'Migrasi database otomatis saat container dijalankan',
    ],
    github: 'https://gitlab.com/bevanyudira/UTSkepl',
  },
  {
    id: 6,
    title: 'Stunting Detection',
    description:
      'Aplikasi web untuk skrining stunting pada anak. Sistem menghitung Z-score tinggi badan menurut umur secara otomatis berdasarkan data referensi WHO, lalu menyimpan riwayat pengukuran.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766818997/stunting_hsom28.png',
    tags: ['Laravel', 'SQLite', 'Bootstrap', 'Axios'],
    details: [
      'Dibangun dengan Laravel 11 sebagai backend framework',
      'Database SQLite yang ringan dan portabel',
      'Frontend Bootstrap 5 yang responsif',
      'RESTful API dengan JSON response',
      'Eloquent ORM untuk manajemen data',
      'Axios untuk komunikasi asynchronous dengan API',
      'Form validation untuk menjaga keakuratan data',
    ],
    features: [
      'Input data anak (nama, jenis kelamin, umur, tinggi badan)',
      'Perhitungan Z-score otomatis (pendekatan dari median dan ±2 SD)',
      'Deteksi status gizi: Normal, Stunting, Stunting Berat, atau Tinggi',
      'Tabel referensi WHO untuk usia 0-6, 12, 24, 36, 48, dan 60 bulan',
      'Riwayat pengukuran yang diperbarui otomatis dengan badge warna status',
      'Toast notification untuk feedback pengguna',
    ],
  },
  {
    id: 7,
    title: 'Katalog Buku Digital',
    description:
      'REST API dan aplikasi web untuk manajemen katalog buku digital. API diamankan dengan Laravel Sanctum, antarmuka web memakai autentikasi sesi, dan setiap pengguna mengelola koleksi bukunya sendiri.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766818997/buku_hffwhd.png',
    tags: ['Laravel', 'MySQL', 'Tailwind CSS', 'Docker'],
    details: [
      'Framework Laravel 11 dengan PHP 8.2+',
      'Laravel Sanctum untuk autentikasi API berbasis token',
      'Database MySQL dengan migration dan seeder',
      'Dua antarmuka: REST API dan aplikasi web',
      'Blade templating dengan Tailwind CSS',
      'Docker Compose 3 layanan: PHP 8.2 + Apache, MySQL 8.0, dan phpMyAdmin',
      'Postman collection untuk pengujian API',
    ],
    features: [
      'Register, login, dan logout',
      'CRUD data buku',
      'Pengecekan kepemilikan pada daftar, ubah, dan hapus buku',
      'Pagination daftar buku di antarmuka web',
      'Validasi input pada form web',
      'Opsi "remember me" saat login',
      'Data contoh buku Indonesia lewat seeder',
    ],
    github: 'https://gitlab.com/bevanyudira/crudbuku_api',
  },
  {
    id: 8,
    title: 'Movie App',
    description:
      'Aplikasi web katalog film untuk latihan konsep Laravel: routing, controller, Blade component, middleware, dan Form Request. Data film disimpan sebagai array di aplikasi (tanpa database).',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766825909/movie_edv3qg.png',
    tags: ['Laravel', 'Blade', 'Tailwind CSS'],
    details: [
      'Dibangun menggunakan Laravel 11 dengan arsitektur MVC',
      'Blade Template Engine dengan component yang dapat dipakai ulang',
      'Route group dengan prefix dan named route',
      'Custom middleware sebagai latihan alur request',
      'Validasi form dengan Form Request dan pesan berbahasa Indonesia',
      'Tailwind CSS via CDN untuk styling',
    ],
    features: [
      'Katalog film dengan poster, deskripsi, tanggal rilis, cast, dan genre',
      'Alur tambah, lihat, edit, dan hapus film (tanpa penyimpanan permanen)',
      'Halaman detail film',
      'Komponen card film, header, dan sidebar',
      'Tampilan grid katalog yang responsif',
    ],
  },
  {
    id: 9,
    title: 'ToDo List App',
    description:
      'Aplikasi ToDo List yang dibangun dengan Vue.js 3 Composition API, dilengkapi pipeline GitLab CI untuk build otomatis. Pengguna dapat menambah, menandai selesai, dan menghapus tugas harian.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766825908/TODOlist_hld1ey.png',
    tags: ['Vue.js', 'Vite', 'GitLab CI'],
    details: [
      'Vue.js 3 dengan Composition API dan script setup',
      'Vite sebagai build tool',
      'ESLint dan Prettier untuk kualitas dan konsistensi kode',
      'Pipeline GitLab CI (Node 20) yang menjalankan build dan menyimpan hasilnya sebagai artifact',
    ],
    features: [
      'Tambah tugas lewat tombol atau Enter, dengan validasi input kosong',
      'Tandai tugas selesai dengan checkbox dan efek coret',
      'Hapus tugas yang tidak diperlukan',
      'Update langsung tanpa reload halaman',
      'Tampilan responsif',
    ],
    github: 'https://gitlab.com/bevanyudira/todolistvue-cicd',
  },
  {
    id: 10,
    title: 'Obesity Prediction System',
    description:
      'Sistem prediksi level obesitas berbasis machine learning dengan 5 algoritma klasifikasi dan akurasi hingga 95%. Laravel menangani antarmuka dan riwayat prediksi, sedangkan Flask menjalankan model scikit-learn sebagai layanan terpisah.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766828902/obesity_aianm0.png',
    tags: ['Laravel', 'Flask', 'scikit-learn', 'MySQL', 'Tailwind CSS', 'Alpine.js'],
    details: [
      'Arsitektur memisahkan web service (Laravel) dan ML service (Flask)',
      'Backend Laravel 11 (PHP 8.2+) dengan endpoint REST API',
      'Komunikasi server-to-server dari Laravel ke Flask lewat HTTP client',
      'Preprocessing data dengan StandardScaler dan LabelEncoder',
      'Dataset 2.087 baris (setelah duplikat dihapus) dengan 16 fitur',
      'Database menyimpan riwayat input, hasil, confidence, dan probabilitas',
      'Frontend Tailwind CSS dan Alpine.js, dengan Vite sebagai build tool',
    ],
    features: [
      'Prediksi dengan Logistic Regression, KNN, Decision Tree, Random Forest, atau AdaBoost',
      'Random Forest mencapai akurasi tertinggi 95,22% dengan precision 95,27%',
      'Klasifikasi ke dalam 7 kategori, dari Insufficient Weight hingga Obesity Type III',
      'Hasil menampilkan confidence dan probabilitas tiap kelas',
      'Endpoint prediksi dengan semua model sekaligus dan statistik prediksi',
      'Riwayat prediksi berpaginasi',
      'Health check untuk memantau status ML service',
    ],
    github: 'https://github.com/bevanyudira/Obesity_Prediction',
  },
])

const openModal = (project) => {
  selectedProject.value = project
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedProject.value = null
  document.body.style.overflow = 'auto'
}
</script>

<style scoped>
.projects {
  padding: 6rem 2rem;
  background: rgba(15, 15, 20, 0.5);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #fff, #00ffff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background: linear-gradient(135deg, #00ffff, #00ff88);
  border-radius: 2px;
}

.section-subtitle {
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 1.1rem;
  margin-bottom: 4rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  margin-top: 3rem;
}

.project-card {
  background: rgba(20, 20, 30, 0.6);
  border-radius: 15px;
  overflow: hidden;
  border: 1px solid rgba(0, 255, 255, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.project-card:hover {
  transform: translateY(-10px);
  border-color: rgba(0, 255, 255, 0.4);
  box-shadow: 0 20px 50px rgba(0, 255, 255, 0.2);
}

.project-image {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.1);
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.view-details {
  color: #0a0a0f;
  font-weight: 700;
  font-size: 1.1rem;
  padding: 1rem 2rem;
  background: #fff;
  border-radius: 50px;
}

.project-content {
  padding: 2rem;
}

.project-content h3 {
  color: #fff;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.project-content p {
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: rgba(0, 255, 255, 0.1);
  color: #00ffff;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  border: 1px solid rgba(0, 255, 255, 0.3);
  font-weight: 500;
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .projects {
    padding: 4rem 1.5rem;
  }

  .section-title {
    font-size: 2.5rem;
  }

  .project-image {
    height: 200px;
  }

  .project-content {
    padding: 1.5rem;
  }

  .project-content h3 {
    font-size: 1.3rem;
  }
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(10px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  overflow-y: auto;
}

.modal-container {
  background: rgba(20, 20, 30, 0.95);
  border-radius: 20px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  border: 1px solid rgba(0, 255, 255, 0.3);
  box-shadow: 0 20px 60px rgba(0, 255, 255, 0.3);
}

.modal-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: #fff;
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10;
}

.modal-close:hover {
  background: rgba(0, 255, 255, 0.2);
  transform: rotate(90deg);
}

.modal-content {
  display: flex;
  flex-direction: column;
}

.modal-image {
  width: 100%;
  height: 400px;
  overflow: hidden;
  border-radius: 20px 20px 0 0;
}

.modal-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-info {
  padding: 3rem;
}

.modal-info h2 {
  font-size: 2.5rem;
  background: linear-gradient(135deg, #fff, #00ffff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1.5rem;
}

.modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 2rem;
}

.modal-tags .tag {
  background: rgba(0, 255, 255, 0.15);
  color: #00ffff;
  padding: 0.6rem 1.2rem;
  border-radius: 25px;
  font-size: 0.9rem;
  border: 1px solid rgba(0, 255, 255, 0.4);
  font-weight: 600;
}

.modal-description,
.modal-details,
.modal-features {
  margin-bottom: 2rem;
}

.modal-info h3 {
  color: #00ff88;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.modal-description p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.8;
  font-size: 1.05rem;
}

.modal-details ul,
.modal-features ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.modal-details li,
.modal-features li {
  color: rgba(255, 255, 255, 0.8);
  padding: 0.8rem 0;
  padding-left: 2rem;
  position: relative;
  line-height: 1.6;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.modal-details li:last-child,
.modal-features li:last-child {
  border-bottom: none;
}

.modal-details li::before,
.modal-features li::before {
  content: '▹';
  position: absolute;
  left: 0;
  color: #00ffff;
  font-size: 1.2rem;
}

.modal-links {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.btn-link {
  flex: 1;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #00ffff, #00ff88);
  color: #0a0a0f;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 700;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 5px 20px rgba(0, 255, 255, 0.3);
}

.btn-link:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(0, 255, 255, 0.5);
}

/* Modal Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9);
}

/* Responsive Modal */
@media (max-width: 768px) {
  .modal-overlay {
    padding: 1rem;
  }

  .modal-image {
    height: 250px;
  }

  .modal-info {
    padding: 2rem 1.5rem;
  }

  .modal-info h2 {
    font-size: 2rem;
  }

  .modal-info h3 {
    font-size: 1.1rem;
  }

  .modal-links {
    flex-direction: column;
  }
}
</style>
