<template>
  <div
    class="carousel"
    @pointerenter="onPointerEnter"
    @pointerleave="hovering = false"
    @focusin="onFocusIn"
    @focusout="focused = false"
  >
    <div
      ref="track"
      :class="['track', { dragging }]"
      @scroll.passive="wrap"
      @wheel.passive="hold"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="endDrag"
      @pointercancel="endDrag"
      @touchstart.passive="touching = true"
      @touchend.passive="onTouchEnd"
      @touchcancel.passive="onTouchEnd"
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
            <div class="project-overlay">
              <span class="view-details">View Details</span>
            </div>
          </div>
          <div class="project-content">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="project-tags">
              <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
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
const RESUME_AFTER = 2500 // ms to wait after the visitor moves it by hand

const track = ref(null)
const dragging = ref(false)
// Visitors who ask for less motion move it themselves.
const stopped = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const hovering = ref(false)
const focused = ref(false)
const touching = ref(false)

let position = 0
let holdUntil = 0
let lastTime = 0
let frame = 0
let inView = false
let observer
let drag = null
let moved = false

// Width of one full copy of the list, including its gaps.
const loopWidth = () =>
  track.value.children[props.items.length].offsetLeft - track.value.children[0].offsetLeft

const shift = (distance) => {
  track.value.scrollLeft += distance
  position += distance
  if (drag) drag.left += distance
}

// Jump one copy back or forth before an end is reached. The cards look identical there.
// The limits are wider than the ones in step(), so that this never undoes its jump.
const wrap = () => {
  const width = loopWidth()
  if (track.value.scrollLeft < width * 0.25) shift(width)
  else if (track.value.scrollLeft > width * 1.75) shift(-width)
}

const hold = () => {
  holdUntil = performance.now() + RESUME_AFTER
}

const tick = (time) => {
  const seconds = Math.min(time - lastTime, 100) / 1000
  lastTime = time
  const running =
    inView &&
    !stopped &&
    !props.paused &&
    !hovering.value &&
    !focused.value &&
    !touching.value &&
    !drag &&
    time > holdUntil

  if (running) {
    // Kept separately because scrollLeft rounds away steps smaller than a pixel.
    position += SPEED * seconds
    track.value.scrollLeft = position
  } else {
    position = track.value.scrollLeft
  }
  frame = requestAnimationFrame(tick)
}

const step = (direction) => {
  const [first, second] = track.value.children
  const distance = direction * (second.offsetLeft - first.offsetLeft)
  const width = loopWidth()
  const target = track.value.scrollLeft + distance
  // Wrap first, so the smooth scroll is not cut off halfway.
  if (target > width * 1.5) shift(-width)
  else if (target < width * 0.5) shift(width)
  hold()
  track.value.scrollBy({ left: distance, behavior: 'smooth' })
}

const onPointerEnter = (event) => {
  if (event.pointerType === 'mouse') hovering.value = true
}

// Only keyboard focus pauses; a mouse click would otherwise leave it paused.
const onFocusIn = (event) => {
  focused.value = event.target.matches(':focus-visible')
}

// Touch screens scroll natively; dragging is only needed for the mouse.
const onPointerDown = (event) => {
  moved = false
  if (event.pointerType !== 'mouse' || event.button !== 0) return
  drag = { x: event.clientX, left: track.value.scrollLeft }
}

const onPointerMove = (event) => {
  if (!drag) return
  if (event.buttons === 0) return endDrag()
  const distance = event.clientX - drag.x
  if (!moved) {
    if (Math.abs(distance) < 6) return
    moved = true
    dragging.value = true
    track.value.setPointerCapture(event.pointerId)
  }
  track.value.scrollLeft = drag.left - distance
}

const endDrag = () => {
  if (!drag) return
  drag = null
  dragging.value = false
  if (moved) hold()
}

const onTouchEnd = () => {
  touching.value = false
  hold()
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
  gap: 1.5rem;
  overflow-x: auto;
  padding: 0.75rem 0 1.5rem;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  cursor: grab;
  mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
}

.track::-webkit-scrollbar {
  display: none;
}

.track.dragging,
.track.dragging .project-card {
  cursor: grabbing;
}

.project-card {
  flex: 0 0 clamp(270px, 82vw, 370px);
  display: flex;
  flex-direction: column;
  background: rgba(20, 20, 30, 0.6);
  border-radius: 15px;
  overflow: hidden;
  border: 1px solid rgba(0, 255, 255, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  user-select: none;
}

.project-card:focus-visible {
  outline: 2px solid #00ffff;
  outline-offset: -2px;
}

.project-image {
  position: relative;
  width: 100%;
  aspect-ratio: 2.1 / 1;
  overflow: hidden;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-overlay {
  position: absolute;
  inset: 0;
  background: rgba(10, 10, 15, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.view-details {
  color: #0a0a0f;
  font-weight: 700;
  padding: 0.7rem 1.6rem;
  background: #00ffff;
  border-radius: 50px;
}

@media (hover: hover) {
  .project-card:hover {
    transform: translateY(-6px);
    border-color: rgba(0, 255, 255, 0.4);
    box-shadow: 0 10px 24px rgba(0, 255, 255, 0.15);
  }

  .project-card:hover .project-image img {
    transform: scale(1.05);
  }

  .project-card:hover .project-overlay {
    opacity: 1;
  }
}

.project-content {
  padding: 1.5rem;
}

/* Fixed line counts keep every card the same shape; the full text is in the popup. */
.project-content h3,
.project-content p {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.project-content h3 {
  color: #fff;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.35;
  margin-bottom: 0.75rem;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.project-content p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
  line-height: 1.6;
  height: 6.4em;
  margin-bottom: 1.25rem;
  -webkit-line-clamp: 4;
  line-clamp: 4;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: rgba(0, 255, 255, 0.1);
  color: #00ffff;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  border: 1px solid rgba(0, 255, 255, 0.3);
  font-weight: 500;
}

/* Float over both edges, level with the middle of the cards. */
.arrow {
  position: absolute;
  /* The track has more padding below the cards than above them. */
  top: calc(50% - 0.375rem);
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(10, 10, 15, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.35);
  backdrop-filter: blur(3px);
  color: #00ffff;
  cursor: pointer;
  transition: all 0.3s ease;
}

.arrow:hover {
  background: rgba(10, 10, 15, 0.65);
  border-color: #00ffff;
  box-shadow: 0 0 18px rgba(0, 255, 255, 0.4);
}

.arrow svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.previous {
  left: 1rem;
}

.next {
  right: 1rem;
}

@media (max-width: 640px) {
  .arrow {
    width: 40px;
    height: 40px;
  }

  .previous {
    left: 0.5rem;
  }

  .next {
    right: 0.5rem;
  }
}
</style>
