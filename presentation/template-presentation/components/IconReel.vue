<script setup lang="ts">
/**
 * Slot-machine reels of icons, spun every few seconds (template-presentation), for the cover:
 *   <IconReel :reels="[[four icon classes], [four more], [four more]]" label="What the icons say" />
 * Three reels of four icons each fit the cover; each reel spins whole cycles, so it always lands on its first icon.
 * Write the icon classes in the slides (UnoCSS makes only the classes it finds in the sources).
 * Inspired by the ConceptReel of nekomeowww/talks (ISC).
 */
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{ reels: string[][], label?: string }>()
const REELS = props.reels
const REPEAT = 40
const REST = 30

const tracks = ref<HTMLElement[]>([])
const offsets = REELS.map(() => 0)
let timer: number | undefined

function spin(index: number, cycles: number, duration: number) {
  const track = tracks.value[index]
  const item = (track?.firstElementChild as HTMLElement | null)?.offsetHeight
  if (!track || !item)
    return
  const cycle = REELS[index].length * item
  if (!offsets[index] || offsets[index] + cycles * cycle > 0)
    offsets[index] = -REST * cycle
  const from = offsets[index]
  const to = from + cycles * cycle
  offsets[index] = to
  track.animate(
    [{ transform: `translateY(${from}px)` }, { transform: `translateY(${to}px)` }],
    { duration, easing: 'cubic-bezier(0.33, 1, 0.68, 1)', fill: 'forwards' },
  )
}

function spinAll() {
  spin(0, 2, 1150)
  spin(1, 3, 1450)
  spin(2, 4, 1750)
}

onMounted(async () => {
  await nextTick()
  tracks.value.forEach((track, index) => {
    const item = (track.firstElementChild as HTMLElement | null)?.offsetHeight || 0
    offsets[index] = -REST * REELS[index].length * item
    track.style.transform = `translateY(${offsets[index]}px)`
  })
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  spinAll()
  timer = window.setInterval(spinAll, 5000)
})

onBeforeUnmount(() => window.clearInterval(timer))
</script>

<template>
  <div class="reels" :aria-label="label">
    <div v-for="(icons, index) in REELS" :key="index" class="reel-window">
      <div :ref="(el) => { if (el) tracks[index] = el as HTMLElement }" class="reel-track">
        <div v-for="n in REPEAT * icons.length" :key="n" class="reel-item">
          <div class="reel-icon" :class="icons[(n - 1) % icons.length]" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reels {
  display: flex;
  gap: 0.9rem;
  color: rgb(255 255 255 / 75%);
  filter: drop-shadow(0 1rem 3rem rgb(0 0 0 / 35%));
}

.reel-window {
  width: 6.5rem;
  height: 6.5rem;
  overflow: hidden;
  mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%);
}

.reel-track {
  display: flex;
  flex-direction: column;
  will-change: transform;
}

.reel-item {
  display: grid;
  flex: 0 0 6.5rem;
  height: 6.5rem;
  place-items: center;
}

.reel-icon {
  width: 5.4rem;
  height: 5.4rem;
}
</style>
