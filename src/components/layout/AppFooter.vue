<script setup>
import { Mail } from 'lucide-vue-next'
import logo from '@/assets/images/logo.png'
</script>

<template>
  <footer class="footer">
    <div class="container footer__row">
      <img class="footer__logo" :src="logo" alt="Munting Kristo" />
      <p class="footer__tagline">Little hearts. Big faith.</p>
      <div class="footer__right">
        <div class="socials">
          <a href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8s-1.4-.3-2.8-.3c-2.8 0-4.4 1.7-4.4 4.6v2.4H7v3.3h2.7V22z"/></svg>
          </a>
          <a href="#" aria-label="YouTube">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg>
          </a>
          <a href="mailto:hello@muntingkristo.org" aria-label="Email"><Mail :size="20" /></a>
        </div>
        <small>© {{ new Date().getFullYear() }} Munting Kristo. All rights reserved.</small>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { background: var(--c-navy-deep); color: #fff; padding: 36px 0; }
.footer__row { display: grid; grid-template-columns: 1fr 1.4fr 1fr; align-items: center; gap: 24px; }
.footer__logo { height: 70px; width: auto; filter: brightness(0) invert(1); }
.footer__tagline {
  text-align: center; font: italic 600 24px var(--font-body);
  border-inline: 1px solid rgba(255, 255, 255, .35); padding: 14px 10px;
}
.footer__right { display: grid; justify-items: end; gap: 12px; }
.socials { display: flex; gap: 12px; }
.socials a {
  width: 38px; height: 38px; display: grid; place-items: center;
  border-radius: 50%; background: #fff; color: var(--c-navy-deep);
}
small { font-size: 11px; opacity: .85; }
@media (max-width: 720px) {
  .footer__row { grid-template-columns: 1fr; text-align: center; justify-items: center; }
  .footer__tagline { border: 0; }
  .footer__right { justify-items: center; }
}
</style>
