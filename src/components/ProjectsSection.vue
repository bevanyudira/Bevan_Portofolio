<template>
  <section id="projects" class="projects">
    <div class="container">
      <h2 class="section-title">My Projects</h2>
      <p class="section-subtitle">Some of my recent work</p>

      <div
        v-for="(group, index) in groups"
        :key="index"
        :class="['projects-grid', group.className]"
      >
        <div
          class="project-card"
          v-for="project in group.items"
          :key="project.id"
          @click="openModal(project)"
        >
          <div class="project-image">
            <img
              :src="project.image"
              :alt="project.title"
              :style="{ objectPosition: project.imagePosition }"
              loading="lazy"
            />
            <div class="project-overlay">
              <span class="view-details">View Details</span>
            </div>
          </div>
          <div class="project-content">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="project-tags">
              <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="projects-toggle">
        <button ref="toggle" type="button" class="toggle-button" @click="toggleAll">
          {{ showAll ? 'Show fewer' : `See all ${projects.length} projects` }}
        </button>
      </div>
    </div>

    <!-- Modal Detail -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="selectedProject" class="modal-overlay" @click="closeModal">
          <div class="modal-container" @click.stop>
            <button class="modal-close" @click="closeModal">✕</button>

            <div class="modal-content">
              <div class="modal-image">
                <img
                  :src="selectedProject.image"
                  :alt="selectedProject.title"
                  :style="{ objectPosition: selectedProject.imagePosition }"
                />
              </div>

              <div class="modal-info">
                <h2>{{ selectedProject.title }}</h2>

                <div class="modal-tags">
                  <span v-for="tag in selectedProject.tags" :key="tag" class="tag">{{ tag }}</span>
                </div>

                <div class="modal-description">
                  <h3>📋 Description</h3>
                  <p>{{ selectedProject.description }}</p>
                </div>

                <div class="modal-details">
                  <h3>🔧 Technical Details</h3>
                  <ul>
                    <li v-for="detail in selectedProject.details" :key="detail">{{ detail }}</li>
                  </ul>
                </div>

                <div class="modal-features">
                  <h3>✨ Key Features</h3>
                  <ul>
                    <li v-for="feature in selectedProject.features" :key="feature">
                      {{ feature }}
                    </li>
                  </ul>
                </div>

                <div class="modal-links" v-if="selectedProject.github || selectedProject.demo">
                  <a
                    v-if="selectedProject.github"
                    :href="selectedProject.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-link"
                  >
                    💻 View Code
                  </a>
                  <a
                    v-if="selectedProject.demo"
                    :href="selectedProject.demo"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-link"
                  >
                    🚀 Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'

const selectedProject = ref(null)

const assetBase = import.meta.env.BASE_URL

const projects = ref([
  {
    id: 1,
    title: 'BITS Web Portal',
    description:
      'BITS (BI Tiga Serangkai) is a web portal that brings Business Intelligence dashboards from several platforms into one place, with access rights based on job position.',
    image: `${assetBase}projects/bits-portal.webp`,
    imagePosition: 'left top',
    tags: ['Node.js', 'Express', 'Vue.js', 'PostgreSQL', 'ASP.NET Core', 'Docker'],
    details: [
      'Monorepo containing the REST API, user portal, admin panel, and a .NET dashboard server',
      'Backend built with Express 5 and Sequelize on PostgreSQL, with migrations and seeders',
      'JWT authentication, bcrypt password hashing, and admin/user role middleware',
      "Each dashboard's embed configuration is encrypted with AES-256-GCM before it is stored",
      'ASP.NET Core 8 dashboard server with DevExpress Dashboard, reached through a backend proxy that checks access rights',
      'Dashboard definitions are synchronized from SQL Server to PostgreSQL',
      'Vue 3, Vite, Pinia, CoreUI, and PrimeVue frontend, with a Capacitor-based Android project',
      'Multi-stage Docker builds and Docker Compose for deployment',
    ],
    features: [
      'A single portal for Power BI, Looker, Looker Studio, Metabase, Tableau, and DevExpress dashboards',
      'Dashboard access based on job position and organization structure',
      "Sidebar menu that follows the organization hierarchy and the user's access",
      'Manual or automatic full-screen dashboard slideshow',
      'Per-user slideshow presets with drag-and-drop ordering',
      'Interactive organization chart with drag-and-drop and PNG export',
      'Management of companies, departments, positions, users, and dashboard menus',
      'Export of the user list to Excel and PDF',
      'Activity log of data changes made by admins',
    ],
  },
  {
    id: 2,
    title: 'POS Tiga Serangkai',
    description:
      'A Point of Sale application for retail store operations. Transactions are stored in a local SQLite database, while master data is pulled from a central SQL Server.',
    image: `${assetBase}projects/pos-tigaserangkai.webp`,
    imagePosition: 'left top',
    tags: ['Express', 'Vue.js', 'SQLite', 'SQL Server', 'Sequelize'],
    details: [
      'Node.js and Express 5 REST API split into routes, controllers, middleware, helpers, and models',
      'Vue 3 single-page frontend with Vite, Pinia, Tailwind CSS 4, and Naive UI',
      'Local SQLite database with Sequelize, including migrations and seeders',
      'One-way synchronization of master data from Microsoft SQL Server to the local database',
      'JWT authentication and bcrypt password hashing',
      'One account per machine, enforced with a session token and heartbeat',
      'Checkout and shift processes wrapped in database transactions to keep data consistent',
      'A later version combines the UI and API with Nuxt 4',
    ],
    features: [
      'Open a shift with starting cash and close it with a cash difference calculation',
      'Find and scan items by code, name, weighing-scale barcode, or camera',
      'Split payment with cash, card, and voucher in one transaction',
      'VAT and promotional discount calculation',
      'Members: card scanning, point accrual, and raffle coupon numbers',
      'Hold a transaction to serve the next customer, then resume it',
      'Supervisor authorization for sensitive actions such as removing items and reprinting receipts',
      '80 mm receipt printing through the browser',
      'Transaction reports with filters and CSV export, plus a daily dashboard',
    ],
  },
  {
    id: 3,
    title: 'Community Information System',
    description:
      'SIMAS is an administration app for Indonesian neighborhood units (RT/RW) that manages resident data, dues, finances, work programs, and feedback.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766824775/sirtrw_iioqnu.png',
    tags: ['Laravel', 'MySQL', 'Sanctum', 'Swagger', 'Bootstrap', 'Chart.js'],
    details: [
      'REST API built with Laravel 10 (PHP 8.1+) using API resource controllers',
      'Bearer token authentication with Laravel Sanctum',
      'MySQL database structured by level: RW, RT, residents, and user accounts',
      'Interactive API documentation with Swagger (L5-Swagger)',
      'Consistent API response format through a dedicated helper',
      'Factories and seeders for development data',
      'Blade and Bootstrap 5 web interface that consumes the API with Axios',
      'Dashboard charts with Chart.js',
    ],
    features: [
      'Token-based login and logout, with account activation',
      'Account requests based on the national ID number of a registered resident',
      'Six user roles: Super Admin, RW Admin, RT Admin, RW Head, RT Head, and Resident',
      'Management of resident, RT, and RW data',
      'Monthly and additional dues at RT/RW level',
      'Pay dues from a wallet balance or by uploading proof of transfer',
      'Resident digital wallet with top-up (simulated) and transaction history',
      'Recording and printing of cash income and expense reports',
      'RT/RW work programs with images and progress status',
      'Feedback submissions with status tracking',
    ],
    github: 'https://github.com/bevanyudira/SI_RTRW',
  },
  {
    id: 4,
    title: 'Property Tax Information System',
    description:
      'A full-stack web platform for managing Indonesian land and building tax (PBB) data: taxpayers verify ownership with their tax object number (NOP) to see their bills and tax notices, while admins monitor collections and arrears.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766818997/ipbb_dp1wmm.png',
    tags: ['Next.js', 'FastAPI', 'TypeScript', 'MySQL', 'Leaflet', 'Docker'],
    details: [
      'Next.js 15 frontend with React 19 and TypeScript',
      'FastAPI (Python 3.12) REST API with async SQLModel/SQLAlchemy and Pydantic validation',
      'MySQL 8.0 database with Alembic migrations',
      'JWT authentication (access and refresh tokens) and Google OAuth 2.0 login',
      'UI with Tailwind CSS 4, Radix UI components, and Recharts',
      'Shapefiles processed with GeoPandas, stored in MySQL, and served as GeoJSON to a Leaflet map',
      'Docker Compose for MySQL, backend, frontend, and phpMyAdmin',
    ],
    features: [
      'Register and log in with email or a Google account',
      'Taxpayer verification by tax object number (NOP) and name',
      'Tax notice details per year, including assessed value, tax due, and payment history',
      'Late payment penalty calculation',
      'Print bill summaries and tax notices from the browser',
      'Tax object registration and updates with cascading region selection',
      'Parcel map of a tax object based on its NOP',
      'Admin dashboard: assessed, collected, and outstanding amounts filtered by year and district',
      'User management by admins',
    ],
  },
  {
    id: 5,
    title: 'Notes App',
    description:
      'A note management app built on a Laravel REST API with authentication, categories, tags, and attachments. It includes a Vue.js single-page frontend, Swagger documentation, Docker Compose, and monitoring with cAdvisor, Prometheus, and Grafana.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766818997/notes_app_e1xcrn.png',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Docker'],
    details: [
      'REST API built with Laravel 11 (PHP 8.2)',
      'MySQL 8.0 database with foreign key constraints',
      'Bearer token API authentication with Laravel Sanctum',
      'Interactive API documentation with Swagger/OpenAPI (L5-Swagger)',
      'Vue.js 3 frontend with Pinia and Vue Router',
      'UI built with Tailwind CSS and Flowbite',
      'Docker Compose with 7 services, including Nginx and phpMyAdmin',
      'Container metrics: cAdvisor, Prometheus, and Grafana',
      'GitLab CI/CD with build, test, and manual deploy stages',
    ],
    features: [
      'Token-based registration, login, and logout',
      'Note CRUD with multiple attachments per note',
      'Categories and colored tags with a many-to-many relation',
      'Search tags by name and filter them by color',
      'Pagination for tag and attachment lists',
      'Attachment upload up to 5 MB with a file type whitelist, and download',
      'Pinning for important notes (through the API)',
      'Automatic database migration when the container starts',
    ],
    github: 'https://gitlab.com/bevanyudira/UTSkepl',
  },
  {
    id: 6,
    title: 'Stunting Detection',
    description:
      'A web app for child stunting screening. It automatically calculates the height-for-age Z-score from WHO reference data and keeps a measurement history.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766818997/stunting_hsom28.png',
    tags: ['Laravel', 'SQLite', 'Bootstrap', 'Axios'],
    details: [
      'Built with Laravel 11 as the backend framework',
      'Lightweight, portable SQLite database',
      'Responsive Bootstrap 5 frontend',
      'RESTful API with JSON responses',
      'Eloquent ORM for data management',
      'Axios for asynchronous API calls',
      'Form validation to keep data accurate',
    ],
    features: [
      'Child data input (name, sex, age, height)',
      'Automatic Z-score calculation (approximated from the median and ±2 SD)',
      'Nutritional status detection: Normal, Stunted, Severely Stunted, or Tall',
      'WHO reference table for ages 0-6, 12, 24, 36, 48, and 60 months',
      'Measurement history that updates automatically, with colored status badges',
      'Toast notifications for user feedback',
    ],
  },
  {
    id: 7,
    title: 'Digital Book Catalog',
    description:
      'A REST API and web app for managing a digital book catalog. The API is secured with Laravel Sanctum, the web interface uses session authentication, and each user manages their own book collection.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766818997/buku_hffwhd.png',
    tags: ['Laravel', 'MySQL', 'Tailwind CSS', 'Docker'],
    details: [
      'Laravel 11 framework with PHP 8.2+',
      'Laravel Sanctum for token-based API authentication',
      'MySQL database with migrations and seeders',
      'Two interfaces: a REST API and a web app',
      'Blade templates with Tailwind CSS',
      'Docker Compose with 3 services: PHP 8.2 + Apache, MySQL 8.0, and phpMyAdmin',
      'Postman collection for API testing',
    ],
    features: [
      'Register, log in, and log out',
      'Book data CRUD',
      'Ownership checks when listing, editing, and deleting books',
      'Paginated book list in the web interface',
      'Input validation on web forms',
      '"Remember me" option at login',
      'Sample Indonesian book data through a seeder',
    ],
    github: 'https://gitlab.com/bevanyudira/crudbuku_api',
  },
  {
    id: 8,
    title: 'Movie App',
    description:
      'A movie catalog web app made to practice Laravel concepts: routing, controllers, Blade components, middleware, and Form Requests. Movie data is kept in an array inside the app (no database).',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766825909/movie_edv3qg.png',
    tags: ['Laravel', 'Blade', 'Tailwind CSS'],
    details: [
      'Built with Laravel 11 using the MVC architecture',
      'Blade template engine with reusable components',
      'Route groups with prefixes and named routes',
      'Custom middleware as an exercise in the request flow',
      'Form validation with Form Requests and Indonesian-language messages',
      'Tailwind CSS via CDN for styling',
    ],
    features: [
      'Movie catalog with poster, description, release date, cast, and genre',
      'Add, view, edit, and delete movie flows (no permanent storage)',
      'Movie detail page',
      'Movie card, header, and sidebar components',
      'Responsive catalog grid',
    ],
  },
  {
    id: 9,
    title: 'ToDo List App',
    description:
      'A to-do list app built with the Vue.js 3 Composition API, with a GitLab CI pipeline that builds it automatically. Users can add, complete, and delete daily tasks.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766825908/TODOlist_hld1ey.png',
    tags: ['Vue.js', 'Vite', 'GitLab CI'],
    details: [
      'Vue.js 3 with the Composition API and script setup',
      'Vite as the build tool',
      'ESLint and Prettier for code quality and consistency',
      'GitLab CI pipeline (Node 20) that runs the build and stores the output as an artifact',
    ],
    features: [
      'Add tasks with a button or Enter, with empty input validation',
      'Mark tasks done with a checkbox and strikethrough effect',
      'Delete tasks you no longer need',
      'Instant updates without reloading the page',
      'Responsive layout',
    ],
    github: 'https://gitlab.com/bevanyudira/todolistvue-cicd',
  },
  {
    id: 10,
    title: 'Obesity Prediction System',
    description:
      'A machine learning system that predicts obesity levels with 5 classification algorithms and up to 95% accuracy. Laravel handles the interface and prediction history, while Flask serves the scikit-learn models as a separate service.',
    image: 'https://res.cloudinary.com/dbhluqpi3/image/upload/v1766828902/obesity_aianm0.png',
    tags: ['Laravel', 'Flask', 'scikit-learn', 'MySQL', 'Tailwind CSS', 'Alpine.js'],
    details: [
      'Architecture that separates the web service (Laravel) from the ML service (Flask)',
      'Laravel 11 (PHP 8.2+) backend with REST API endpoints',
      'Server-to-server communication from Laravel to Flask through an HTTP client',
      'Data preprocessing with StandardScaler and LabelEncoder',
      'Dataset of 2,087 rows (after removing duplicates) with 16 features',
      'Database stores input history, results, confidence, and probabilities',
      'Tailwind CSS and Alpine.js frontend, with Vite as the build tool',
    ],
    features: [
      'Prediction with Logistic Regression, KNN, Decision Tree, Random Forest, or AdaBoost',
      'Random Forest reaches the highest accuracy at 95.22% with 95.27% precision',
      'Classification into 7 categories, from Insufficient Weight to Obesity Type III',
      'Results show confidence and per-class probabilities',
      'Endpoint that predicts with all models at once, plus prediction statistics',
      'Paginated prediction history',
      'Health check to monitor the ML service status',
    ],
    github: 'https://github.com/bevanyudira/Obesity_Prediction',
  },
])

const FEATURED = 4
const showAll = ref(false)
const toggle = ref(null)

const groups = computed(() => {
  const featured = { className: 'featured', items: projects.value.slice(0, FEATURED) }
  const others = { className: 'others', items: projects.value.slice(FEATURED) }
  return showAll.value ? [featured, others] : [featured]
})

const toggleAll = async () => {
  showAll.value = !showAll.value
  // Collapsing removes content above the button, so keep it on screen.
  if (!showAll.value) {
    await nextTick()
    toggle.value.scrollIntoView({ block: 'center' })
  }
}

const openModal = (project) => {
  selectedProject.value = project
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedProject.value = null
  document.body.style.overflow = 'auto'
}
</script>

<style scoped>
.projects {
  padding: 6rem 2rem;
  background: rgba(15, 15, 20, 0.5);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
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

.section-subtitle {
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 1.1rem;
  margin-bottom: 4rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  margin-top: 3rem;
}

.projects-grid.featured {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.projects-grid.others {
  margin-top: 2.5rem;
}

.projects-toggle {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
}

.toggle-button {
  padding: 1rem 2.5rem;
  border-radius: 50px;
  background: transparent;
  color: #00ffff;
  border: 2px solid #00ffff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.toggle-button:hover {
  background: rgba(0, 255, 255, 0.1);
  transform: translateY(-3px);
}

.project-card {
  background: rgba(20, 20, 30, 0.6);
  border-radius: 15px;
  overflow: hidden;
  border: 1px solid rgba(0, 255, 255, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.project-card:hover {
  transform: translateY(-10px);
  border-color: rgba(0, 255, 255, 0.4);
  box-shadow: 0 20px 50px rgba(0, 255, 255, 0.2);
}

.project-image {
  position: relative;
  width: 100%;
  aspect-ratio: 2.1 / 1;
  overflow: hidden;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.1);
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.view-details {
  color: #0a0a0f;
  font-weight: 700;
  font-size: 1.1rem;
  padding: 1rem 2rem;
  background: #fff;
  border-radius: 50px;
}

.project-content {
  padding: 2rem;
}

.project-content h3 {
  color: #fff;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.project-content p {
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: rgba(0, 255, 255, 0.1);
  color: #00ffff;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  border: 1px solid rgba(0, 255, 255, 0.3);
  font-weight: 500;
}

@media (max-width: 768px) {
  .projects-grid,
  .projects-grid.featured {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .projects {
    padding: 4rem 1.5rem;
  }

  .section-title {
    font-size: 2.5rem;
  }

  .project-content {
    padding: 1.5rem;
  }

  .project-content h3 {
    font-size: 1.3rem;
  }
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(10px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  overflow-y: auto;
}

.modal-container {
  background: rgba(20, 20, 30, 0.95);
  border-radius: 20px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  border: 1px solid rgba(0, 255, 255, 0.3);
  box-shadow: 0 20px 60px rgba(0, 255, 255, 0.3);
}

.modal-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: #fff;
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10;
}

.modal-close:hover {
  background: rgba(0, 255, 255, 0.2);
  transform: rotate(90deg);
}

.modal-content {
  display: flex;
  flex-direction: column;
}

.modal-image {
  width: 100%;
  aspect-ratio: 2.1 / 1;
  overflow: hidden;
  border-radius: 20px 20px 0 0;
}

.modal-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-info {
  padding: 3rem;
}

.modal-info h2 {
  font-size: 2.5rem;
  background: linear-gradient(135deg, #fff, #00ffff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1.5rem;
}

.modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 2rem;
}

.modal-tags .tag {
  background: rgba(0, 255, 255, 0.15);
  color: #00ffff;
  padding: 0.6rem 1.2rem;
  border-radius: 25px;
  font-size: 0.9rem;
  border: 1px solid rgba(0, 255, 255, 0.4);
  font-weight: 600;
}

.modal-description,
.modal-details,
.modal-features {
  margin-bottom: 2rem;
}

.modal-info h3 {
  color: #00ff88;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.modal-description p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.8;
  font-size: 1.05rem;
}

.modal-details ul,
.modal-features ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.modal-details li,
.modal-features li {
  color: rgba(255, 255, 255, 0.8);
  padding: 0.8rem 0;
  padding-left: 2rem;
  position: relative;
  line-height: 1.6;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.modal-details li:last-child,
.modal-features li:last-child {
  border-bottom: none;
}

.modal-details li::before,
.modal-features li::before {
  content: '▹';
  position: absolute;
  left: 0;
  color: #00ffff;
  font-size: 1.2rem;
}

.modal-links {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.btn-link {
  flex: 1;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #00ffff, #00ff88);
  color: #0a0a0f;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 700;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 5px 20px rgba(0, 255, 255, 0.3);
}

.btn-link:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(0, 255, 255, 0.5);
}

/* Modal Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9);
}

/* Responsive Modal */
@media (max-width: 768px) {
  .modal-overlay {
    padding: 1rem;
  }

  .modal-info {
    padding: 2rem 1.5rem;
  }

  .modal-info h2 {
    font-size: 2rem;
  }

  .modal-info h3 {
    font-size: 1.1rem;
  }

  .modal-links {
    flex-direction: column;
  }
}
</style>
