<template>
  <section id="about" class="section">
    <div class="wrap split">
      <h2 class="section-title">About Me</h2>

      <div>
        <p class="description">
          I am a Software Engineering Technology student at Universitas Gadjah Mada with experience
          building web applications, business systems, and BI dashboards. My focus is the backend:
          REST APIs with Node.js, Express, Laravel, and FastAPI, relational database design,
          authentication and access control, and deployment with Docker. I also prepare data and
          build dashboards with Power BI and Power Query.
        </p>

        <dl class="facts">
          <div>
            <dt>Contact</dt>
            <dd><a href="mailto:bevanpahlevi@gmail.com">bevanpahlevi@gmail.com</a></dd>
            <dd><a href="tel:+6289649185614">+62 896-4918-5614</a></dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>Karanganyar, Indonesia</dd>
            <dd>Undergraduate Student</dd>
          </div>
        </dl>

        <h3 class="subsection-title">Education History</h3>
        <ol class="schools">
          <li v-for="school in schools" :key="school.name">
            <p class="years">{{ school.years }}</p>
            <div>
              <h4>{{ school.degree }}</h4>
              <p>{{ school.name }}</p>
              <p v-if="school.grade" class="grade">{{ school.grade }}</p>
              <p class="note">{{ school.note }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup>
const schools = [
  {
    degree: 'D4 Software Engineering Technology',
    name: 'Universitas Gadjah Mada',
    years: '2023 - Present',
    grade: 'GPA 3.69 / 4.00',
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
.description {
  max-width: 62ch;
  font-size: clamp(1.1875rem, 1.6vw, 1.375rem);
  line-height: 1.6;
}

.facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
  margin: 3rem 0 clamp(3.5rem, 6vw, 5rem);
}

.facts dt {
  margin-bottom: 0.35rem;
  color: var(--soft);
}

.facts dd {
  overflow-wrap: anywhere;
}

.facts a {
  text-decoration: none;
}

.facts a:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.3em;
}

.schools {
  list-style: none;
}

.schools li {
  display: grid;
  grid-template-columns: 9.5rem minmax(0, 1fr);
  gap: 0.5rem 2rem;
  padding-block: 1.75rem;
  border-top: 1px solid var(--line);
}

.schools h4 {
  margin-bottom: 0.3rem;
  font-size: 1.375rem;
}

.years,
.note {
  color: var(--soft);
}

.years {
  padding-top: 0.15rem;
}

.grade {
  color: var(--wine);
  font-weight: 500;
}

.note {
  max-width: 60ch;
  margin-top: 0.75rem;
  font-size: 1rem;
}

@media (max-width: 600px) {
  .facts,
  .schools li {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
