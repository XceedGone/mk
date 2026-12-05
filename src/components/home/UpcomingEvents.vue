<script setup>
import { onMounted, ref } from 'vue'
import { CalendarDays, ArrowRight, MapPin, Clock } from 'lucide-vue-next'
import { eventService } from '@/services/eventService'

const items = ref([])
onMounted(async () => { items.value = await eventService.getUpcoming(2) })
</script>

<template>
  <article class="card pad">
    <div class="card-head">
      <h2 class="card-title"><CalendarDays :size="26" /> Upcoming Events</h2>
      <RouterLink to="/events" class="card-link">View Calendar <ArrowRight :size="14" /></RouterLink>
    </div>
    <ul>
      <li v-for="e in items" :key="e.id" class="event">
        <div class="date"><span>{{ e.month }}</span><strong>{{ e.day }}</strong></div>
        <div>
          <h3>{{ e.title }}</h3>
          <p><MapPin :size="14" fill="currentColor" /> {{ e.place }}</p>
          <p><Clock :size="14" /> {{ e.time }}</p>
        </div>
      </li>
    </ul>
    <RouterLink to="/events" class="btn btn-outline btn-block">View All Events <ArrowRight :size="16" /></RouterLink>
  </article>
</template>

<style scoped>
.pad { padding: 20px 24px; }
.event { display: grid; grid-template-columns: 72px 1fr; gap: 18px; padding: 10px 0 14px; }
.event + .event { border-top: 1px solid var(--c-sky-line); padding-top: 14px; }
.date { border: 1px solid var(--c-sky-line); border-radius: 8px; overflow: hidden; text-align: center; background: var(--c-sky); }
.date span { display: block; background: var(--c-primary); color: #fff; font: 700 13px/1 var(--font-body); padding: 6px 0; }
.date strong { display: block; font: 800 34px/1.3 var(--font-body); color: var(--c-primary); }
h3 { font: 700 17px var(--font-body); color: var(--c-ink); margin-bottom: 6px; }
p { display: flex; align-items: center; gap: 8px; font-size: 13px; margin-top: 4px; }
p svg { color: var(--c-primary); }
.btn-block { margin-top: 8px; }
</style>
