<template>
  <section id="certificates" class="section raised">
    <div class="container">
      <h2 class="section-title">Certificates &amp; Achievements</h2>
      <p class="section-subtitle">Professional certifications and accomplishments</p>

      <div ref="grid" class="certificates-grid">
        <component
          :is="tagFor(cert)"
          v-for="cert in visible"
          :key="cert.issuer + cert.title"
          class="card certificate-card"
          v-bind="attrsFor(cert)"
        >
          <span class="certificate-image">
            <img v-if="cert.preview" :src="asset(cert.preview)" :alt="cert.title" loading="lazy" />
            <img v-else-if="cert.image" class="badge" :src="asset(cert.image)" alt="" />
            <span v-else class="badge-letter">{{ cert.issuer[0] }}</span>
            <span v-if="tagFor(cert) !== 'div'" class="zoom">
              <AppIcon :name="cert.preview ? 'zoom' : 'external'" />
            </span>
          </span>
          <span class="certificate-info">
            <span class="title">{{ cert.title }}</span>
            <span class="issuer">{{ cert.issuer }}</span>
            <span v-if="cert.date" class="date">{{ monthYear(cert.date) }}</span>
          </span>
        </component>
      </div>

      <nav v-if="pageCount > 1" class="pagination" aria-label="Certificate pages">
        <button
          type="button"
          class="page-button"
          aria-label="Previous page"
          :disabled="page === 1"
          @click="goTo(page - 1)"
        >
          <AppIcon name="previous" />
        </button>
        <button
          v-for="number in pageCount"
          :key="number"
          type="button"
          class="page-button"
          :aria-current="number === page ? 'page' : undefined"
          @click="goTo(number)"
        >
          {{ number }}
        </button>
        <button
          type="button"
          class="page-button"
          aria-label="Next page"
          :disabled="page === pageCount"
          @click="goTo(page + 1)"
        >
          <AppIcon name="next" />
        </button>
      </nav>
    </div>

    <BaseModal :open="!!selected" :label="shown?.title" @close="selected = null">
      <figure v-if="shown" class="viewer">
        <img :src="asset(shown.preview)" :alt="shown.title" />
        <figcaption>
          <div>
            <h3>{{ shown.title }}</h3>
            <p class="meta">
              {{ shown.issuer }}<template v-if="shown.date">, {{ monthYear(shown.date) }}</template>
            </p>
          </div>
          <a
            :href="shown.url || asset(shown.preview)"
            target="_blank"
            rel="noopener"
            class="button"
          >
            {{ shown.url ? `Verify on ${shown.issuer}` : 'Open Image' }}
            <AppIcon name="external" />
          </a>
        </figcaption>
      </figure>
    </BaseModal>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import BaseModal from './BaseModal.vue'
import data from '../data/certificates.json'

// Untuk menambah sertifikat: npm run sertif -- <link>
const PER_PAGE = 6
// Yang punya gambar sertifikat di atas, lalu urut dari yang terbaru.
const certificates = [...data].sort(
  (a, b) => Boolean(b.preview) - Boolean(a.preview) || b.date.localeCompare(a.date),
)
const pageCount = Math.ceil(certificates.length / PER_PAGE)

const page = ref(1)
const grid = ref(null)
const selected = ref(null)
// Tetap terisi selama popup memudar saat ditutup.
const shown = ref(null)

const visible = computed(() =>
  certificates.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE),
)

const goTo = (number) => {
  page.value = number
  // Di layar kecil tombolnya ada di bawah, jadi kembalikan pandangan ke awal daftar.
  if (grid.value.getBoundingClientRect().top < 0) grid.value.scrollIntoView({ behavior: 'smooth' })
}

const asset = (path) => (path.startsWith('http') ? path : import.meta.env.BASE_URL + path)
const monthYear = (date) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })

// Kartu bergambar membuka pratinjau. Sisanya menuju halaman resminya kalau sudah ada link.
const linkFor = (cert) => (cert.preview ? '' : cert.url || cert.profileUrl || '')
const tagFor = (cert) => (cert.preview ? 'button' : linkFor(cert) ? 'a' : 'div')
const attrsFor = (cert) => {
  if (cert.preview) return { type: 'button', onClick: () => open(cert) }
  const href = linkFor(cert)
  return href ? { href, target: '_blank', rel: 'noopener' } : {}
}

const open = (cert) => {
  shown.value = cert
  selected.value = cert
}
</script>

<style scoped>
.certificates-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 2.75rem;
  scroll-margin-top: calc(var(--nav-height) + 1.5rem);
}

.certificate-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-align: center;
}

.certificate-image {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1.43;
  overflow: hidden;
  border-bottom: 1px solid var(--line);
}

.certificate-image img:not(.badge) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.88);
  transition:
    transform 0.6s var(--ease),
    filter 0.4s ease;
}

.badge {
  width: 110px;
}

.badge-letter {
  color: var(--champagne);
  font-family: var(--display);
  font-size: 4rem;
}

.zoom {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.zoom .icon {
  width: 38px;
  height: 38px;
}

@media (hover: hover) {
  .certificate-card:hover img:not(.badge) {
    transform: scale(1.03);
    filter: brightness(0.4);
  }

  .certificate-card:hover .zoom {
    opacity: 1;
  }
}

.certificate-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding: 1.35rem 1.25rem 1.5rem;
}

.title {
  font-weight: 600;
  line-height: 1.4;
  text-wrap: balance;
}

.issuer {
  color: var(--soft);
  font-size: 1rem;
}

.date {
  margin-top: auto;
  padding-top: 0.35rem;
  color: var(--champagne);
  font-size: 0.9375rem;
}

.pagination {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2.75rem;
}

.page-button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--soft);
  transition:
    border-color 0.25s ease,
    color 0.25s ease;
}

.page-button:hover:not(:disabled) {
  border-color: var(--line-strong);
  color: var(--text);
}

.page-button[aria-current],
.page-button[aria-current]:hover {
  border-color: var(--text);
  background: var(--text);
  color: #131211;
  font-weight: 600;
}

.page-button:disabled {
  opacity: 0.35;
  cursor: default;
}

.page-button .icon {
  width: 20px;
  height: 20px;
}

.viewer img {
  width: 100%;
  max-height: 70svh;
  object-fit: contain;
  background: var(--bg);
}

figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem 2rem;
  padding: clamp(1.25rem, 3vw, 1.75rem);
}

figcaption h3 {
  font-size: 1.25rem;
}

.meta {
  color: var(--soft);
  font-size: 1rem;
}

figcaption .icon {
  width: 18px;
  height: 18px;
  stroke-width: 2;
}

@media (max-width: 960px) {
  .certificates-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .certificates-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
