<template>
  <section id="about" class="section raised">
    <div class="container">
      <h2 class="section-title">About Me</h2>

      <div class="about-content">
        <div>
          <p class="description">
            I am a Software Engineering Technology student at Universitas Gadjah Mada with
            experience building
            <strong>web applications, business systems, and BI dashboards</strong>. I work across
            the stack: <strong>responsive interfaces</strong> with Vue.js, Next.js, and Tailwind
            CSS, <strong>REST APIs</strong> with Node.js, Express, Laravel, and FastAPI,
            <strong>relational database design</strong>,
            <strong>authentication and access control</strong>, and deployment with
            <strong>Docker</strong>. I also prepare data and build dashboards with
            <strong>Power BI and Power Query</strong>.
          </p>

          <div class="info-grid">
            <div class="card info-card">
              <AppIcon name="mail" />
              <h3>Contact</h3>
              <p><a href="mailto:bevanpahlevi@gmail.com">bevanpahlevi@gmail.com</a></p>
              <p><a href="tel:+6289649185614">+62 896-4918-5614</a></p>
            </div>

            <div class="card info-card">
              <AppIcon name="pin" />
              <h3>Location</h3>
              <p>Karanganyar, Indonesia</p>
              <p>Undergraduate Student</p>
            </div>
          </div>
        </div>

        <div>
          <h3 class="subsection-title"><AppIcon name="school" /> Education History</h3>
          <ol class="timeline">
            <li v-for="school in schools" :key="school.name">
              <div class="card school">
                <h4>{{ school.degree }}</h4>
                <p class="institution">{{ school.name }}</p>
                <p class="year">{{ school.years }}</p>
                <p class="note">{{ school.note }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import AppIcon from './AppIcon.vue'

const schools = [
  {
    degree: 'D4 Software Engineering Technology',
    name: 'Universitas Gadjah Mada',
    years: '2023 - Present · GPA 3.76 / 4.00',
    note: 'Relevant coursework: Software Engineering, Systems Analysis & Design, Software Testing, Project Management, Database Systems, Data Structures, Object-Oriented Programming, Cloud Computing.',
  },
  {
    degree: 'Senior High School',
    name: 'SMA Negeri 1 Karanganyar',
    years: '2020 - 2023',
    note: 'Science Major with focus on Mathematics and Physics',
  },
]
</script>

<style scoped>
.about-content {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4rem;
  margin-top: clamp(3rem, 6vw, 4.5rem);
}

.description {
  font-size: 1.125rem;
  line-height: 1.85;
  color: var(--soft);
}

.description strong {
  color: var(--text);
  font-weight: 600;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 2.5rem;
}

.info-card {
  padding: 1.75rem;
}

.info-card .icon,
.subsection-title .icon {
  color: var(--accent);
}

.info-card .icon {
  width: 46px;
  height: 46px;
  padding: 11px;
  border-radius: 12px;
  background: var(--accent-tint);
}

.info-card h3 {
  margin: 1.1rem 0 0.5rem;
  font-size: 1.125rem;
}

.info-card p {
  color: var(--soft);
  font-size: 1rem;
  overflow-wrap: anywhere;
}

.info-card a:hover {
  color: var(--accent);
}

.subsection-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.75rem;
  font-size: 1.5rem;
}

.timeline {
  display: grid;
  gap: 1.25rem;
  padding-left: 2.25rem;
  border-left: 1px solid var(--line-strong);
}

.timeline li {
  position: relative;
}

.timeline li::before {
  content: '';
  position: absolute;
  top: 2rem;
  left: calc(-2.25rem - 5px);
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 6px var(--bg-raised);
}

.school {
  padding: 1.6rem 1.75rem;
}

.school h4 {
  font-size: 1.25rem;
}

.institution {
  margin-top: 0.25rem;
}

.year {
  color: var(--accent);
  font-size: 1rem;
  font-weight: 500;
}

.note {
  margin-top: 0.75rem;
  color: var(--soft);
  font-size: 1rem;
}

@media (max-width: 968px) {
  .about-content {
    grid-template-columns: minmax(0, 1fr);
    gap: 3.5rem;
  }
}

@media (max-width: 560px) {
  .info-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .timeline {
    margin-left: 5px;
    padding-left: 1.5rem;
  }

  .timeline li::before {
    left: calc(-1.5rem - 5px);
  }
}
</style>
