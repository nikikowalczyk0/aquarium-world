<script setup>
import ZoneCard from '../components/ZoneCard.vue'
import ConservationSpotlight from '../components/ConservationSpotlight.vue'
import OceanDiscovery from '../components/OceanDiscovery.vue'
import VisitCallout from '../components/VisitCallout.vue'
import { zones } from '../data/zones'

const experiences = [
  {
    id: 1,
    title: 'Ocean Tunnel Walk',
    description:
      'Walk beneath sharks, rays and schools of fish in our immersive underwater tunnel.',
    image: zones[1].image,
  },
  {
    id: 2,
    title: 'Interactive Rockpool',
    description: 'Discover coastal creatures through a supervised, hands-on learning experience.',
    image: zones[2].image,
  },
  {
    id: 3,
    title: 'Coral Reef Discovery',
    description:
      'Explore the relationships between coral, tropical fish and the wider reef ecosystem.',
    image: zones[3].image,
  },
]
</script>

<template>
  <main class="home-page">
    <section class="hero">
      <div class="hero-overlay"></div>

      <div class="hero-content">
        <p class="eyebrow">Indoor aquarium · Marine discovery · Conservation</p>

        <h1>
          Enter a world
          <span>beneath the surface.</span>
        </h1>

        <p class="hero-description">
          Discover colourful coral reefs, mysterious deep-sea creatures and immersive marine
          experiences for the whole family.
        </p>

        <div class="hero-actions">
          <RouterLink class="primary-button" to="/zones">
            Explore our zones
            <span aria-hidden="true">→</span>
          </RouterLink>

          <a class="secondary-button" href="#highlights"> Discover more </a>
        </div>
      </div>

      <aside class="opening-card">
        <p class="opening-label">Plan your visit</p>

        <div class="opening-status">
          <span class="status-dot"></span>
          Open every day
        </div>

        <p class="opening-time">09:00 – 18:00</p>

        <p class="opening-note">
          Explore marine habitats, interactive experiences and conservation stories throughout the
          aquarium.
        </p>
      </aside>

      <div class="hero-bottom" id="highlights">
        <div class="highlight">
          <strong>4</strong>
          <span>Immersive zones</span>
        </div>

        <div class="highlight">
          <strong>Daily</strong>
          <span>Interactive experiences</span>
        </div>

        <div class="highlight">
          <strong>Ocean</strong>
          <span>Conservation stories</span>
        </div>
      </div>
    </section>

    <section class="featured-zones">
      <div class="section-heading">
        <div>
          <p class="section-eyebrow">Explore Aquarium World</p>
          <h2>Four habitats. Four different worlds.</h2>
        </div>

        <RouterLink class="zones-link" to="/zones">
          View all zones
          <span aria-hidden="true">→</span>
        </RouterLink>
      </div>

      <div class="zone-grid">
        <ZoneCard v-for="zone in zones" :key="zone.id" :zone="zone" />
      </div>
    </section>

    <section class="experiences-section">
      <div class="experiences-heading">
        <p class="section-eyebrow">More than an aquarium</p>

        <h2>Experiences that bring the ocean closer.</h2>

        <p>
          Discover immersive exhibits and interactive activities created for curious visitors of all
          ages.
        </p>
      </div>

      <div class="experiences-grid">
        <article v-for="experience in experiences" :key="experience.id" class="experience-card">
          <img :src="experience.image" :alt="experience.title" />

          <div class="experience-overlay"></div>

          <div class="experience-content">
            <span>Interactive experience</span>
            <h3>{{ experience.title }}</h3>
            <p>{{ experience.description }}</p>
          </div>
        </article>
      </div>
    </section>

    <OceanDiscovery />

    <ConservationSpotlight />
    <VisitCallout />
  </main>
</template>

<style scoped>
.home-page {
  width: 100%;
  max-width: none;
  margin: 0;
}

.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 180px max(6vw, 30px) 150px;

  background:
    linear-gradient(
      90deg,
      rgba(2, 20, 34, 0.95) 0%,
      rgba(2, 26, 43, 0.7) 50%,
      rgba(2, 26, 43, 0.15) 100%
    ),
    url('/images/underwater-hero.jpg') center / cover no-repeat;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at 75% 30%, rgba(77, 217, 232, 0.18), transparent 32%),
    linear-gradient(180deg, transparent 60%, rgba(2, 20, 34, 0.85) 100%);
}

.hero-content {
  position: relative;
  z-index: 2;
  width: min(720px, 60%);
}

.eyebrow {
  margin: 0 0 22px;
  color: var(--color-cyan);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: var(--color-white);
  font-size: clamp(56px, 7vw, 108px);
  font-weight: 500;
  line-height: 0.93;
  letter-spacing: -0.055em;
}

h1 span {
  display: block;
  color: transparent;
  background: linear-gradient(90deg, var(--color-cyan), var(--color-mint));
  background-clip: text;
}

.hero-description {
  max-width: 650px;
  margin: 32px 0 0;
  color: #bdd4de;
  font-size: 18px;
  line-height: 1.75;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 38px;
}

.primary-button,
.secondary-button {
  min-height: 54px;
  padding: 0 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 180ms ease,
    background-color 180ms ease,
    border-color 180ms ease;
}

.primary-button {
  color: #032535;
  background: linear-gradient(135deg, var(--color-cyan), var(--color-mint));
  box-shadow: 0 20px 45px rgba(77, 217, 232, 0.2);
}

.secondary-button {
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: white;
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(10px);
}

.primary-button:hover,
.secondary-button:hover {
  transform: translateY(-3px);
}

.secondary-button:hover {
  border-color: var(--color-cyan);
  background: rgba(77, 217, 232, 0.12);
}

.opening-card {
  position: absolute;
  right: max(6vw, 30px);
  top: 50%;
  z-index: 2;
  width: 310px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 20px;
  background: rgba(3, 27, 45, 0.66);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(18px);
  transform: translateY(-50%);
}

.opening-label {
  margin: 0 0 20px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.opening-status {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-muted);
  font-size: 14px;
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-mint);
  box-shadow: 0 0 15px rgba(133, 242, 208, 0.8);
}

.opening-time {
  margin: 14px 0 20px;
  color: white;
  font-size: 31px;
  font-weight: 500;
  letter-spacing: -0.03em;
}

.opening-note {
  margin: 0;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.13);
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.7;
}

.hero-bottom {
  position: absolute;
  right: max(6vw, 30px);
  bottom: 32px;
  left: max(6vw, 30px);
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid rgba(255, 255, 255, 0.16);
}

.highlight {
  padding: 24px 30px;
  display: flex;
  align-items: center;
  gap: 16px;
  border-right: 1px solid rgba(255, 255, 255, 0.13);
}

.highlight:first-child {
  padding-left: 0;
}

.highlight:last-child {
  border-right: 0;
}

.highlight strong {
  color: var(--color-cyan);
  font-size: 20px;
  font-weight: 500;
}

.highlight span {
  color: var(--color-muted);
  font-size: 13px;
}

.featured-zones {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 110px 0;
}

.section-heading {
  margin-bottom: 42px;
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 40px;
}

.section-eyebrow {
  margin: 0 0 15px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.section-heading h2 {
  max-width: 720px;
  margin: 0;
  color: white;
  font-size: clamp(38px, 5vw, 68px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.045em;
}

.zones-link {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--color-cyan);
  color: var(--color-cyan);
  font-size: 14px;
  text-decoration: none;
}

.zone-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.experiences-section {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 20px 0 120px;
}

.experiences-heading {
  max-width: 760px;
  margin-bottom: 42px;
}

.experiences-heading h2 {
  margin: 0;
  color: white;
  font-size: clamp(38px, 5vw, 68px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.045em;
}

.experiences-heading > p:last-child {
  max-width: 650px;
  margin: 24px 0 0;
  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.experiences-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.experience-card {
  position: relative;
  min-height: 470px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: #062f46;
}

.experience-card img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 600ms ease;
}

.experience-card:hover img {
  transform: scale(1.07);
}

.experience-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(3, 27, 45, 0.08) 20%, rgba(3, 27, 45, 0.97) 92%);
}

.experience-content {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 2;
  padding: 28px;
}

.experience-content span {
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.experience-content h3 {
  margin: 13px 0;
  color: white;
  font-size: 27px;
  font-weight: 500;
}

.experience-content p {
  margin: 0;
  color: #b9d0da;
  font-size: 14px;
  line-height: 1.65;
}

@media (max-width: 1000px) {
  .hero {
    min-height: auto;
    padding-top: 150px;
    padding-bottom: 40px;
    flex-direction: column;
    align-items: stretch;
  }

  .hero-content {
    width: 100%;
    max-width: 720px;
  }

  .opening-card {
    position: relative;
    top: auto;
    right: auto;
    width: 100%;
    max-width: 500px;
    margin-top: 36px;
    transform: none;
  }

  .hero-bottom {
    position: relative;
    right: auto;
    bottom: auto;
    left: auto;
    width: 100%;
    margin-top: 55px;
  }
}

@media (max-width: 850px) {
  .experiences-grid {
    grid-template-columns: 1fr;
  }

  .experience-card {
    min-height: 420px;
  }
}

@media (max-width: 700px) {
  .hero {
    padding-right: 24px;
    padding-left: 24px;
    padding: 130px 24px 40px;

    .section-heading {
      align-items: flex-start;
      flex-direction: column;
    }

    .zone-grid {
      grid-template-columns: 1fr;
    }

    .featured-zones {
      width: min(100% - 32px, 1180px);
      padding: 75px 0;
    }
  }

  h1 {
    font-size: 52px;
  }

  .hero-description {
    font-size: 16px;
  }

  .hero-actions {
    flex-direction: column;
  }

  .primary-button,
  .secondary-button {
    width: 100%;
  }

  .hero-bottom {
    right: 24px;
    bottom: 20px;
    left: 24px;
    grid-template-columns: 1fr;
  }

  .highlight,
  .highlight:first-child {
    padding: 14px 0;
    border-right: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.13);
  }

  .highlight:last-child {
    border-bottom: 0;
  }
}
@media (max-width: 700px) {
  .featured-zones {
    width: min(100% - 32px, 1180px);
    padding: 75px 0;
  }

  .section-heading {
    flex-direction: column;
    align-items: flex-start;
  }

  .zone-grid {
    grid-template-columns: 1fr;
  }
}
</style>
