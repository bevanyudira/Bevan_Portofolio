<template>
  <section id="certificates" class="certificates">
    <div class="container">
      <h2 class="section-title">Certificates & Achievements</h2>
      <p class="section-subtitle">Professional certifications and accomplishments</p>

      <div ref="grid" class="certificates-grid">
        <component
          :is="tagFor(cert)"
          v-for="cert in visible"
          :key="cert.issuer + cert.title"
          class="certificate-card"
          :class="{ clickable: tagFor(cert) !== 'div' }"
          v-bind="attrsFor(cert)"
        >
          <span class="certificate-image">
            <img v-if="cert.preview" :src="asset(cert.preview)" :alt="cert.title" loading="lazy" />
            <span v-else class="badge">
              <img v-if="cert.image" :src="asset(cert.image)" alt="" loading="lazy" />
              <span v-else class="badge-letter">{{ cert.issuer[0] }}</span>
            </span>
            <span v-if="tagFor(cert) !== 'div'" class="certificate-overlay">
              {{ cert.preview ? '🔍' : '↗' }}
            </span>
          </span>
          <span class="certificate-info">
            <span class="title">{{ cert.title }}</span>
            <span class="issuer">{{ cert.issuer }}</span>
            <span v-if="cert.date" class="year">{{ monthYear(cert.date) }}</span>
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
          ‹
        </button>
        <button
          v-for="number in pageCount"
          :key="number"
          type="button"
          class="page-button"
          :class="{ active: number === page }"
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
          ›
        </button>
      </nav>
    </div>

    <!-- Modal for Certificate Preview -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="selected" class="cert-modal-overlay" @click="close">
          <div
            class="cert-modal-container"
            role="dialog"
            aria-modal="true"
            :aria-label="selected.title"
            @click.stop
          >
            <button type="button" class="cert-modal-close" aria-label="Close" @click="close">
              ✕
            </button>

            <div class="cert-modal-content">
              <h3>{{ selected.title }}</h3>
              <p class="cert-issuer">
                {{ selected.issuer
                }}<template v-if="selected.date"> • {{ monthYear(selected.date) }}</template>
              </p>

              <div class="cert-viewer">
                <img :src="asset(selected.preview)" :alt="selected.title" class="image-viewer" />
              </div>

              <div class="cert-actions">
                <a
                  :href="selected.url || asset(selected.preview)"
                  target="_blank"
                  rel="noopener"
                  class="btn-open"
                >
                  {{ selected.url ? `Verify on ${selected.issuer}` : 'Open Image' }} ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { computed, onUnmounted, ref } from 'vue'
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

const onKeydown = (event) => {
  if (event.key === 'Escape') close()
}
const open = (cert) => {
  selected.value = cert
  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', onKeydown)
}
const close = () => {
  selected.value = null
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
}
onUnmounted(close)
</script>

<style scoped>
.certificates {
  padding: 6rem 2rem;
  background: rgba(10, 10, 15, 0.8);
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
  margin: 0 0 2.5rem;
}

.pagination {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 2.5rem;
}

.page-button {
  min-width: 44px;
  height: 44px;
  padding: 0 0.75rem;
  border-radius: 12px;
  border: 1px solid rgba(0, 255, 255, 0.2);
  background: rgba(20, 20, 30, 0.6);
  color: rgba(255, 255, 255, 0.75);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s ease;
}

.page-button:hover:not(:disabled) {
  border-color: rgba(0, 255, 136, 0.6);
  color: #fff;
}

.page-button.active,
.page-button.active:hover {
  background: linear-gradient(135deg, #00ffff, #00ff88);
  border-color: transparent;
  color: #0a0a0f;
}

.page-button:disabled {
  opacity: 0.35;
  cursor: default;
}

.certificates-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
  margin-top: 2.5rem;
  scroll-margin-top: 110px;
}

.certificate-card {
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;
  background: rgba(20, 20, 30, 0.6);
  border-radius: 15px;
  border: 1px solid rgba(0, 255, 136, 0.1);
  color: inherit;
  font: inherit;
  text-align: center;
  text-decoration: none;
  transition: all 0.3s ease;
}

.certificate-card.clickable {
  cursor: pointer;
}

.certificate-card.clickable:hover {
  transform: translateY(-8px);
  border-color: rgba(0, 255, 136, 0.5);
  box-shadow: 0 20px 50px rgba(0, 255, 136, 0.2);
}

.certificate-image {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1.43;
  overflow: hidden;
  background: rgba(30, 30, 40, 0.8);
}

.certificate-image > img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge {
  width: 120px;
  height: 120px;
  border-radius: 24px;
  background: #fff;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.badge img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.badge-letter {
  color: #16377a;
  font-size: 3rem;
  font-weight: 800;
}

.certificate-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 255, 136, 0.8);
  color: #0a0a0f;
  font-size: 2.5rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.certificate-card:hover .certificate-overlay,
.certificate-card:focus-visible .certificate-overlay {
  opacity: 1;
}

.certificate-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1.25rem;
}

.title {
  color: #fff;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.4;
}

.issuer {
  color: #00ff88;
  font-size: 0.95rem;
  font-weight: 500;
}

.year {
  margin-top: auto;
  padding: 0.3rem 1rem;
  border-radius: 15px;
  border: 1px solid rgba(0, 255, 136, 0.3);
  background: rgba(0, 255, 136, 0.2);
  color: #00ff88;
  font-size: 0.85rem;
  font-weight: 600;
}

@media (max-width: 640px) {
  .certificates {
    padding: 4rem 1.5rem;
  }

  .section-title {
    font-size: 2.5rem;
  }

  .certificates-grid {
    grid-template-columns: 1fr;
  }
}

/* Modal Styles */
.cert-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 2rem;
  overflow-y: auto;
}

.cert-modal-container {
  background: rgba(20, 20, 30, 0.95);
  border-radius: 20px;
  width: 90%;
  max-width: 1000px;
  max-height: 90vh;
  position: relative;
  border: 1px solid rgba(0, 255, 136, 0.3);
  box-shadow: 0 30px 80px rgba(0, 255, 136, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.cert-modal-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: rgba(255, 0, 0, 0.2);
  border: 2px solid rgba(255, 0, 0, 0.5);
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cert-modal-close:hover {
  background: rgba(255, 0, 0, 0.4);
  transform: rotate(90deg);
}

.cert-modal-content {
  padding: 2rem;
  overflow-y: auto;
  flex: 1;
}

.cert-modal-content h3 {
  color: #fff;
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.cert-issuer {
  color: #00ff88;
  font-size: 1.1rem;
  margin-bottom: 2rem;
  font-weight: 500;
}

.cert-viewer {
  background: rgba(30, 30, 40, 0.5);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 2rem;
  border: 1px solid rgba(0, 255, 136, 0.2);
}

.image-viewer {
  width: 100%;
  height: auto;
  display: block;
  max-height: 62vh;
  object-fit: contain;
}

.cert-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-open {
  display: inline-block;
  padding: 0.8rem 2rem;
  background: linear-gradient(135deg, #00ffff, #00ff88);
  color: #0a0a0f;
  text-decoration: none;
  border-radius: 10px;
  font-weight: 700;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.btn-open:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0, 255, 136, 0.4);
}

/* Modal Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .cert-modal-container,
.modal-leave-to .cert-modal-container {
  transform: scale(0.9);
  opacity: 0;
}

@media (max-width: 768px) {
  .cert-modal-container {
    width: 95%;
    max-height: 95vh;
  }

  .cert-modal-content {
    padding: 1.5rem;
  }

  .cert-modal-content h3 {
    font-size: 1.4rem;
  }

  .cert-modal-close {
    top: 1rem;
    right: 1rem;
    width: 40px;
    height: 40px;
  }
}
</style>
