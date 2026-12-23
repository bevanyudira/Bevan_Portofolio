<template>
  <section id="skills" class="skills">
    <div class="container">
      <h2 class="section-title">Skills & Technologies</h2>
      <p class="section-subtitle">Tools and frameworks I work with</p>

      <div class="group-grid">
        <div class="group-card" v-for="group in skillGroups" :key="group.title">
          <h3>{{ group.title }}</h3>
          <ul class="chip-list">
            <li class="chip" v-for="skill in group.items" :key="skill.name">
              <img
                v-if="skill.icon"
                :src="devicon(skill.icon)"
                alt=""
                :class="{ invert: skill.invert }"
                loading="lazy"
              />
              <span>{{ skill.name }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="core-skills">
        <h3>Core Skills</h3>
        <ul class="chip-list centered">
          <li class="chip core" v-for="skill in coreSkills" :key="skill">{{ skill }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}.svg`

const skill = (name, icon, invert = false) => ({ name, icon, invert })

const skillGroups = [
  {
    title: 'Languages',
    items: [
      skill('JavaScript', 'javascript/javascript-original'),
      skill('TypeScript', 'typescript/typescript-original'),
      skill('PHP', 'php/php-original'),
      skill('Python', 'python/python-original'),
      skill('SQL', 'azuresqldatabase/azuresqldatabase-original'),
    ],
  },
  {
    title: 'Backend',
    items: [
      skill('Node.js', 'nodejs/nodejs-original'),
      skill('Express.js', 'express/express-original', true),
      skill('Laravel', 'laravel/laravel-original'),
      skill('FastAPI', 'fastapi/fastapi-original'),
      skill('Flask', 'flask/flask-original', true),
      skill('Sequelize', 'sequelize/sequelize-original'),
      skill('SQLModel'),
    ],
  },
  {
    title: 'Frontend',
    items: [
      skill('Vue.js', 'vuejs/vuejs-original'),
      skill('Next.js', 'nextjs/nextjs-original'),
      skill('Tailwind CSS', 'tailwindcss/tailwindcss-original'),
      skill('Bootstrap', 'bootstrap/bootstrap-original'),
      skill('HTML5', 'html5/html5-original'),
      skill('CSS3', 'css3/css3-original'),
    ],
  },
  {
    title: 'Database',
    items: [
      skill('MySQL', 'mysql/mysql-original'),
      skill('PostgreSQL', 'postgresql/postgresql-original'),
      skill('SQL Server', 'microsoftsqlserver/microsoftsqlserver-original'),
      skill('SQLite', 'sqlite/sqlite-original'),
    ],
  },
  {
    title: 'DevOps & Tools',
    items: [
      skill('Docker', 'docker/docker-original'),
      skill('Portainer', 'portainer/portainer-original'),
      skill('Git', 'git/git-original'),
      skill('GitHub', 'github/github-original', true),
      skill('GitLab CI', 'gitlab/gitlab-original'),
      skill('Postman', 'postman/postman-original'),
      skill('Swagger', 'swagger/swagger-original'),
    ],
  },
  {
    title: 'Data & BI',
    items: [skill('Power BI'), skill('Power Query'), skill('Data Modeling'), skill('ETL')],
  },
]

const coreSkills = [
  'REST API Development',
  'Database Design',
  'Authentication & Authorization',
  'Role-Based Access Control',
]
</script>

<style scoped>
.skills {
  padding: 6rem 2rem;
  background: rgba(10, 10, 15, 0.8);
  position: relative;
  overflow: hidden;
}

.skills::before {
  content: '';
  position: absolute;
  top: 0;
  left: -50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(0, 255, 136, 0.05) 0%, transparent 70%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.section-title {
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #fff, #00ff88);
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

.group-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 3rem;
}

.group-card {
  background: rgba(20, 20, 30, 0.6);
  padding: 1.75rem;
  border-radius: 15px;
  border: 1px solid rgba(0, 255, 255, 0.15);
  transition: all 0.3s ease;
}

.group-card:hover {
  transform: translateY(-5px);
  border-color: rgba(0, 255, 255, 0.5);
  box-shadow: 0 10px 30px rgba(0, 255, 255, 0.15);
}

.group-card h3,
.core-skills h3 {
  color: #00ff88;
  font-size: 1.25rem;
  margin-bottom: 1.25rem;
  font-weight: 700;
}

.chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.chip-list.centered {
  justify-content: center;
}

.chip {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.9rem;
  border-radius: 50px;
  background: rgba(0, 255, 255, 0.08);
  border: 1px solid rgba(0, 255, 255, 0.25);
  color: #fff;
  font-size: 0.95rem;
  font-weight: 500;
}

.chip img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.chip img.invert {
  filter: brightness(0) invert(1);
}

.chip.core {
  color: #00ffff;
}

.core-skills {
  margin-top: 3rem;
  text-align: center;
}

@media (max-width: 968px) {
  .group-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .skills {
    padding: 4rem 1.5rem;
  }

  .section-title {
    font-size: 2.5rem;
  }

  .group-grid {
    grid-template-columns: 1fr;
  }
}
</style>
