<script setup>
import { onMounted, ref } from 'vue'
import { Image, ArrowRight } from 'lucide-vue-next'
import { galleryService } from '@/services/galleryService'

const photos = ref([])
onMounted(async () => { photos.value = await galleryService.getFeatured(3) })
</script>

<template>
  <article class="card pad">
    <div class="card-head">
      <h2 class="card-title"><Image :size="28" /> Photo Gallery</h2>
      <RouterLink to="/gallery" class="card-link">View Gallery <ArrowRight :size="14" /></RouterLink>
    </div>
    <div class="grid">
      <img v-for="p in photos" :key="p.id" :src="p.src" :alt="p.alt" />
    </div>
  </article>
</template>

<style scoped>
.pad { padding: 16px 20px 20px; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 10px; }
</style>
