<template>
  <section id="experience" class="experience">
    <div class="container">
      <h2 class="section-title">Experience</h2>

      <div class="work-list">
        <article class="work-card" v-for="job in jobs" :key="job.company">
          <div class="work-header">
            <div>
              <h3>{{ job.role }}</h3>
              <p class="company">{{ job.company }}</p>
            </div>
            <span class="period">{{ job.period }}</span>
          </div>
          <ul>
            <li v-for="point in job.points" :key="point">{{ point }}</li>
          </ul>
        </article>
      </div>

      <h3 class="subsection-title">Organization</h3>
      <div class="org-grid">
        <article class="org-card" v-for="org in organizations" :key="org.name">
          <h4>{{ org.name }}</h4>
          <p class="org-role">{{ org.role }}</p>
          <p class="period">{{ org.period }}</p>
          <p class="org-desc">{{ org.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const jobs = [
  {
    role: 'Data Analyst Intern',
    company: 'PT Pertamina EP Cepu',
    period: 'September 2026 - Present',
    points: [
      'Menggabungkan dan membersihkan 1.200+ data produksi minyak dan gas per jam dari 50+ sheet Excel dengan Power Query',
      'Merancang model data star schema di Power BI yang menghubungkan tabel fakta produksi dengan dimensi tanggal dan waktu',
      'Membangun dashboard Power BI interaktif untuk KPI Gas, Condensate, H2O, dan H2S dengan grafik tren per jam',
      'Mengintegrasikan sumber data SQL Server ke Power BI untuk otomatisasi pemantauan dan pelaporan produksi harian',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'PT Tiga Serangkai Pustaka Mandiri',
    period: 'February 2026 - June 2026',
    points: [
      'Mengembangkan backend sistem internal berdasarkan kebutuhan bisnis',
      'Membuat dan mendokumentasikan 90+ endpoint REST API pada dua sistem enterprise',
      'Merancang database relasional di PostgreSQL, SQLite, dan MS SQL Server untuk hak akses, transaksi, dan operasional',
      'Merilis dua sistem produksi: portal BITS (TSSO) untuk 100+ karyawan dan sistem POS terpusat',
    ],
  },
]

const organizations = [
  {
    name: 'BEM KM UGM',
    role: 'Community Social Staff',
    period: 'May 2024 - January 2025',
    description:
      'Berkolaborasi lintas divisi menjalankan program pengabdian tingkat universitas dan mengoordinasikan kegiatannya.',
  },
  {
    name: 'ASSETS',
    role: 'Staff Interests and Talents',
    period: 'February 2024 - January 2025',
    description:
      'Mengoordinasikan program pengembangan bakat mahasiswa, termasuk logistik acara dan keterlibatan peserta.',
  },
  {
    name: 'KMTEDI',
    role: 'Community Social Staff',
    period: 'February 2024 - January 2025',
    description:
      'Mengoordinasikan program pengabdian masyarakat dan komunikasi tim untuk acara departemen.',
  },
  {
    name: 'MISA Kampus UGM',
    role: 'Staff Human Resource Development',
    period: 'September 2023 - December 2024',
    description:
      'Mengelola administrasi anggota dan mendukung program pengembangan internal organisasi.',
  },
]
</script>

<style scoped>
.experience {
  padding: 6rem 2rem;
  background: rgba(10, 10, 15, 0.6);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 4rem;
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

.work-list {
  display: grid;
  gap: 2rem;
}

.work-card,
.org-card {
  background: rgba(20, 20, 30, 0.6);
  border-radius: 15px;
  border: 1px solid rgba(0, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.work-card {
  padding: 2rem;
  border-left: 3px solid #00ffff;
}

.work-card:hover,
.org-card:hover {
  border-color: rgba(0, 255, 255, 0.5);
  box-shadow: 0 10px 30px rgba(0, 255, 255, 0.15);
}

.work-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.work-header h3 {
  color: #00ff88;
  font-size: 1.4rem;
  margin: 0 0 0.25rem;
}

.company {
  color: #fff;
  font-weight: 600;
}

.period {
  color: #00ffff;
  font-size: 0.9rem;
}

.work-card ul {
  margin: 0;
  padding-left: 1.2rem;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.8;
}

.subsection-title {
  font-size: 1.8rem;
  color: #fff;
  margin: 4rem 0 2rem;
  text-align: center;
}

.org-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.org-card {
  padding: 1.5rem;
}

.org-card h4 {
  color: #00ff88;
  font-size: 1.15rem;
  margin: 0 0 0.3rem;
}

.org-role {
  color: #fff;
  font-weight: 600;
  font-size: 0.95rem;
  margin-bottom: 0.3rem;
}

.org-desc {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-top: 0.75rem;
}

@media (max-width: 968px) {
  .org-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .experience {
    padding: 4rem 1.5rem;
  }

  .section-title {
    font-size: 2.5rem;
  }

  .work-card {
    padding: 1.5rem;
  }

  .org-grid {
    grid-template-columns: 1fr;
  }
}
</style>
