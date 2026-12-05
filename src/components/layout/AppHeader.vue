<script setup>
import { ref } from 'vue'
import { Heart, Menu, X } from 'lucide-vue-next'
import logo from '@/assets/images/mk-logo.jpg'
import ThemeToggle from '@/components/common/ThemeToggle.vue'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Posts', to: '/posts' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]
const open = ref(false)
</script>

<template>
  <header class="header">
    <!-- White header band: full-width bar + a lobe that dips lower under the logo -->
    <div class="header__band" aria-hidden="true" />
    <svg class="header__lobe" viewBox="0 0 340 172" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H340V100C300 101 268 108 244 130C214 158 172 170 118 170H0Z" fill="#fff" />
    </svg>

    <div class="header__inner">
      <RouterLink to="/" class="header__logo" aria-label="Munting Kristo home">
        <img :src="logo" alt="Munting Kristo" />
      </RouterLink>

      <nav class="nav" :class="{ 'nav--open': open }" aria-label="Main">
        <RouterLink
          v-for="l in links" :key="l.to" :to="l.to"
          class="nav__link" exact-active-class="nav__link--active"
          @click="open = false"
        >{{ l.label }}</RouterLink>
      </nav>

      <div class="header__actions">
        <!-- <ThemeToggle /> -->
        <!-- <RouterLink to="/contact" class="join">
          <Heart :size="18" fill="currentColor" stroke-width="0" /> Join MK
        </RouterLink> -->
        <button class="burger" :aria-expanded="open" aria-label="Toggle menu" @click="open = !open">
          <X v-if="open" :size="24" /><Menu v-else :size="24" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header { position: absolute; inset: 0 0 auto 0; height: 100px; z-index: 20; font-family: 'Inter', var(--font-body); }

.header__band {
  position: absolute; inset: 0 0 0 330px;
  background: linear-gradient(90deg, #fff 0%, #fff 68%, rgba(255, 255, 255, .82) 0%);
}
.header__lobe { position: absolute; top: 0; left: 0; width: 340px; height: 172px; filter: drop-shadow(0 6px 8px rgba(30, 70, 140, .06)); }

.header__inner {
  position: relative; height: 100px; padding-right: 50px;
  display: grid; grid-template-columns: 340px 1fr auto; align-items: center;
}

.header__logo { display: block; margin: 20px 0 0 100px; width: 160px; align-self: start; }
.header__logo img { width: 115px; height: auto; }

.nav { display: flex; align-items: center; gap: 10px; justify-self: start; margin-left: 20px; }
.nav__link {
  padding: 13px 22px; border-radius: var(--radius-pill);
  font-size: 16px; font-weight: 700; line-height: 1; color: #0c1b55;
  transition: background .15s ease;
}
.nav__link:not(.nav__link--active):hover { background: rgba(12, 27, 85, .06); }
.nav__link--active { background: var(--c-nav-active); color: #fff; }

.header__actions { display: flex; align-items: center; gap: 14px; }
.join {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 13px 22px; border-radius: var(--radius-pill);
  background: var(--c-join); color: #151515; font-size: 16px; font-weight: 700; line-height: 1;
  box-shadow: 0 3px 8px rgba(0, 0, 0, .08);
}
.burger { display: none; background: transparent; border: 0; padding: 8px; color: #0c1b55; cursor: pointer; }

@media (max-width: 960px) {
  .header__band { left: 0; }
  .header__lobe { display: none; }
  .header__inner { grid-template-columns: auto 1fr; padding-right: 16px; }
  .header__logo { margin: 8px 0 0 20px; width: 110px; }
  .header__logo img { width: 80px; }
  .header__actions { justify-self: end; }
  .burger { display: inline-flex; }
  .nav {
    display: none;
    position: absolute;
    top: 84px;            /* just under the icon; use 100px to sit below the header band */
    right: 16px;          /* matches .header__inner padding-right, so it lines up with the X / hamburger */
    left: auto;           /* cancels the old left: 4% */
    justify-self: auto;   /* cancels the desktop justify-self: start */
    margin: 0;
    width: 210px;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    background: #fff;
    padding: 12px;
    border-radius: 20px;
    box-shadow: var(--shadow-card);
  }
  .nav--open { display: flex; }
  .nav__link { text-align: center; }
}
@media (max-width: 520px) { .join { display: none; } }
</style>
