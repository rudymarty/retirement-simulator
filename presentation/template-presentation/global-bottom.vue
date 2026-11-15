<script setup lang="ts">
/**
 * The glowing background of the deck: blurred polygons that move to new random places at each slide.
 * Adapted from nekomeowww/talks (ISC), itself crediting @pi0 and @Atinux. Part of template-presentation.
 *
 * Settings of the deck, in its headmatter (the frontmatter of the first slide), key `deck`:
 * - glow: [from, to], the colours of the two main gradients (default ['#4f7cff', '#14b8a6'], blue to teal)
 * - glowAccent: [from, to, opacity] of the third, fainter one (default ['#4f7cff', '#22d3ee', 0.2])
 * - parts: { name: degrees }, the rotation of the hue for each part of the talk (default: none)
 * - seed: the seed of the slides that set no glowSeed (default 'deck')
 *
 * Frontmatter of a slide:
 * - glow: 'full' | 'top' | 'bottom' | 'left' | 'right' | 'center' | 'top-left'... (where the polygons go)
 * - glowOpacity: number (0.4)
 * - glowSeed: string (stable random places)
 * - glowHue: number (the rotation of the hue of this slide only)
 * - part: the part of the talk that starts at this slide; each part has its colour (deck.parts)
 */
import { configs, useNav } from '@slidev/client'
import { computed, ref, watch } from 'vue'

type Point = [number, number]

const deck = (configs as any).deck || {}

// Rotation of the hue of the gradients, per part of the talk
const PART_HUES: Record<string, number> = deck.parts || {}

// The gradients, drawn as the gradient utilities of UnoCSS draw them: interpolated in oklch
const [glowFrom, glowTo] = deck.glow || ['#4f7cff', '#14b8a6']
const [accentFrom, accentTo, accentOpacity] = deck.glowAccent || ['#4f7cff', '#22d3ee', 0.2]
const gradient = (direction: string, from: string, to: string) => `linear-gradient(${direction} in oklch, ${from} 0%, ${to} 100%)`

const { currentSlideRoute, slides } = useNav()

const frontmatter = computed(() => (currentSlideRoute.value?.meta?.slide as any)?.frontmatter || {})
const distribution = computed(() => String(frontmatter.value.glow || 'full'))
const opacity = computed(() => +(frontmatter.value.glowOpacity ?? 0.4))
const seed = computed(() => String(frontmatter.value.glowSeed ?? deck.seed ?? 'deck'))

const hue = computed(() => {
  if (frontmatter.value.glowHue !== undefined)
    return +frontmatter.value.glowHue
  let part = Object.keys(PART_HUES)[0] ?? ''
  for (const route of slides.value) {
    if (route.no > currentSlideRoute.value.no)
      break
    const value = (route.meta?.slide as any)?.frontmatter?.part
    if (value)
      part = value
  }
  return PART_HUES[part] ?? 0
})

// Small seeded random generator (mulberry32 over a string hash)
function random(text: string) {
  let h = 1779033703 ^ text.length
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  let a = h >>> 0
  return () => {
    a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function limits(name: string) {
  let x: Point = [0, 1]
  let y: Point = [0, 1]
  const cut = (a: Point, b: Point): Point => [Math.max(a[0], b[0]), Math.min(a[1], b[1])]
  for (const part of name.split('-')) {
    if (part === 'top')
      y = cut(y, [-0.2, 0.6])
    else if (part === 'bottom')
      y = cut(y, [0.4, 1.2])
    else if (part === 'left')
      x = cut(x, [-0.2, 0.6])
    else if (part === 'right')
      x = cut(x, [0.4, 1.2])
    else if (part === 'center') {
      x = cut(x, [0.25, 0.75])
      y = cut(y, [0.25, 0.75])
    }
  }
  return { x, y }
}

function polygon(count: number, salt: string) {
  function points(): Point[] {
    const { x, y } = limits(distribution.value)
    const rng = random(`${seed.value}-${salt}-${currentSlideRoute.value?.no}`)
    const between = ([a, b]: Point) => rng() * (b - a) + a
    const spread = (value: number) => {
      value = value * 1.6 - 0.3
      return rng() < 0.3 ? value + (rng() - 0.5) * 0.3 : value
    }
    return Array.from({ length: count }, () => [spread(between(x)), spread(between(y))] as Point)
  }

  const current = ref<Point[]>(points())

  // Each point moves to the nearest new one: the shapes morph instead of jumping
  watch(currentSlideRoute, () => {
    const next = points()
    current.value = current.value.map((point) => {
      let best = 0
      let distance = Number.POSITIVE_INFINITY
      next.forEach((candidate, index) => {
        const d = (candidate[0] - point[0]) ** 2 + (candidate[1] - point[1]) ** 2
        if (d < distance) {
          distance = d
          best = index
        }
      })
      return next.splice(best, 1)[0]
    })
  })

  return computed(() => current.value.map(([x, y]) => `${x * 100}% ${y * 100}%`).join(', '))
}

const poly1 = polygon(10, 'a')
const poly2 = polygon(6, 'b')
const poly3 = polygon(3, 'c')
</script>

<template>
  <div
    class="glow"
    :style="{ filter: `blur(70px) hue-rotate(${hue}deg)` }"
    aria-hidden="true"
  >
    <div class="clip" :style="{ 'background-image': gradient('to right', glowFrom, glowTo), 'clip-path': `polygon(${poly1})`, 'opacity': opacity }" />
    <div class="clip" :style="{ 'background-image': gradient('to left', glowFrom, glowTo), 'clip-path': `polygon(${poly2})`, 'opacity': opacity }" />
    <div class="clip" :style="{ 'background-image': gradient('to top', accentFrom, accentTo), 'clip-path': `polygon(${poly3})`, 'opacity': accentOpacity }" />
  </div>
</template>

<style scoped>
.glow,
.clip {
  transition: all 2.5s ease;
}

.glow {
  position: absolute;
  inset: 0;
  z-index: -10;
  overflow: hidden;
  pointer-events: none;
  background: #000;
}

.clip {
  position: absolute;
  inset: 0;
  aspect-ratio: 16 / 9;
  clip-path: circle(75%);
}
</style>
