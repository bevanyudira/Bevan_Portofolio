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
          class="card project-card"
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
            <span class="view-details">View Details</span>
          </div>
          <div class="project-content">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="project-tags">
              <span v-for="tag in project.tags" :key="tag" class="pill">{{ tag }}</span>
            </div>
          </div>
        </article>
      </template>
    </div>

    <button type="button" class="arrow previous" aria-label="Previous project" @click="step(-1)">
      <AppIcon name="previous" />
    </button>
    <button type="button" class="arrow next" aria-label="Next project" @click="step(1)">
      <AppIcon name="next" />
    </button>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'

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
  // Start with the first card just clear of the faded edge.
  position = loopWidth() - track.value.clientWidth * 0.06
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
}

.track {
  display: flex;
  gap: 1.25rem;
  overflow: hidden;
  padding-block: 0.5rem;
  /* Sideways swipes are handled above; vertical ones still scroll the page. */
  touch-action: pan-y;
  cursor: grab;
  mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
}

.track.dragging,
.track.dragging .project-card {
  cursor: grabbing;
}

.project-card {
  flex: 0 0 clamp(270px, 82vw, 380px);
  overflow: hidden;
  cursor: pointer;
  user-select: none;
}

.project-card:focus-visible {
  outline-offset: -2px;
}

.project-image {
  position: relative;
  aspect-ratio: 2.1 / 1;
  overflow: hidden;
  border-bottom: 1px solid var(--line);
}

/* Most screenshots are white; slightly dimmed they sit better on the dark page. */
.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.88);
  transition:
    transform 0.6s var(--ease),
    filter 0.4s ease;
}

.view-details {
  position: absolute;
  top: 50%;
  left: 50%;
  padding: 0.55rem 1.3rem;
  border-radius: 99px;
  background: var(--text);
  color: #131211;
  font-size: 1rem;
  font-weight: 600;
  opacity: 0;
  transform: translate(-50%, -40%);
  transition:
    opacity 0.3s ease,
    transform 0.4s var(--ease);
}

@media (hover: hover) {
  .project-card:hover img {
    transform: scale(1.03);
    filter: brightness(0.45);
  }

  .project-card:hover .view-details {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
}

.project-content {
  padding: 1.5rem;
}

.project-content h3 {
  font-size: 1.25rem;
}

/* A fixed line count keeps the cards level; the full text is in the popup. */
.project-content p {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  height: 6.4em;
  margin: 0.6rem 0 1.25rem;
  overflow: hidden;
  color: var(--soft);
  font-size: 1rem;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

/* Float over both edges, level with the middle of the cards. */
.arrow {
  position: absolute;
  top: 50%;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  background: rgb(12 12 13 / 0.4);
  backdrop-filter: blur(4px);
  transform: translateY(-50%);
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;
}

.arrow:hover {
  background: rgb(12 12 13 / 0.8);
  border-color: var(--champagne);
  color: var(--champagne);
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
    top: calc(0.5rem + 82vw / 4.2);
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
