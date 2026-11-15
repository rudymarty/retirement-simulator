<script setup lang="ts">
/**
 * A number that counts up when its slide shows (or when `start` becomes true, e.g. `:start="$clicks >= 1"`).
 * Its format follows `locale` (a prop, or `deck: { locale }` in the headmatter; default en-US).
 * Inspired by the NumberIncreaser of nekomeowww/talks (ISC).
 */
import { configs, useIsSlideActive } from '@slidev/client'
import { computed, onUnmounted, ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  value: number
  from?: number
  duration?: number
  decimals?: number
  delay?: number
  start?: boolean
  locale?: string
}>(), {
  from: 0,
  duration: 1400,
  decimals: 0,
  delay: 0,
  start: true,
})

const active = useIsSlideActive()
const shown = ref(props.from)
let frame = 0
let timeout: number | undefined

const locale = computed(() => props.locale ?? (configs as any).deck?.locale ?? 'en-US')
const text = computed(() => new Intl.NumberFormat(locale.value, {
  minimumFractionDigits: props.decimals,
  maximumFractionDigits: props.decimals,
}).format(shown.value))

function stop() {
  cancelAnimationFrame(frame)
  window.clearTimeout(timeout)
}

function run() {
  stop()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shown.value = props.value
    return
  }
  timeout = window.setTimeout(() => {
    const begin = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - begin) / props.duration)
      shown.value = props.from + (props.value - props.from) * (1 - (1 - t) ** 4)
      if (t < 1)
        frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
  }, props.delay)
}

watch([active, () => props.start], ([isActive, start]) => {
  if (isActive && start)
    run()
  else {
    stop()
    shown.value = props.from
  }
}, { immediate: true })

onUnmounted(stop)
</script>

<template>
  <span class="tabular-nums">{{ text }}</span>
</template>
