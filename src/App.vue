<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <div class="app-shell">
    <div class="app-shell">
      <SiteHeader />

      <RouterView />
      <SiteFooter />
    </div>
  </div>
</template>

<style>
:root {
  --color-navy: #031b2d;
  --color-ocean: #063f5c;
  --color-blue: #087ea4;
  --color-cyan: #4dd9e8;
  --color-mint: #85f2d0;
  --color-white: #f7fcff;
  --color-text: #d8edf4;
  --color-muted: #91b6c5;
  --color-border: rgba(255, 255, 255, 0.12);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
  font-family: Inter, Avenir, Helvetica, Arial, sans-serif;
  color: var(--color-text);
  background:
    radial-gradient(circle at 15% 10%, rgba(13, 126, 164, 0.3), transparent 30%),
    radial-gradient(circle at 85% 25%, rgba(77, 217, 232, 0.15), transparent 25%),
    linear-gradient(180deg, #031b2d 0%, #062f46 55%, #031b2d 100%);
}

body::before {
  position: fixed;
  inset: 0;
  z-index: -1;
  content: '';
  pointer-events: none;
  background-image: linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px);
  background-size: 100% 40px;
}

a {
  color: inherit;
}

button,
input,
textarea,
select {
  font: inherit;
}

.app-shell {
  min-height: 100vh;
}

main {
  width: min(1180px, calc(100% - 40px));
  margin: 0 auto;
}
</style>
