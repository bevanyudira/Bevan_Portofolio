<template>
  <header class="navbar" :class="{ scrolled: isScrolled || isMenuOpen }">
    <div class="wrap bar">
      <a class="brand" href="#home" @click="closeMenu">Bevan Portfolio</a>

      <button
        type="button"
        class="menu-button"
        aria-controls="site-menu"
        :aria-expanded="isMenuOpen"
        @click="isMenuOpen = !isMenuOpen"
      >
        {{ isMenuOpen ? 'Close' : 'Menu' }}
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
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--paper);
  border-bottom: 1px solid transparent;
  transition: border-color 0.25s ease;
}

.navbar.scrolled {
  border-color: var(--line);
}

.bar {
  height: var(--nav-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-family: var(--display);
  font-size: 1.375rem;
  text-decoration: none;
}

.menu {
  display: flex;
  gap: clamp(1.25rem, 2.4vw, 2.25rem);
}

.menu a {
  padding-block: 0.4rem;
  color: var(--soft);
  font-size: 1rem;
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.menu a:hover {
  color: var(--ink);
}

.menu a[aria-current] {
  color: var(--ink);
  border-color: var(--wine);
}

.menu-button {
  display: none;
  min-height: 44px;
  font-weight: 500;
}

@media (max-width: 860px) {
  .menu-button {
    display: block;
  }

  .menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    height: calc(100dvh - var(--nav-height));
    display: none;
    flex-direction: column;
    gap: 0;
    padding: 1.5rem var(--gutter);
    background: var(--paper);
  }

  .menu.open {
    display: flex;
  }

  .menu a,
  .menu a[aria-current] {
    padding-block: 0.9rem;
    border-bottom: 1px solid var(--line);
    font-family: var(--display);
    font-size: 1.75rem;
    line-height: 1.2;
  }

  .menu a[aria-current] {
    color: var(--wine);
  }
}
</style>
