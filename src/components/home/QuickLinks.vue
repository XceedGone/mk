<script setup>
import { BookOpen, CalendarDays, SquarePen, Image, Mail } from 'lucide-vue-next'

const items = [
  { icon: BookOpen, title: 'About MK', sub: 'Our Mission', to: '/about' },
  { icon: CalendarDays, title: 'Events', sub: "What's Next", to: '/events' },
  { icon: SquarePen, title: 'Posts', sub: 'Updates & Reflections', to: '/posts' },
  { icon: Image, title: 'Gallery', sub: 'Moments with MK', to: '/gallery' },
  { icon: Mail, title: 'Contact Us', sub: 'Get in Touch', to: '/contact' },
]
</script>

<template>
  <section class="container">
    <nav class="quick" aria-label="Quick links">
      <RouterLink v-for="i in items" :key="i.to" :to="i.to" class="quick__item">
        <component :is="i.icon" :size="28" stroke-width="1.8" />
        <strong>{{ i.title }}</strong>
        <small>{{ i.sub }}</small>
      </RouterLink>
    </nav>
  </section>
</template>

<style scoped>
.quick {
  display: grid; grid-template-columns: repeat(5, 1fr); margin: 16px 0 24px;
  background: var(--c-sky); border: 1px solid var(--c-sky-line); border-radius: 26px; padding: 12px 0;
}
.quick__item { display: grid; justify-items: center; gap: 4px; padding: 6px 8px; color: var(--c-primary); }
.quick__item + .quick__item { border-left: 1px solid var(--c-sky-line); }
strong { font-size: 14px; color: var(--c-ink); margin-top: 4px; }
small { font-size: 11px; color: var(--c-text); }
.quick__item:hover strong { color: var(--c-primary); }
@media (max-width: 720px) {
  .quick { grid-template-columns: repeat(2, 1fr); gap: 10px 0; }
  .quick__item:nth-child(odd) { border-left: 0; }
  .quick__item + .quick__item { border-left: 0; }
}
</style>
