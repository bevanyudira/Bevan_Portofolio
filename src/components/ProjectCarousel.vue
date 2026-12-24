<template>
  <div class="carousel" @focusin="onFocusIn" @focusout="focused = false">
    <div
      ref="track"
      :class="['track', { dragging }]"
      @wheel="onWheel"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="endDrag"
      @pointercancel="endDrag"
    >
      <!-- Three copies make the loop seamless; only the middle one is read out and tabbable. -->
      <template v-for="copy in 3" :key="copy">
        <article
          v-for="project in items"
          :key="`${copy}-${project.id}`"
          class="project-card"
          role="button"
          :tabindex="copy === 2 ? 0 : -1"
          :aria-hidden="copy === 2 ? undefined : true"
          @click="onCardClick(project)"
          @keydown.enter.prevent="emit('select', project)"
          @keydown.space.prevent="emit('select', project)"
        >
          <div class="project-image">
            <img
              :src="project.image"
              :alt="project.title"
              :style="{ objectPosition: project.imagePosition }"
              draggable="false"
            />
          </div>
          <h3>{{ project.title }}</h3>
          <p class="summary">{{ project.description }}</p>
          <p class="tags">{{ project.tags.join(', ') }}</p>
          <span class="text-link">View Details</span>
        </article>
      </template>
    </div>

    <button type="button" class="arrow previous" aria-label="Previous project" @click="step(-1)">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
    </button>
    <button type="button" class="arrow next" aria-label="Next project" @click="step(1)">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
    </button>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  items: { type: Array, required: true },
  paused: { type: Boolean, default: false },
})
const emit = defineEmits(['select'])

const SPEED = 40 // pixels per second

const track = ref(null)
const dragging = ref(false)
// Visitors who ask for less motion move it themselves.
const stopped = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const focused = ref(false)

// Every kind of movement goes through `position`, so none of them interrupts the others.
let position = 0
let glide = 0 // distance still to travel after an arrow press
let velocity = 0 // momentum left over from a swipe or drag
let lastTime = 0
let frame = 0
let inView = false
let observer
let drag = null
let moved = false

// Width of one full copy of the list, including its gaps.
const loopWidth = () =>
  track.value.children[props.items.length].offsetLeft - track.value.children[0].offsetLeft

const render = () => {
  // Jump one copy back or forth before an end is reached. The cards look identical there.
  const width = loopWidth()
  if (position < width * 0.5) position += width
  else if (position > width * 1.5) position -= width
  track.value.scrollLeft = position
}

const tick = (time) => {
  const seconds = Math.min(time - lastTime, 100) / 1000
  lastTime = time

  // While a card has keyboard focus, the browser decides what is in view.
  if (focused.value) position = track.value.scrollLeft

  if (!drag) {
    if (inView && !stopped && !props.paused && !focused.value) position += SPEED * seconds

    velocity = Math.abs(velocity) < 5 ? 0 : velocity * Math.exp(-4 * seconds)
    const part = glide * Math.min(1, seconds * 8)
    glide -= part
    position += velocity * seconds + part
    render()
  }
  frame = requestAnimationFrame(tick)
}

const step = (direction) => {
  const [first, second] = track.value.children
  velocity = 0
  glide += direction * (second.offsetLeft - first.offsetLeft)
}

// Sideways scrolling moves the cards; up and down still scrolls the page.
const onWheel = (event) => {
  const sideways = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)
  if (!sideways) return
  event.preventDefault()
  const distance = event.deltaX || event.deltaY
  position += event.deltaMode === 1 ? distance * 16 : distance
  render()
}

// Only keyboard focus on a card pauses; a mouse click would otherwise leave it paused.
const onFocusIn = (event) => {
  focused.value = event.target.matches('.project-card:focus-visible')
}

const onPointerDown = (event) => {
  moved = false
  if (event.button !== 0) return
  velocity = 0
  glide = 0
  drag = { startX: event.clientX, x: event.clientX, time: event.timeStamp }
}

const onPointerMove = (event) => {
  if (!drag) return
  if (event.pointerType === 'mouse' && event.buttons === 0) return endDrag()
  if (!moved) {
    if (Math.abs(event.clientX - drag.startX) < 6) return
    moved = true
    dragging.value = true
    track.value.setPointerCapture(event.pointerId)
  }
  const distance = drag.x - event.clientX
  const seconds = Math.max(event.timeStamp - drag.time, 1) / 1000
  velocity = Math.max(-2500, Math.min(2500, distance / seconds))
  drag.x = event.clientX
  drag.time = event.timeStamp
  position += distance
  render()
}

const endDrag = (event) => {
  if (!drag) return
  // No momentum if the pointer rested before letting go, or the page took over the gesture.
  if (!event || event.type === 'pointercancel' || event.timeStamp - drag.time > 80) velocity = 0
  drag = null
  dragging.value = false
}

const onCardClick = (project) => {
  if (!moved) emit('select', project)
}

onMounted(() => {
  // Start with the first card in line with the heading.
  position = loopWidth() - parseFloat(getComputedStyle(track.value).scrollPaddingLeft)
  track.value.scrollLeft = position
  // Move only while on screen, so visitors arrive at the first project.
  observer = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), {
    threshold: 0.3,
  })
  observer.observe(track.value)
  lastTime = performance.now()
  frame = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer.disconnect()
})
</script>

<style scoped>
.carousel {
  position: relative;
  container-type: inline-size;
}

.track {
  display: flex;
  gap: clamp(1.5rem, 3vw, 2.5rem);
  overflow: hidden;
  scroll-padding-left: var(--inset);
  /* Sideways swipes are handled above; vertical ones still scroll the page. */
  touch-action: pan-y;
  cursor: grab;
}

.track.dragging,
.track.dragging .project-card {
  cursor: grabbing;
}

.project-card {
  flex: 0 0 clamp(270px, 80vw, 420px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  cursor: pointer;
  user-select: none;
}

.project-card:focus-visible {
  outline-color: var(--on-wine);
  outline-offset: -2px;
}

.project-image {
  width: 100%;
  aspect-ratio: 2.1 / 1;
  overflow: hidden;
  background: var(--mat);
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

@media (hover: hover) {
  .project-card:hover img {
    transform: scale(1.03);
  }
}

h3 {
  margin-top: 1.5rem;
  font-size: 1.5rem;
}

/* A fixed line count keeps the cards level; the full text is in the popup. */
.summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  height: 6.4em;
  margin-top: 0.75rem;
  overflow: hidden;
  color: var(--on-wine-soft);
  font-size: 1rem;
}

.tags {
  margin-block: 1rem 1.25rem;
  font-size: 0.9375rem;
}

.project-card .text-link {
  margin-top: auto;
  padding-bottom: 0.5rem;
}

/* Float over both edges, level with the middle of the cards. */
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 0.35);
  border-radius: 50%;
  background: rgb(53 10 19 / 0.35);
  backdrop-filter: blur(3px);
  color: var(--on-wine);
  transition:
    background 0.25s ease,
    border-color 0.25s ease;
}

.arrow:hover {
  background: rgb(53 10 19 / 0.8);
  border-color: var(--on-wine);
}

.arrow:focus-visible {
  outline-color: var(--on-wine);
}

.arrow svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}

.previous {
  left: 1.25rem;
}

.next {
  right: 1.25rem;
}

@media (max-width: 640px) {
  /* Level with the screenshots here, so they never cover the text. */
  .arrow {
    top: calc(80vw / 4.2);
    width: 44px;
    height: 44px;
  }

  .previous {
    left: 0.5rem;
  }

  .next {
    right: 0.5rem;
  }
}
</style>
