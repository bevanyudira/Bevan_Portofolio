<template>
  <section id="home" class="hero">
    <div class="hero-content">
      <div class="text-content">
        <p class="greeting">Hi, I'm</p>
        <h1 class="name">Aurelius Bevan</h1>
        <p class="role">Software Engineer</p>
        <p class="tagline">
          Building full-stack web applications, business systems, and BI dashboards
        </p>
        <div class="cta-buttons">
          <a href="#projects" class="button">View My Work</a>
          <a href="#contact" class="button outline">Contact Me</a>
          <a v-if="cvUrl" :href="cvUrl" download="Aurelius-Bevan-CV.pdf" class="button outline">
            Download CV
          </a>
        </div>
      </div>

      <div class="code-block">
        <div class="code-header"><span></span><span></span><span></span></div>
        <pre><code><b>class</b> <i>SoftwareEngineer</i> {
  <b>constructor</b>() {
    <b>this</b>.name = <em>"Bevan"</em>;
    <b>this</b>.frontend = <em>"Vue, Next.js"</em>;
    <b>this</b>.backend = <em>"Node, Laravel"</em>;
    <b>this</b>.data = <em>"Power BI, SQL"</em>;
  }

  <i>build</i>() {
    <b>return</b> <em>"Web Apps &amp; Dashboards"</em>;
  }
}</code></pre>
      </div>
    </div>

    <a href="#about" class="scroll-indicator">
      Scroll Down
      <span class="scroll-arrow"><AppIcon name="down" /></span>
    </a>
  </section>
</template>

<script setup>
import AppIcon from './AppIcon.vue'

// The "Download CV" button appears once src/assets/cv.pdf exists.
const cvUrl = Object.values(
  import.meta.glob('../assets/cv.pdf', { eager: true, query: '?url', import: 'default' }),
)[0]
</script>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100svh;
  padding: 8rem clamp(1.25rem, 4vw, 2rem) 6rem;
  /* One cool light behind the code window */
  background: radial-gradient(52rem 38rem at 78% 40%, rgb(47 98 238 / 0.24), transparent 72%);
}

.hero-content {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: 4rem;
  width: 100%;
  max-width: 1200px;
}

.greeting {
  color: var(--soft);
  font-size: 1.375rem;
}

.name {
  margin-top: 0.4rem;
  font-size: clamp(2.9rem, 6vw, 5rem);
  font-weight: var(--display-weight);
  line-height: 1.08;
  letter-spacing: var(--display-spacing);
}

.role {
  margin-top: 0.75rem;
  color: var(--accent);
  font-size: clamp(1.375rem, 2.4vw, 1.875rem);
  font-weight: 600;
  line-height: 1.3;
}

.tagline {
  max-width: 44ch;
  margin-top: 1.25rem;
  color: var(--soft);
  font-size: 1.1875rem;
  text-wrap: balance;
}

.cta-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2.5rem;
}

.code-block {
  overflow: hidden;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.05),
    0 40px 80px -20px rgb(0 0 0 / 0.7);
}

.code-header {
  display: flex;
  gap: 0.5rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--line);
}

.code-header span {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #434a58;
}

pre {
  overflow-x: auto;
  padding: 1.75rem 2rem 2rem;
  color: #9aa3b2;
  font-family: var(--mono);
  font-size: 1rem;
  line-height: 1.85;
  word-spacing: 0;
}

code {
  font: inherit;
}

pre b,
pre i,
pre em {
  font-style: normal;
  font-weight: 400;
}

pre b {
  color: var(--accent);
}

pre i {
  color: var(--text);
}

pre em {
  color: var(--string);
}

.scroll-indicator {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  transform: translateX(-50%);
  color: var(--soft);
  font-size: 0.875rem;
  transition: color 0.3s ease;
}

.scroll-indicator:hover {
  color: var(--text);
}

.scroll-arrow {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  color: var(--accent);
  transition: border-color 0.3s ease;
}

.scroll-indicator:hover .scroll-arrow {
  border-color: var(--accent);
}

.scroll-arrow .icon {
  width: 20px;
  height: 20px;
  animation: nudge 1.8s ease-in-out infinite;
}

@keyframes nudge {
  50% {
    transform: translateY(4px);
  }
}

@media (max-width: 968px) {
  .hero {
    min-height: 0;
    padding-block: 8rem 4.5rem;
  }

  .hero-content {
    grid-template-columns: minmax(0, 1fr);
    gap: 3.5rem;
  }
}

/* The hint would sit on top of the content when the hero is taller than the screen. */
@media (max-width: 968px), (max-height: 740px) {
  .scroll-indicator {
    display: none;
  }
}

@media (max-width: 640px) {
  .cta-buttons {
    flex-direction: column;
  }

  pre {
    padding: 1.25rem 1.1rem;
    font-size: 0.8125rem;
  }
}
</style>
