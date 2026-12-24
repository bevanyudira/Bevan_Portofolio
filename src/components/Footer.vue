<template>
  <footer id="contact" class="footer">
    <div class="wrap">
      <div class="top">
        <div>
          <h2>Aurelius Bevan</h2>
          <p>Software Engineer</p>
        </div>
        <a class="email" href="mailto:bevanpahlevi@gmail.com">bevanpahlevi@gmail.com</a>
      </div>

      <div class="bottom">
        <nav aria-label="Quick links">
          <a v-for="link in links" :key="link" :href="`#${link.toLowerCase()}`">{{ link }}</a>
        </nav>
        <div class="social">
          <a
            href="https://www.linkedin.com/in/bevan-yudira-b79328297"
            target="_blank"
            rel="noopener noreferrer"
            >LinkedIn</a
          >
          <a href="https://github.com/bevanyudira" target="_blank" rel="noopener noreferrer"
            >GitHub</a
          >
        </div>
        <p class="copyright">&copy; 2026 Bevan. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const links = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Certificates']
</script>

<style scoped>
.footer {
  padding-block: clamp(4.5rem, 9vw, 7.5rem) 2rem;
  background: var(--wine-dark);
  color: var(--on-wine);
}

.footer :focus-visible {
  outline-color: var(--on-wine);
}

.top {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 2rem 3rem;
}

h2 {
  font-size: clamp(2.5rem, 6vw, 5rem);
  line-height: 1;
}

.top p {
  margin-top: 0.75rem;
  color: var(--on-wine-soft);
  font-size: 1.1875rem;
}

.email {
  font-family: var(--display);
  font-size: clamp(1.25rem, 2.4vw, 1.75rem);
  overflow-wrap: anywhere;
  text-decoration-color: var(--on-wine-line);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.35em;
}

.email:hover {
  text-decoration-color: currentColor;
}

.bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem 3rem;
  margin-top: clamp(4rem, 8vw, 7rem);
  padding-top: 1.75rem;
  border-top: 1px solid var(--on-wine-line);
  color: var(--on-wine-soft);
  font-size: 1rem;
}

nav,
.social {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
}

.bottom a {
  text-decoration: none;
}

.bottom a:hover {
  color: var(--on-wine);
}

.copyright {
  flex-basis: 100%;
}
</style>
