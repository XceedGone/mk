# Munting Kristo (Vue 3 + Vite)

    npm install
    npm run dev

Structure: `src/views` (pages) · `src/components` (layout, home, common) · `src/services` (API + theme) ·
`src/assets` (images, styles) · `src/data/mock.js` (placeholder data) · `public/` (static files).

Black & white version: `ThemeToggle` in the header calls `themeService.toggle()`, which sets
`data-theme="mono"` on `<html>`; edit `src/assets/styles/theme-mono.css` to tune it.
Images in `src/assets/images` are crops of the mockup. Replace them with real artwork (logo as SVG).
