<script setup>
import { zones } from '../data/zones'
</script>

<template>
  <main class="zones-page">
    <section class="zones-hero">
      <div class="hero-content">
        <p class="eyebrow">Explore Aquarium World</p>

        <h1>Four habitats. Endless discoveries.</h1>

        <p class="hero-description">
          Journey from colourful coral reefs to the mysterious deep ocean, coastal rockpools and
          tropical freshwater environments.
        </p>
      </div>

      <div class="opening-card">
        <span class="status-dot"></span>

        <div>
          <small>Open every day</small>
          <strong>09:00 – 18:00</strong>
        </div>
      </div>
    </section>

    <nav class="zone-navigation" aria-label="Aquarium zones">
      <a v-for="zone in zones" :key="zone.id" :href="`#${zone.slug}`">
        <span>0{{ zone.id }}</span>
        {{ zone.name }}
      </a>
    </nav>

    <div class="zones-list">
      <section
        v-for="(zone, index) in zones"
        :id="zone.slug"
        :key="zone.id"
        class="zone-section"
        :class="{ 'zone-section--reverse': index % 2 === 1 }"
      >
        <div class="zone-image-wrapper">
          <img
            :src="zone.image"
            :alt="`${zone.name} at Aquarium World`"
            :style="{ objectPosition: zone.imagePosition }"
          />

          <div class="image-number">0{{ zone.id }}</div>
        </div>

        <div class="zone-content">
          <p class="zone-tagline">{{ zone.tagline }}</p>

          <h2>{{ zone.name }}</h2>

          <p class="zone-description">
            {{ zone.description }}
          </p>

          <div class="experience-box">
            <span class="experience-label">Featured experience</span>
            <strong>{{ zone.experience }}</strong>
          </div>

          <RouterLink class="contact-link" to="/contact">
            Ask us about this zone
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.zones-page {
  width: 100%;
  max-width: none;
  margin: 0;
}

.zones-hero {
  width: min(1180px, calc(100% - 48px));
  min-height: 520px;
  margin: 0 auto;
  padding: 120px 0 80px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 70px;
}

.hero-content {
  max-width: 780px;
}

.eyebrow,
.zone-tagline {
  margin: 0 0 18px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: white;
  font-size: clamp(55px, 7vw, 100px);
  font-weight: 500;
  line-height: 0.95;
  letter-spacing: -0.055em;
}

.hero-description {
  max-width: 680px;
  margin: 30px 0 0;
  color: var(--color-muted);
  font-size: 18px;
  line-height: 1.75;
}

.opening-card {
  flex-shrink: 0;
  padding: 17px 20px;
  display: flex;
  align-items: center;
  gap: 13px;
  border: 1px solid rgba(133, 242, 208, 0.22);
  border-radius: 15px;
  background: rgba(133, 242, 208, 0.06);
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-mint);
  box-shadow: 0 0 15px rgba(133, 242, 208, 0.8);
}

.opening-card div {
  display: flex;
  flex-direction: column;
}

.opening-card small {
  color: var(--color-muted);
  font-size: 11px;
}

.opening-card strong {
  margin-top: 3px;
  color: var(--color-mint);
  font-size: 14px;
  font-weight: 600;
}

.zone-navigation {
  position: sticky;
  top: 76px;
  z-index: 20;
  padding: 0 max(24px, calc((100% - 1180px) / 2));
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  background: rgba(3, 27, 45, 0.9);
  backdrop-filter: blur(18px);
}

.zone-navigation a {
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 11px;
  border-right: 1px solid var(--color-border);
  color: var(--color-muted);
  font-size: 13px;
  text-decoration: none;
  transition:
    color 180ms ease,
    background-color 180ms ease;
}

.zone-navigation a:first-child {
  border-left: 1px solid var(--color-border);
}

.zone-navigation a:hover {
  color: white;
  background: rgba(77, 217, 232, 0.08);
}

.zone-navigation span {
  color: var(--color-cyan);
  font-size: 11px;
}

.zones-list {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 110px 0;
}

.zone-section {
  scroll-margin-top: 175px;
  min-height: 620px;
  margin-bottom: 120px;
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  align-items: center;
  gap: 80px;
}

.zone-section:last-child {
  margin-bottom: 0;
}

.zone-section--reverse .zone-image-wrapper {
  order: 2;
}

.zone-section--reverse .zone-content {
  order: 1;
}

.zone-image-wrapper {
  position: relative;
  min-height: 600px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 26px;
  box-shadow: 0 35px 80px rgba(0, 0, 0, 0.3);
}

.zone-image-wrapper::after {
  position: absolute;
  inset: 0;
  content: '';
  background: linear-gradient(180deg, transparent 50%, rgba(3, 27, 45, 0.7) 100%);
}

.zone-image-wrapper img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 700ms ease;
}

.zone-image-wrapper:hover img {
  transform: scale(1.04);
}

.image-number {
  position: absolute;
  right: 25px;
  bottom: 18px;
  z-index: 2;
  color: rgba(255, 255, 255, 0.75);
  font-size: 70px;
  font-weight: 500;
  line-height: 1;
}

.zone-content h2 {
  margin: 0;
  color: white;
  font-size: clamp(42px, 5vw, 70px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.045em;
}

.zone-description {
  margin: 28px 0;
  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.8;
}

.experience-box {
  margin-bottom: 32px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border: 1px solid rgba(133, 242, 208, 0.2);
  border-radius: 16px;
  background: rgba(133, 242, 208, 0.055);
}

.experience-label {
  color: var(--color-muted);
  font-size: 11px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.experience-box strong {
  color: var(--color-mint);
  font-size: 17px;
  font-weight: 500;
}

.contact-link {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--color-cyan);
  color: var(--color-cyan);
  font-size: 14px;
  text-decoration: none;
}

.contact-link span {
  transition: transform 180ms ease;
}

.contact-link:hover span {
  transform: translateX(5px);
}

@media (max-width: 900px) {
  .zones-hero {
    min-height: auto;
    padding-top: 90px;
    flex-direction: column;
    align-items: flex-start;
  }

  .zone-navigation {
    position: static;
    grid-template-columns: repeat(2, 1fr);
  }

  .zone-section {
    grid-template-columns: 1fr;
    gap: 45px;
  }

  .zone-section--reverse .zone-image-wrapper,
  .zone-section--reverse .zone-content {
    order: initial;
  }

  .zone-image-wrapper {
    min-height: 500px;
  }
}

@media (max-width: 550px) {
  .zones-hero,
  .zones-list {
    width: min(100% - 32px, 1180px);
  }

  .zones-hero {
    padding-top: 70px;
  }

  h1 {
    font-size: 54px;
  }

  .zone-navigation {
    grid-template-columns: 1fr;
  }

  .zone-navigation a {
    border-right: 0;
    border-bottom: 1px solid var(--color-border);
  }

  .zone-navigation a:first-child {
    border-left: 0;
  }

  .zones-list {
    padding: 75px 0;
  }

  .zone-section {
    min-height: auto;
    margin-bottom: 85px;
  }

  .zone-image-wrapper {
    min-height: 420px;
    border-radius: 18px;
  }

  .image-number {
    font-size: 55px;
  }
}

@media (max-width: 550px) {
  .zone-card {
    min-height: 500px;
    border-radius: 18px;
  }

  .zone-conent {
    padding: 24px;
  }

  h3 {
    font-size: 28px;
    line-height: 1.1;
  }

  .zone-description {
    font-size: 15px;
    line-height: 1.6;
  }

  .zone-experience {
    max-width: 100%;
  }
}
</style>
