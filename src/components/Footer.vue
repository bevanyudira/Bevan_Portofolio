<template>
  <footer id="contact" class="footer">
    <div class="container">
      <div class="footer-content">
        <div>
          <h2>Aurelius Bevan</h2>
          <p class="tagline">Software Engineer</p>
        </div>

        <nav aria-label="Quick links">
          <h3>Quick Links</h3>
          <ul>
            <li v-for="link in links" :key="link">
              <a :href="`#${link.toLowerCase()}`">{{ link }}</a>
            </li>
          </ul>
        </nav>

        <div>
          <h3>Connect</h3>
          <ul>
            <li>
              <a
                href="https://www.linkedin.com/in/bevan-yudira-b79328297"
                target="_blank"
                rel="noopener noreferrer"
              >
                <AppIcon name="linkedin" /> LinkedIn
              </a>
            </li>
            <li>
              <a href="mailto:bevanpahlevi@gmail.com">
                <AppIcon name="mail" /> bevanpahlevi@gmail.com
              </a>
            </li>
            <li>
              <a href="https://github.com/bevanyudira" target="_blank" rel="noopener noreferrer">
                <AppIcon name="github" /> GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p class="footer-bottom">&copy; 2026 Bevan. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup>
import AppIcon from './AppIcon.vue'

const links = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Certificates']
</script>

<style scoped>
.footer {
  padding: 4.5rem clamp(1.25rem, 4vw, 2rem) 2rem;
  border-top: 1px solid var(--line);
  background: var(--bg-deep);
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 3rem;
}

h2 {
  font-size: clamp(2rem, 3.4vw, 2.5rem);
  font-weight: var(--display-weight);
  line-height: 1.15;
  letter-spacing: var(--display-spacing);
}

.tagline {
  margin-top: 0.6rem;
  color: var(--accent);
}

h3 {
  margin-bottom: 1rem;
  font-size: 1.0625rem;
}

li a {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding-block: 0.3rem;
  color: var(--soft);
  font-size: 1rem;
  overflow-wrap: anywhere;
  transition: color 0.25s ease;
}

li a:hover {
  color: var(--text);
}

li .icon {
  width: 20px;
  height: 20px;
}

li .icon.solid {
  width: 18px;
  height: 18px;
  margin-inline: 1px;
}

.footer-bottom {
  margin-top: 3.5rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--line);
  color: var(--soft);
  font-size: 0.9375rem;
  text-align: center;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }
}
</style>
