<script setup>
import { Users, ArrowRight } from 'lucide-vue-next'
import cross from '@/assets/images/about-cross.jpg'
</script>

<template>
  <article class="about card" :style="{ '--bg': `url(${cross})` }">
    <div class="about__text">
      <h2 class="card-title"><Users :size="28" /> About MK</h2>
      <p>Munting Kristo (MK) is a Christian formation program for children, aiming to teach and nurture the Word of God at an early age. Through engaging activities, joyful learning, and a loving community, MK helps our little ones grow in faith and in the love of Jesus.</p>
      <RouterLink to="/about" class="btn btn-outline">Read More <ArrowRight :size="16" /></RouterLink>
    </div>
  </article>
</template>

<style scoped>
.about {
  position: relative; overflow: hidden; min-height: 200px; padding: 18px 24px;
  background: linear-gradient(90deg, #fff 0 52%, transparent 78%), var(--bg) right center / cover no-repeat;
}
.about__text { max-width: 330px; display: grid; gap: 10px; justify-items: start; }
.card-title { color: var(--c-navy); }
p { font-size: 12.5px; line-height: 1.55; }
.btn { padding: 8px 18px; }
@media (max-width: 520px) { .about { background: linear-gradient(#fff, #fff 70%, transparent), var(--bg) center / cover; } }
</style>
