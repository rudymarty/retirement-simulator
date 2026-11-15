<script setup lang="ts">
/**
 * A browser window around a screenshot (template-presentation). The address and its icon: the props, or the
 * settings of the deck in its headmatter, `deck: { browser: { url, icon } }`.
 */
import { configs } from '@slidev/client'
import { computed } from 'vue'

const props = defineProps<{ src?: string, alt?: string, url?: string, icon?: string }>()
const browser = (configs as any).deck?.browser || {}
const address = computed(() => props.url ?? browser.url ?? 'example.com')
const icon = computed(() => props.icon ?? browser.icon ?? 'i-ph-lock-simple-fill text-emerald-300/80')
</script>

<template>
  <div class="browser">
    <div class="bar">
      <span class="dot bg-[#ff5f57]" />
      <span class="dot bg-[#febc2e]" />
      <span class="dot bg-[#28c840]" />
      <div class="url">
        <span :class="icon" />
        <span>{{ address }}</span>
      </div>
    </div>
    <div class="relative">
      <img v-if="src" :src="src" :alt="alt" class="block w-full">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.browser {
  overflow: hidden;
  border-radius: 0.75rem;
  border: 1px solid rgb(255 255 255 / 12%);
  background: #161b26;
  box-shadow: 0 1.5rem 3.5rem rgb(0 0 0 / 50%);
}

.bar {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  height: 1.7rem;
  padding: 0 0.7rem;
  background: #1d2433;
  border-bottom: 1px solid rgb(255 255 255 / 8%);
}

.dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
}

.url {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-left: 0.8rem;
  padding: 0.05rem 0.7rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 7%);
  color: rgb(255 255 255 / 60%);
  font-size: 0.62rem;
  font-family: var(--slidev-code-font-family);
}
</style>
