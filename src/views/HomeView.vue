<script setup>
import HeroSection from '@/components/home/HeroSection.vue'
import AnniversaryBanner from '@/components/home/AnniversaryBanner.vue'
import QuickLinks from '@/components/home/QuickLinks.vue'
import LatestNews from '@/components/home/LatestNews.vue'
import UpcomingEvents from '@/components/home/UpcomingEvents.vue'
import AboutSection from '@/components/home/AboutSection.vue'
import PhotoGallery from '@/components/home/PhotoGallery.vue'
import VerseBanner from '@/components/home/VerseBanner.vue'
</script>

<template>
  <HeroSection />
  <AnniversaryBanner />
  <QuickLinks />
  <div class="container row row--news"><LatestNews /><UpcomingEvents /></div>
  <div class="container row row--about"><AboutSection /><PhotoGallery /></div>
  <VerseBanner />
</template>

<style scoped>
.row { display: grid; gap: 20px; margin-top: 20px; align-items: stretch; }
.row--news { grid-template-columns: 1.15fr 1fr; }
.row--about { grid-template-columns: 1fr 1fr; }
@media (max-width: 860px) { .row--news, .row--about { grid-template-columns: 1fr; } }
</style>
