<template>
  <section id="experience" class="experience">
    <div class="container">
      <h2 class="section-title">Experience</h2>

      <div class="work-grid">
        <article class="work-card" v-for="job in jobs" :key="job.company">
          <span class="badge">
            <img :src="`${assetBase}logos/${job.logo}`" :alt="`Logo ${job.company}`" />
            <span v-if="job.logoCaption" class="badge-caption">{{ job.logoCaption }}</span>
          </span>
          <div class="work-info">
            <h3>{{ job.role }}</h3>
            <p class="company">{{ job.company }}</p>
            <p class="period" :class="{ current: job.current }">{{ job.period }}</p>
          </div>
        </article>
      </div>

      <h3 class="subsection-title">Organization</h3>
      <div class="org-grid">
        <article class="org-card" v-for="org in organizations" :key="org.name">
          <h4>{{ org.name }}</h4>
          <p class="org-role">{{ org.role }}</p>
          <p class="org-period">{{ org.period }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const assetBase = import.meta.env.BASE_URL

const jobs = [
  {
    role: 'Data Analyst Intern',
    company: 'PT Pertamina EP Cepu',
    period: 'Sep 2026 - Present',
    logo: 'pertamina.svg',
    logoCaption: 'EP CEPU',
    current: true,
  },
  {
    role: 'Web Developer Intern',
    company: 'PT Tiga Serangkai Pustaka Mandiri',
    period: 'Feb 2026 - Jun 2026',
    logo: 'tiga-serangkai.png',
  },
]

const organizations = [
  { name: 'BEM KM UGM', role: 'Community Social Staff', period: 'May 2024 - Jan 2025' },
  { name: 'ASSETS', role: 'Staff Interests and Talents', period: 'Feb 2024 - Jan 2025' },
  { name: 'KMTEDI', role: 'Community Social Staff', period: 'Feb 2024 - Jan 2025' },
  {
    name: 'MISA Kampus UGM',
    role: 'Staff Human Resource Development',
    period: 'Sep 2023 - Dec 2024',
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

.work-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.work-card,
.org-card {
  background: rgba(20, 20, 30, 0.6);
  border-radius: 15px;
  border: 1px solid rgba(0, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.work-card {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.75rem;
}

.work-card:hover,
.org-card:hover {
  transform: translateY(-5px);
  border-color: rgba(0, 255, 255, 0.5);
  box-shadow: 0 10px 30px rgba(0, 255, 255, 0.15);
}

.badge {
  flex-shrink: 0;
  flex-direction: column;
  gap: 0.35rem;
  width: 120px;
  height: 76px;
  padding: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background: #fff;
}

.badge-caption {
  color: #16377a;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  line-height: 1;
}

.badge img {
  width: 100%;
  flex: 1;
  min-height: 0;
  object-fit: contain;
}

.work-info h3 {
  color: #00ff88;
  font-size: 1.3rem;
  margin: 0 0 0.25rem;
}

.company {
  color: #fff;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.period {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.85rem;
  border-radius: 50px;
  background: rgba(0, 255, 255, 0.08);
  color: #00ffff;
  font-size: 0.85rem;
  font-weight: 600;
}

.period.current::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #00ff88;
  box-shadow: 0 0 8px #00ff88;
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
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  border-top: 3px solid #00ffff;
}

.org-card h4 {
  color: #00ff88;
  font-size: 1.15rem;
  margin: 0 0 0.4rem;
}

.org-role {
  color: #fff;
  font-size: 0.95rem;
  margin-bottom: 0.75rem;
}

.org-period {
  color: #00ffff;
  font-size: 0.85rem;
  margin-top: auto;
}

@media (max-width: 968px) {
  .work-grid {
    grid-template-columns: 1fr;
  }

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
    padding: 1.25rem;
    gap: 1rem;
  }

  .badge {
    width: 76px;
    height: 56px;
    padding: 0.5rem;
  }

  .badge-caption {
    font-size: 0.6rem;
  }

  .org-grid {
    grid-template-columns: 1fr;
  }
}
</style>
