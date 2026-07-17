<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isHomePage = computed(() => route.name === 'home')
const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="site-header" :class="{ 'site-header--home': isHomePage }">
    <div class="header-inner">
      <RouterLink class="brand" to="/" aria-label="Aquarium World home">
        <span class="brand-mark" aria-hidden="true">
          <span class="bubble bubble-one"></span>
          <span class="bubble bubble-two"></span>
          <span class="wave"></span>
        </span>

        <span class="brand-text">
          <strong>Aquarium World</strong>
          <small>Explore below the surface</small>
        </span>
      </RouterLink>

      <button
        class="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        :aria-expanded="isMenuOpen"
        aria-controls="main-navigation"
        @click="toggleMenu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        id="main-navigation"
        class="navigation"
        :class="{ 'navigation--open': isMenuOpen }"
        aria-label="Main navigation"
      >
        <RouterLink to="/" @click="closeMenu">Home</RouterLink>
        <RouterLink to="/zones" @click="closeMenu">Zones</RouterLink>
        <RouterLink to="/faq" @click="closeMenu">FAQ</RouterLink>
        <RouterLink to="/contact" @click="closeMenu">Contact</RouterLink>
      </nav>

      <div class="opening-hours">
        <span class="status-dot"></span>

        <span>
          <small>Open every day</small>
          <strong>09:00 – 18:00</strong>
        </span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--color-border);
  background: rgba(3, 27, 45, 0.94);
  backdrop-filter: blur(18px);
}

.site-header--home {
  position: absolute;
  right: 0;
  left: 0;
  border-bottom: 0;
  background: linear-gradient(
    180deg,
    rgba(2, 17, 30, 0.9) 0%,
    rgba(2, 17, 30, 0.55) 55%,
    transparent 100%
  );
  backdrop-filter: none;
}

.header-inner {
  width: min(1180px, calc(100% - 40px));
  min-height: 76px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 32px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  width: fit-content;
  text-decoration: none;
}

.brand-mark {
  position: relative;
  width: 48px;
  height: 48px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 16px;
  background: linear-gradient(145deg, #0e91b5, #07506f);
  box-shadow: 0 12px 30px rgba(0, 174, 214, 0.2);
}

.wave {
  position: absolute;
  right: -8px;
  bottom: 7px;
  left: -8px;
  height: 19px;
  border-radius: 50%;
  background: var(--color-mint);
  opacity: 0.85;
  transform: rotate(-8deg);
}

.bubble {
  position: absolute;
  z-index: 1;
  display: block;
  border: 2px solid rgba(255, 255, 255, 0.8);
  border-radius: 50%;
}

.bubble-one {
  top: 10px;
  left: 13px;
  width: 8px;
  height: 8px;
}

.bubble-two {
  top: 18px;
  right: 11px;
  width: 5px;
  height: 5px;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-text strong {
  color: var(--color-white);
  font-size: 18px;
  letter-spacing: 0.01em;
}

.brand-text small {
  margin-top: 3px;
  color: var(--color-muted);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.navigation {
  display: flex;
  align-items: center;
  gap: 6px;
}

.navigation a {
  padding: 10px 14px;
  border: 1px solid transparent;
  border-radius: 999px;
  color: var(--color-muted);
  font-size: 14px;
  text-decoration: none;
  transition:
    color 180ms ease,
    background-color 180ms ease,
    border-color 180ms ease;
}

.navigation a:hover {
  color: var(--color-white);
  background: rgba(255, 255, 255, 0.07);
}

.navigation a.router-link-exact-active {
  border-color: rgba(77, 217, 232, 0.28);
  color: var(--color-white);
  background: rgba(77, 217, 232, 0.12);
}

.opening-hours {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 10px 15px;
  border: 1px solid rgba(133, 242, 208, 0.2);
  border-radius: 14px;
  background: rgba(133, 242, 208, 0.07);
}

.opening-hours span:last-child {
  display: flex;
  flex-direction: column;
}

.opening-hours small {
  color: var(--color-muted);
  font-size: 11px;
}

.opening-hours strong {
  margin-top: 2px;
  color: var(--color-mint);
  font-size: 13px;
  font-weight: 600;
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-mint);
  box-shadow: 0 0 14px rgba(133, 242, 208, 0.8);
}
.menu-toggle {
  width: 46px;
  height: 46px;
  padding: 0;
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border: 1px solid var(--color-border);
  color: white;
  background: rgba(255, 255, 255, 0.06);
  cursor: pointer;
}

.menu-toggle span {
  width: 21px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
  transition:
    transform 180ms ease,
    opacity 180ms ease;
}

.menu-toggle[aria-expanded='true'] span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.menu-toggle[aria-expanded='true'] span:nth-child(2) {
  opacity: 0;
}

.menu-toggle[aria-expanded='true'] span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

@media (max-width: 900px) {
  .header-inner {
    grid-template-columns: 1fr auto;
    padding: 14px 0;
  }

  .navigation {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-content: center;
  }
}

@media (max-width: 700px) {
  .header-inner {
    grid-template-columns: 1fr auto;
    gap: 14px;
    padding: 14px 0;
  }
  .brand {
    margin: 0;
  }
  .menu-toggle {
    display: flex;
  }
  .navigation {
    display: none;
    grid-column: 1 /-1;
    width: 100%;
    padding: 12px;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    border: 1px solid var(--color-border);
    border-radius: 16px;
    background: rgba(3, 27, 45, 0.96);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.25);
  }
  .navigation--open {
    display: flex;
  }
  .navigation a {
    width: 100%;
    padding: 13px 14px;
  }
  .opening-hours {
    display: none;
  }
}

.brand,
.opening-hours {
  margin: 0 auto;
}

.navigation {
  overflow-x: auto;
  justify-content: flex-start;
  width: 100%;
  padding-bottom: 4px;
}

.navigation a {
  flex-shrink: 0;
}
</style>
