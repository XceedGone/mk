<script setup>
import { Contrast } from 'lucide-vue-next'
import { theme, themeService } from '@/services/themeService'
</script>

<template>
  <button
    class="toggle" type="button"
    :aria-pressed="theme === 'mono'"
    :title="theme === 'mono' ? 'Switch to color' : 'Switch to black & white'"
    @click="themeService.toggle()"
  >
    <Contrast :size="18" />
    <span class="sr">Toggle black and white version</span>
  </button>
</template>

<style scoped>
.toggle {
  display: inline-grid; place-items: center; width: 38px; height: 38px;
  border-radius: 50%; border: 0; background: rgba(255, 255, 255, .85);
  color: var(--c-ink); cursor: pointer;
}
.toggle[aria-pressed='true'] { background: var(--c-ink); color: #fff; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
</style>
