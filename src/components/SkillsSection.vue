<template>
  <section id="skills" class="section raised">
    <div class="container">
      <h2 class="section-title">Skills &amp; Technologies</h2>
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
        class="card tab-panel"
        role="tabpanel"
        :aria-labelledby="`skill-tab-${activeIndex}`"
      >
        <Transition name="fade" mode="out-in">
          <ul class="tools" :key="activeIndex">
            <li v-for="skill in skillGroups[activeIndex].items" :key="skill.name">
              <img :src="iconUrl(skill.icon)" alt="" :class="{ invert: skill.invert }" />
              {{ skill.name }}
            </li>
          </ul>
        </Transition>
      </div>

      <h3 class="subsection-title">Core Skills</h3>
      <ul class="core">
        <li v-for="skill in coreSkills" :key="skill">{{ skill }}</li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// "folder/name" comes from devicon, a file name with an extension comes from public/logos
const iconUrl = (icon) =>
  icon.includes('.')
    ? `${import.meta.env.BASE_URL}logos/${icon}`
    : `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}.svg`

// `invert` is for logos that are drawn in black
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
      skill('SQLModel', 'sqlmodel.svg'),
    ],
  },
  {
    title: 'Frontend',
    items: [
      skill('Vue.js', 'vuejs/vuejs-original'),
      skill('Next.js', 'nextjs/nextjs-original', true),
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
    items: [
      skill('Power BI', 'powerbi.svg'),
      skill('Power Query', 'power-query.svg'),
      skill('Data Modeling', 'data-modeling.svg'),
      skill('ETL', 'etl.svg'),
    ],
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
</script>

<style scoped>
.tab-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 2.75rem;
}

.tab {
  min-height: 44px;
  padding: 0.55rem 1.35rem;
  border: 1px solid var(--line);
  border-radius: 99px;
  color: var(--soft);
  font-size: 1rem;
  font-weight: 500;
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;
}

.tab:hover {
  border-color: var(--line-strong);
  color: var(--text);
}

.tab[aria-selected='true'] {
  border-color: var(--text);
  background: var(--text);
  color: #131211;
}

.tab-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  margin-top: 1.75rem;
  padding: 2.5rem 1.5rem;
}

.tab-panel:hover {
  border-color: var(--line);
}

.tools {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}

.tools li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: 138px;
  padding: 1.6rem 0.5rem 1.3rem;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgb(255 255 255 / 0.025);
  font-size: 1rem;
  text-align: center;
  transition: background 0.3s ease;
}

.tools li:hover {
  background: rgb(255 255 255 / 0.06);
}

.tools img {
  width: 46px;
  height: 46px;
  object-fit: contain;
}

.tools img.invert {
  filter: invert(1);
}

.subsection-title {
  margin: 3.25rem 0 1.25rem;
  font-size: 1.375rem;
  text-align: center;
}

.core {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
}

.core li {
  padding: 0.5rem 1.15rem;
  border: 1px solid rgb(214 195 156 / 0.3);
  border-radius: 99px;
  color: var(--champagne);
  font-size: 1rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.16s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .tab {
    padding-inline: 1rem;
  }

  /* Tall enough for the largest group, so switching does not move the page. */
  .tab-panel {
    min-height: 480px;
    padding: 1.1rem 0.9rem;
  }

  .tools {
    gap: 0.75rem;
  }

  .tools li {
    width: calc(50% - 0.375rem);
    gap: 0.6rem;
    padding: 0.9rem 0.5rem 0.75rem;
  }

  .tools img {
    width: 36px;
    height: 36px;
  }
}
</style>
