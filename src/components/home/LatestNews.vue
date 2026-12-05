<script setup>
import { onMounted, ref } from 'vue'
import { Megaphone, ArrowRight, CalendarDays } from 'lucide-vue-next'
import { newsService } from '@/services/newsService'

const items = ref([])
onMounted(async () => { items.value = await newsService.getLatest(3) })
</script>

<template>
  <article class="card pad">
    <div class="card-head">
      <h2 class="card-title"><Megaphone :size="26" /> Latest News</h2>
      <RouterLink to="/posts" class="card-link">View All News <ArrowRight :size="14" /></RouterLink>
    </div>
    <ul>
      <li v-for="n in items" :key="n.id" class="news">
        <img :src="n.image" :alt="n.title" />
        <div>
          <h3>{{ n.title }}</h3>
          <span class="date"><CalendarDays :size="13" /> {{ n.date }}</span>
          <p>{{ n.excerpt }}</p>
        </div>
      </li>
    </ul>
  </article>
</template>

<style scoped>
.pad { padding: 20px 24px; }
.news { display: grid; grid-template-columns: 150px 1fr; gap: 18px; padding: 10px 0; }
.news + .news { border-top: 1px solid var(--c-sky-line); }
.news img { width: 150px; height: 70px; object-fit: cover; border-radius: 6px; }
h3 { font: 700 16px/1.3 var(--font-body); color: var(--c-ink); }
.date { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--c-primary); margin: 4px 0 2px; }
p { font-size: 13px; }
@media (max-width: 520px) { .news { grid-template-columns: 1fr; } .news img { width: 100%; height: 120px; } }
</style>
