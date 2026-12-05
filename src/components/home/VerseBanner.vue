<script setup>
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section class="verse">
    <div class="container verse__row">
      <blockquote>
        <p>"Train up a child in the way he should go,<br />and when he is old he will not depart from it."</p>
        <cite>— Proverbs 22:6</cite>
      </blockquote>
      <RouterLink to="/contact" class="btn btn-yellow">Be Part of MK <ArrowRight :size="16" /></RouterLink>
    </div>
  </section>
</template>

<style scoped>
.verse { margin-top: 30px; padding: 40px 0 36px; background: linear-gradient(180deg, #f3f8ff, #e4efc6 85%, var(--c-green)); border-radius: 0 0 50% 50% / 0 0 24px 24px; }
.verse__row { display: flex; align-items: center; justify-content: center; gap: 40px; flex-wrap: wrap; }
blockquote { margin: 0; text-align: center; }
blockquote p { font: italic 500 20px/1.45 var(--font-body); color: var(--c-ink); }
cite { display: block; margin-top: 6px; font: 600 16px var(--font-body); font-style: normal; color: var(--c-ink); }
</style>
