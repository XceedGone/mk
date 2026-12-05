<script setup>
import { ArrowRight } from 'lucide-vue-next'
import book from '@/assets/images/anniversary-book.jpg'
</script>

<template>
  <section class="container">
    <div class="anniv">
      <div class="anniv__badge">
        <span class="anniv__num">40<sup>th</sup></span>
        <span class="anniv__ribbon">ANNIVERSARY</span>
      </div>
      <div class="anniv__body">
        <h2>Celebrating 40 Years of Faith and Love!</h2>
        <p>From a small community to a growing family in Christ,<br />MK continues to nurture children in God's love.</p>
        <RouterLink to="/about" class="btn btn-outline">Our Story <ArrowRight :size="16" /></RouterLink>
      </div>
      <img class="anniv__book" :src="book" alt="" />
    </div>
  </section>
</template>

<style scoped>
.anniv {
  display: grid; grid-template-columns: 300px 1fr 200px; align-items: center; gap: 24px;
  padding: 18px 30px; border-radius: 30px; margin-top: 14px;
  background: linear-gradient(100deg, var(--c-cream) 55%, #fde9a6);
}
.anniv__badge { position: relative; height: 130px; }
.anniv__num { font: 800 120px/1 var(--font-body); color: var(--c-navy); letter-spacing: -4px; }
.anniv__num sup { font-size: 34px; letter-spacing: 0; vertical-align: top; position: relative; top: 14px; }
.anniv__ribbon {
  position: absolute; left: 0; bottom: 4px; right: 20px; text-align: center;
  background: var(--c-yellow); color: var(--c-navy); font: 800 22px/1 var(--font-body);
  padding: 12px 0; transform: rotate(-6deg); box-shadow: 0 4px 8px rgba(0, 0, 0, .15);
}
.anniv__body { border-left: 1px solid #e6c768; padding-left: 28px; display: grid; gap: 8px; justify-items: start; }
h2 { font: italic 700 25px var(--font-body); color: var(--c-navy); }
p { font-size: 14px; line-height: 1.5; color: var(--c-ink); }
.anniv__book { width: 100%; max-height: 120px; object-fit: contain; mix-blend-mode: multiply; }
@media (max-width: 900px) {
  .anniv { grid-template-columns: 1fr; text-align: center; justify-items: center; }
  .anniv__body { border: 0; padding: 0; justify-items: center; }
  .anniv__book { display: none; }
  .anniv__badge { width: 280px; }
}
</style>
