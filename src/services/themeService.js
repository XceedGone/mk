import { ref } from 'vue'

const KEY = 'mk-theme'
export const theme = ref(document.documentElement.dataset.theme || 'color')

function apply(value) {
  theme.value = value
  document.documentElement.dataset.theme = value
  try { localStorage.setItem(KEY, value) } catch (e) { /* storage unavailable */ }
}

export const themeService = {
  isMono: () => theme.value === 'mono',
  set: apply,
  toggle: () => apply(theme.value === 'mono' ? 'color' : 'mono'),
}
