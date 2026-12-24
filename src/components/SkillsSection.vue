<template>
  <section id="skills" class="section skills">
    <div class="wrap">
      <h2 class="section-title">Skills &amp; Technologies</h2>
      <p class="section-subtitle">Tools and frameworks I work with</p>

      <div class="browser">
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
            @keydown.up.prevent="moveTab(-1)"
            @keydown.right.prevent="moveTab(1)"
            @keydown.down.prevent="moveTab(1)"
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
            <ul class="tools" :key="activeIndex">
              <li v-for="skill in skillGroups[activeIndex].items" :key="skill.name">
                <img :src="iconUrl(skill.icon)" alt="" />
                {{ skill.name }}
              </li>
            </ul>
          </Transition>
        </div>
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

const skill = (name, icon) => ({ name, icon })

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
      skill('Express.js', 'express/express-original'),
      skill('Laravel', 'laravel/laravel-original'),
      skill('FastAPI', 'fastapi/fastapi-original'),
      skill('Flask', 'flask/flask-original'),
      skill('Sequelize', 'sequelize/sequelize-original'),
      skill('SQLModel', 'sqlmodel.svg'),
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
      skill('GitHub', 'github/github-original'),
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
.skills {
  background: var(--mat);
}

.browser {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: 2rem clamp(2rem, 5vw, 5rem);
  margin-block: clamp(2.5rem, 5vw, 4rem) clamp(3.5rem, 6vw, 5rem);
}

.tab-list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.tab {
  padding-block: 0.45rem;
  color: #756a65;
  font-family: var(--display);
  font-size: clamp(1.5rem, 2.3vw, 1.875rem);
  line-height: 1.2;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.tab:hover {
  color: var(--ink);
}

.tab[aria-selected='true'] {
  color: var(--wine);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.3em;
}

/* Tall enough for the largest group, so switching does not move the page. */
.tab-panel {
  min-height: 19rem;
}

.tools {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 3rem 1.5rem;
  padding-top: 0.5rem;
}

.tools li {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.tools img {
  width: 48px;
  height: 48px;
  object-fit: contain;
}

.core {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0 1.5rem;
}

.core li {
  padding-top: 1rem;
  border-top: 1px solid var(--ink);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 860px) {
  .browser {
    grid-template-columns: minmax(0, 1fr);
  }

  .tab-panel {
    min-height: 23rem;
  }

  .tab-list {
    flex-flow: row wrap;
    gap: 0.25rem 1.5rem;
  }

  .tab {
    min-height: 44px;
    font-size: 1.375rem;
  }

  .tools {
    grid-template-columns: repeat(auto-fill, minmax(6rem, 1fr));
    gap: 2rem 0.75rem;
    font-size: 1rem;
  }

  .core {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 480px) {
  .core {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }

  .core li {
    padding-block: 0.8rem;
    border-color: #d3cbc8;
  }
}
</style>
