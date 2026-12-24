<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal-overlay" @click.self="emit('close')">
        <div
          ref="panel"
          class="modal-panel"
          role="dialog"
          aria-modal="true"
          :aria-label="label"
          tabindex="-1"
        >
          <button type="button" class="modal-close" aria-label="Close" @click="emit('close')">
            <AppIcon name="close" />
          </button>
          <div class="modal-scroll">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { nextTick, onUnmounted, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  open: { type: Boolean, required: true },
  label: { type: String, default: '' },
})
const emit = defineEmits(['close'])

const panel = ref(null)
let opener = null

const onKeydown = (event) => {
  if (event.key === 'Escape') emit('close')
}

const release = () => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
}

watch(
  () => props.open,
  async (open) => {
    if (!open) {
      release()
      opener?.focus({ preventScroll: true })
      return
    }
    opener = document.activeElement
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    panel.value?.focus({ preventScroll: true })
  },
)

onUnmounted(release)
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(0.75rem, 3vw, 2.5rem);
  background: rgb(0 0 0 / 0.78);
  backdrop-filter: blur(6px);
}

.modal-panel {
  position: relative;
  width: 100%;
  max-width: 920px;
  max-height: 100%;
  display: flex;
  overflow: hidden;
  background: #151516;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  outline: none;
}

.modal-scroll {
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  background: rgb(12 12 13 / 0.82);
  transition:
    color 0.25s ease,
    border-color 0.25s ease;
}

.modal-close:hover {
  border-color: var(--champagne);
  color: var(--champagne);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}

.modal-enter-active .modal-panel,
.modal-leave-active .modal-panel {
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel {
  transform: translateY(16px);
}
</style>
