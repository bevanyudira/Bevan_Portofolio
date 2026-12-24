<template>
  <header class="navbar" :class="{ scrolled: isScrolled || isMenuOpen }">
    <div class="bar">
      <a class="brand" href="#home" @click="closeMenu">Bevan Portfolio</a>

      <button
        type="button"
        class="menu-button"
        aria-controls="site-menu"
        :aria-expanded="isMenuOpen"
        :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span></span>
        <span></span>
      </button>

      <nav id="site-menu" class="menu" :class="{ open: isMenuOpen }" aria-label="Main">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          :aria-current="link.id === current ? 'true' : undefined"
          @click="closeMenu"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
]

const isScrolled = ref(false)
const isMenuOpen = ref(false)
const current = ref('home')

const closeMenu = () => {
  isMenuOpen.value = false
}

const onScroll = () => {
  isScrolled.value = window.scrollY > 8
  // The section crossing the upper third of the window is the current one.
  const line = window.innerHeight / 3
  const passed = links.filter(({ id }) => {
    const section = document.getElementById(id)
    return section && section.getBoundingClientRect().top <= line
  })
  current.value = passed.at(-1)?.id ?? 'home'
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.navbar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  border-bottom: 1px solid transparent;
  transition:
    background 0.35s ease,
    border-color 0.35s ease;
}

.navbar.scrolled {
  background: rgb(11 13 17 / 0.86);
  border-color: var(--line);
  backdrop-filter: blur(14px);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--nav-height);
  max-width: calc(1200px + 4rem);
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 4vw, 2rem);
}

.brand {
  font-size: 1.375rem;
  font-weight: var(--display-weight);
  letter-spacing: var(--display-spacing);
}

.menu {
  display: flex;
  gap: clamp(1.25rem, 2.6vw, 2.25rem);
}

.menu a {
  padding-block: 0.35rem;
  border-bottom: 1px solid transparent;
  color: var(--soft);
  font-size: 1rem;
  transition:
    color 0.25s ease,
    border-color 0.25s ease;
}

.menu a:hover {
  color: var(--text);
}

.menu a[aria-current] {
  color: var(--text);
  border-color: var(--accent);
}

.menu-button {
  display: none;
}

@media (max-width: 860px) {
  .navbar:has(.menu.open) {
    background: var(--bg);
    backdrop-filter: none;
  }

  .menu-button {
    display: grid;
    align-content: center;
    justify-items: end;
    gap: 8px;
    width: 44px;
    height: 44px;
  }

  .menu-button span {
    width: 26px;
    height: 1.5px;
    background: var(--text);
    transition: transform 0.3s var(--ease);
  }

  .menu-button[aria-expanded='true'] span:first-child {
    transform: translateY(4.75px) rotate(45deg);
  }

  .menu-button[aria-expanded='true'] span:last-child {
    transform: translateY(-4.75px) rotate(-45deg);
  }

  .menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    gap: 0;
    height: calc(100dvh - var(--nav-height));
    padding: 1rem 1.25rem;
    background: var(--bg);
  }

  .menu.open {
    display: flex;
  }

  .menu a,
  .menu a[aria-current] {
    padding-block: 1rem;
    border-bottom: 1px solid var(--line);
    font-size: 1.25rem;
  }

  .menu a[aria-current] {
    color: var(--accent);
  }
}
</style>
