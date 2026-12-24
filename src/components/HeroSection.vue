<template>
  <section id="home" class="hero">
    <div class="intro">
      <p class="greeting">Hi, I'm</p>
      <h1 class="name">Aurelius Bevan</h1>
      <p class="role">Software Engineer</p>
      <p class="tagline">
        Building reliable backend systems, business applications, and BI dashboards
      </p>
      <div class="actions">
        <a href="#projects" class="button">View My Work</a>
        <a href="#contact" class="text-link">Contact Me</a>
        <a v-if="cvUrl" :href="cvUrl" download="Aurelius-Bevan-CV.pdf" class="text-link">
          Download CV
        </a>
      </div>
    </div>

    <a class="showcase" href="#projects">
      <span class="screen">
        <img :src="showcase" alt="Home page of the BITS Web Portal" width="1600" height="800" />
      </span>
      <span class="caption">BITS Web Portal</span>
    </a>
  </section>
</template>

<script setup>
const showcase = `${import.meta.env.BASE_URL}projects/bits-portal.webp`

// The "Download CV" link appears once src/assets/cv.pdf exists.
const cvUrl = Object.values(
  import.meta.glob('../assets/cv.pdf', { eager: true, query: '?url', import: 'default' }),
)[0]
</script>

<style scoped>
.hero {
  display: grid;
  container-type: inline-size;
  grid-template-columns: minmax(0, 54fr) minmax(0, 46fr);
  min-height: min(calc(100svh - var(--nav-height)), 860px);
}

.intro {
  align-self: center;
  padding: 3rem clamp(2rem, 4vw, 4rem) 3rem var(--inset);
}

.greeting {
  color: var(--soft);
  font-size: 1.25rem;
}

.name {
  margin-top: 0.5rem;
  font-size: clamp(3.25rem, 7.2vw, 6.75rem);
  line-height: 0.98;
  letter-spacing: -0.015em;
}

.role {
  margin-top: 1.5rem;
  color: var(--wine);
  font-family: var(--display);
  font-size: clamp(1.5rem, 2.2vw, 2rem);
  line-height: 1.2;
}

.tagline {
  max-width: 34ch;
  margin-top: 1rem;
  color: var(--soft);
  font-size: 1.1875rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem 2rem;
  margin-top: 2.5rem;
}

/* The screenshot runs off the right edge of the window. */
.showcase {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.25rem;
  overflow: hidden;
  padding-block: 3rem;
  padding-left: clamp(2rem, 5vw, 5rem);
  background: var(--wine);
  color: var(--on-wine-soft);
  text-decoration: none;
}

.screen {
  height: clamp(300px, 56svh, 500px);
  overflow: hidden;
}

.screen img {
  width: auto;
  max-width: none;
  height: 100%;
  animation: arrive 1.1s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

@keyframes arrive {
  from {
    transform: translateX(14%);
  }
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
  }

  .intro {
    padding: 3rem var(--gutter) 3.5rem;
  }

  .showcase {
    padding-block: 2.5rem 2rem;
    padding-left: var(--gutter);
  }

  .screen {
    height: 260px;
  }
}
</style>
