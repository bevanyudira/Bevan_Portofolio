<template>
  <section id="certificates" class="section">
    <div class="wrap">
      <h2 class="section-title">Certificates &amp; Achievements</h2>
      <p class="section-subtitle">Professional certifications and accomplishments</p>

      <div ref="grid" class="certificates-grid">
        <component
          :is="tagFor(cert)"
          v-for="cert in visible"
          :key="cert.issuer + cert.title"
          class="certificate-card"
          v-bind="attrsFor(cert)"
        >
          <span class="certificate-image">
            <img v-if="cert.preview" :src="asset(cert.preview)" :alt="cert.title" loading="lazy" />
            <img v-else-if="cert.image" class="badge" :src="asset(cert.image)" alt="" />
            <span v-else class="badge-letter">{{ cert.issuer[0] }}</span>
          </span>
          <span class="title">{{ cert.title }}</span>
          <span class="meta">
            {{ cert.issuer }}<template v-if="cert.date">, {{ monthYear(cert.date) }}</template>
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
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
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
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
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
          </a>
        </figcaption>
      </figure>
    </BaseModal>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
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
  gap: clamp(2.5rem, 4vw, 3.5rem) clamp(1.5rem, 3vw, 2.5rem);
  margin-top: clamp(2.5rem, 5vw, 4rem);
  scroll-margin-top: calc(var(--nav-height) + 2rem);
}

.certificate-card {
  display: flex;
  flex-direction: column;
  text-align: left;
  text-decoration: none;
}

.certificate-image {
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1.43;
  margin-bottom: 1.1rem;
  overflow: hidden;
  background: var(--mat);
  outline: 1px solid var(--line);
  outline-offset: -1px;
}

.certificate-image img:not(.badge) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

@media (hover: hover) {
  button.certificate-card:hover img:not(.badge) {
    transform: scale(1.03);
  }
}

.badge {
  width: 110px;
}

.badge-letter {
  font-family: var(--display);
  font-size: 4rem;
}

.title {
  font-weight: 500;
  line-height: 1.4;
}

.meta {
  margin-top: 0.2rem;
  color: var(--soft);
  font-size: 1rem;
}

.pagination {
  display: flex;
  justify-content: center;
  gap: 0.25rem;
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.page-button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: var(--soft);
  transition: color 0.2s ease;
}

.page-button:hover:not(:disabled) {
  color: var(--ink);
}

.page-button[aria-current] {
  color: var(--wine);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.45em;
}

.page-button:disabled {
  opacity: 0.3;
  cursor: default;
}

.page-button svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}

.viewer img {
  width: 100%;
  max-height: 72vh;
  object-fit: contain;
  background: var(--mat);
}

figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem 2rem;
  padding: clamp(1.25rem, 3vw, 2rem);
}

figcaption h3 {
  font-size: 1.5rem;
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
