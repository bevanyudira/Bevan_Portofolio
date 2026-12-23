<template>
  <section id="skills" class="skills">
    <div class="container">
      <h2 class="section-title">Skills & Technologies</h2>
      <p class="section-subtitle">Tools and frameworks I work with</p>

      <div class="tab-list" role="tablist" aria-label="Skill categories">
        <button
          v-for="(group, index) in skillGroups"
          :id="`skill-tab-${index}`"
          :key="group.title"
          ref="tabButtons"
          type="button"
          role="tab"
          class="tab"
          :class="{ active: index === activeIndex }"
          :aria-selected="index === activeIndex"
          aria-controls="skill-panel"
          :tabindex="index === activeIndex ? 0 : -1"
          @click="activeIndex = index"
          @keydown.left.prevent="moveTab(-1)"
          @keydown.right.prevent="moveTab(1)"
        >
          {{ group.title }}
        </button>
      </div>

      <div
        id="skill-panel"
        class="tab-panel"
        role="tabpanel"
        :aria-labelledby="`skill-tab-${activeIndex}`"
      >
        <Transition name="fade" mode="out-in">
          <ul class="tile-list" :key="activeIndex">
            <li class="tile" v-for="skill in skillGroups[activeIndex].items" :key="skill.name">
              <img
                v-if="skill.icon"
                :src="devicon(skill.icon)"
                alt=""
                :class="{ invert: skill.invert }"
              />
              <span v-else class="monogram" aria-hidden="true">{{ initials(skill.name) }}</span>
              <span class="tile-name">{{ skill.name }}</span>
            </li>
          </ul>
        </Transition>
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
import { ref } from 'vue'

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

const activeIndex = ref(0)
const tabButtons = ref([])

const moveTab = (step) => {
  activeIndex.value = (activeIndex.value + step + skillGroups.length) % skillGroups.length
  tabButtons.value[activeIndex.value].focus()
}

const initials = (name) =>
  name.includes(' ')
    ? name
        .split(' ')
        .map((word) => word[0])
        .join('')
    : name.slice(0, 3).toUpperCase()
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

.tab-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 3rem;
}

.tab {
  padding: 0.7rem 1.4rem;
  border-radius: 50px;
  border: 1px solid rgba(0, 255, 255, 0.3);
  background: rgba(20, 20, 30, 0.6);
  color: rgba(255, 255, 255, 0.75);
  font: inherit;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab:hover {
  color: #00ffff;
  border-color: rgba(0, 255, 255, 0.7);
}

.tab.active {
  background: linear-gradient(135deg, #00ffff, #00ff88);
  border-color: transparent;
  color: #0a0a0f;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.35);
}

.tab:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

.tab-panel {
  margin-top: 2rem;
  min-height: 320px;
  padding: 2.5rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(20, 20, 30, 0.6);
  border: 1px solid rgba(0, 255, 255, 0.15);
  border-radius: 20px;
}

.tile-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.tile {
  width: 140px;
  padding: 1.5rem 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
  background: rgba(0, 255, 255, 0.05);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 15px;
  text-align: center;
  transition: all 0.3s ease;
}

.tile:hover {
  transform: translateY(-6px);
  border-color: rgba(0, 255, 255, 0.6);
  box-shadow: 0 10px 30px rgba(0, 255, 255, 0.2);
}

.tile img,
.monogram {
  width: 52px;
  height: 52px;
}

.tile img {
  object-fit: contain;
}

.tile img.invert {
  filter: brightness(0) invert(1);
}

.monogram {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: rgba(0, 255, 136, 0.12);
  color: #00ff88;
  font-weight: 800;
  font-size: 1rem;
}

.tile-name {
  color: #fff;
  font-size: 0.95rem;
  font-weight: 600;
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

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

.chip.core {
  color: #00ffff;
}

.core-skills {
  margin-top: 3rem;
  text-align: center;
}

@media (max-width: 640px) {
  .skills {
    padding: 4rem 1.5rem;
  }

  .section-title {
    font-size: 2.5rem;
  }

  .tab {
    padding: 0.55rem 1rem;
    font-size: 0.9rem;
  }

  .tab-panel {
    padding: 1.5rem 0.75rem;
  }

  .tile-list {
    gap: 0.75rem;
  }

  .tile {
    width: calc(50% - 0.4rem);
    padding: 1.1rem 0.5rem;
  }

  .tile img,
  .monogram {
    width: 42px;
    height: 42px;
  }
}
</style>
