<template>
  <section id="projects" class="section projects">
    <div class="wrap">
      <h2 class="section-title">My Projects</h2>
      <p class="section-subtitle">Some of my recent work</p>
    </div>

    <ProjectCarousel :items="projects" :paused="!!selectedProject" @select="openModal" />

    <BaseModal :open="!!selectedProject" :label="shown?.title" @close="selectedProject = null">
      <article v-if="shown">
        <div class="modal-image">
          <img
            :src="shown.image"
            :alt="shown.title"
            :style="{ objectPosition: shown.imagePosition }"
          />
        </div>

        <div class="modal-info">
          <h2>{{ shown.title }}</h2>
          <p class="modal-tags">{{ shown.tags.join(', ') }}</p>

          <h3 class="visually-hidden">Description</h3>
          <p class="modal-description">{{ shown.description }}</p>

          <p v-if="shown.github || shown.demo" class="modal-links">
            <a
              v-if="shown.github"
              :href="shown.github"
              target="_blank"
              rel="noopener noreferrer"
              class="button"
              >View Code</a
            >
            <a
              v-if="shown.demo"
              :href="shown.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="button"
              >Live Demo</a
            >
          </p>

          <div class="modal-lists">
            <section>
              <h3>Technical Details</h3>
              <ul>
                <li v-for="detail in shown.details" :key="detail">{{ detail }}</li>
              </ul>
            </section>
            <section>
              <h3>Key Features</h3>
              <ul>
                <li v-for="feature in shown.features" :key="feature">{{ feature }}</li>
              </ul>
            </section>
          </div>
        </div>
      </article>
    </BaseModal>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import BaseModal from './BaseModal.vue'
import ProjectCarousel from './ProjectCarousel.vue'

const selectedProject = ref(null)
// Stays filled while the popup fades out.
const shown = ref(null)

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

const openModal = (project) => {
  shown.value = project
  selectedProject.value = project
}
</script>

<style scoped>
.projects {
  background: var(--wine);
  color: var(--on-wine);
}

.projects .section-subtitle {
  color: var(--on-wine-soft);
}

.carousel {
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.modal-image {
  background: var(--mat);
  aspect-ratio: 2.1 / 1;
  /* Leaves room for the title and description on short screens. */
  max-height: 46svh;
  width: 100%;
}

.modal-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

.modal-info {
  padding: clamp(1.75rem, 5vw, 4rem);
}

.modal-info h2 {
  font-size: clamp(2rem, 4vw, 3rem);
}

.modal-tags {
  margin-top: 0.75rem;
  color: var(--wine);
  font-weight: 500;
}

.modal-description {
  max-width: 62ch;
  margin-top: 1.5rem;
  font-size: 1.1875rem;
}

.modal-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
}

.modal-lists {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.5rem clamp(2rem, 5vw, 4rem);
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
}

.modal-lists h3 {
  margin-bottom: 0.75rem;
  font-size: 1.5rem;
}

.modal-lists li {
  padding-block: 0.7rem;
  border-top: 1px solid var(--line);
  color: var(--soft);
  font-size: 1rem;
  line-height: 1.5;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (max-width: 700px) {
  .modal-lists {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
