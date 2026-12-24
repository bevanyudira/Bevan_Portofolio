<template>
  <section id="experience" class="section">
    <div class="container">
      <h2 class="section-title">Experience</h2>

      <div class="work-grid">
        <article class="card work-card" v-for="job in jobs" :key="job.company">
          <span class="badge">
            <img :src="`${assetBase}logos/${job.logo}`" :alt="`Logo ${job.company}`" />
          </span>
          <div>
            <h3>{{ job.role }}</h3>
            <p>{{ job.company }}</p>
            <p class="period" :class="{ current: job.current }">{{ job.period }}</p>
          </div>
        </article>
      </div>

      <h3 class="subsection-title">Organization</h3>
      <div class="org-grid">
        <article class="card org-card" v-for="org in organizations" :key="org.name">
          <h4>{{ org.name }}</h4>
          <p>{{ org.role }}</p>
          <p class="period">{{ org.period }}</p>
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
    logo: 'pertamina-ep-cepu.webp',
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
.work-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: clamp(3rem, 6vw, 4.5rem);
}

.work-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem;
}

.badge {
  flex: none;
  width: 164px;
  height: 100px;
  padding: 0.75rem;
  border-radius: 8px;
  background: #f4f2ed;
}

.badge img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.work-card h3 {
  font-size: 1.3125rem;
}

.period {
  color: var(--soft);
  font-size: 1rem;
}

.work-card .period {
  margin-top: 0.5rem;
}

.period.current {
  color: var(--champagne);
}

.subsection-title {
  margin: clamp(3rem, 6vw, 4.5rem) 0 1.75rem;
  font-size: 1.5rem;
  text-align: center;
}

.org-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.org-card {
  display: flex;
  flex-direction: column;
  padding: 1.6rem 1.25rem;
  text-align: center;
}

.org-card h4 {
  margin-bottom: 0.4rem;
  font-size: 1.125rem;
}

.org-card p {
  font-size: 1rem;
  line-height: 1.45;
}

.org-card .period {
  margin-top: auto;
  padding-top: 0.75rem;
}

@media (max-width: 968px) {
  .work-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .org-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .work-card {
    gap: 1.1rem;
    padding: 1.1rem;
  }

  .badge {
    width: 104px;
    height: 76px;
    padding: 0.5rem;
  }

  .work-card h3 {
    font-size: 1.125rem;
  }

  .org-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
