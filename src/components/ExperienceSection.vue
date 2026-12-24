<template>
  <section id="experience" class="section experience">
    <div class="wrap split">
      <h2 class="section-title">Experience</h2>

      <div>
        <ul class="jobs">
          <li v-for="job in jobs" :key="job.company">
            <img :src="`${assetBase}logos/${job.logo}`" :alt="`Logo ${job.company}`" />
            <div>
              <h3>{{ job.role }}</h3>
              <p>{{ job.company }}</p>
            </div>
            <p class="period" :class="{ current: job.current }">{{ job.period }}</p>
          </li>
        </ul>

        <h3 class="subsection-title">Organization</h3>
        <ul class="organizations">
          <li v-for="org in organizations" :key="org.name">
            <h4>{{ org.name }}</h4>
            <p>{{ org.role }}</p>
            <p class="period">{{ org.period }}</p>
          </li>
        </ul>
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
.experience {
  padding-top: 0;
  scroll-margin-top: 3.5rem;
}

.jobs {
  margin-bottom: clamp(3.5rem, 6vw, 5rem);
}

.jobs li,
.organizations li {
  display: grid;
  align-items: center;
  border-top: 1px solid var(--line);
}

.jobs li {
  grid-template-columns: 10rem minmax(0, 1fr) 11rem;
  gap: 1rem 2.25rem;
  padding-block: 2rem;
}

.jobs img {
  width: 100%;
  height: 76px;
  object-fit: contain;
  object-position: left center;
}

.jobs h3 {
  margin-bottom: 0.25rem;
  font-size: 1.625rem;
}

.organizations li {
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr) 11rem;
  gap: 0.25rem 2rem;
  padding-block: 1.15rem;
}

.organizations h4 {
  font-size: 1.25rem;
}

.period {
  color: var(--soft);
  text-align: right;
  white-space: nowrap;
}

.period.current {
  color: var(--wine);
  font-weight: 500;
}

@media (max-width: 700px) {
  .jobs li,
  .organizations li {
    grid-template-columns: minmax(0, 1fr);
  }

  .period {
    text-align: left;
  }

  .jobs img {
    width: 9.5rem;
    height: 64px;
  }
}
</style>
