<script setup>
import { ArrowRight } from 'lucide-vue-next'
import kids from '@/assets/images/hero-kids.jpg'
</script>

<template>
  <section class="hero">
    <img class="hero__photo" :src="kids" alt="Children happily reading the Bible together" />
    <div class="hero__fade" />
    <div class="container hero__content">
      <h1>Munting Kristo</h1>
      <p class="hero__tag">Little hearts. Big faith.</p>
      <p class="hero__text">Teaching children the Word of God<br />at an early age, for a brighter and<br />more faith-filled tomorrow.</p>
      <RouterLink to="/about" class="btn btn-navy">Learn More <ArrowRight :size="16" /></RouterLink>
    </div>
    <svg class="hero__wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 60V30C240 0 480 50 760 30s520-30 680 0v30z" fill="#fff" />
    </svg>
  </section>
</template>

<style scoped>
.hero {
  position: relative; min-height: 430px; overflow: hidden;
  background: linear-gradient(180deg, #dcebff 0%, #eef6e4 100%);
}
.hero__photo { position: absolute; right: 0; top: 100px; height: calc(100% - 100px); width: 64%; object-fit: cover; object-position: left center; }
.hero__fade { position: absolute; inset: 0; background: linear-gradient(90deg, #eaf3fb 0%, #eaf3fb 34%, rgba(234, 243, 251, 0) 58%); }
.hero__content { position: relative; padding: 150px 0 80px 4%; max-width: var(--page-max); }
h1 { font: 700 clamp(44px, 6vw, 68px)/1 var(--font-display); color: var(--c-navy); }
.hero__tag {
  display: inline-block; margin: 8px 0 18px; font: 700 clamp(26px, 3.4vw, 38px)/1.2 var(--font-display);
  color: var(--c-navy); padding: 0 6px 6px 20px;
  background: linear-gradient(var(--c-yellow), var(--c-yellow)) 0 100% / 100% 4px no-repeat;
}
.hero__text { font-size: 16px; line-height: 1.55; color: var(--c-ink); margin-bottom: 22px; }
.hero__wave { position: absolute; left: 0; bottom: -1px; width: 100%; height: 40px; }
@media (max-width: 820px) {
  .hero__photo { width: 100%; opacity: .35; }
  .hero__fade { background: none; }
  .hero__content { padding-top: 120px; }
}
</style>
