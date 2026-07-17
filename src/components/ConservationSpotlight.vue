<script setup>
const conservationActions = [
  'Responsible animal care',
  'Marine habitat education',
  'Reducing single-use plastics',
]
</script>

<template>
  <section class="conservation">
    <div class="conservation-image">
      <img
        src="/images/coral-reef.png"
        alt="A colourful coral reef representing marine conservation"
      />

      <div class="image-label">
        <span>Our mission</span>
        Protect what lies beneath
      </div>
    </div>

    <div class="conservation-content">
      <p class="eyebrow">Conservation at our heart</p>

      <h2>Every visit can inspire ocean protection.</h2>

      <p class="description">
        Aquarium World connects visitors with marine life while explaining the challenges facing our
        oceans. Through engaging exhibits and educational experiences, we encourage everyone to make
        more ocean-friendly choices.
      </p>

      <ul class="action-list">
        <li v-for="action in conservationActions" :key="action">
          <span aria-hidden="true">✓</span>
          {{ action }}
        </li>
      </ul>

      <RouterLink class="conservation-link" to="/contact">
        Ask about our conservation work
        <span aria-hidden="true">→</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.conservation {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 20px 0 120px;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 80px;
}

.conservation-image {
  position: relative;
  min-height: 600px;
  overflow: hidden;
  border-radius: 26px;
  box-shadow: 0 35px 80px rgba(0, 0, 0, 0.3);
}

.conservation-image::after {
  position: absolute;
  inset: 0;
  content: '';
  background: linear-gradient(180deg, transparent 45%, rgba(2, 20, 34, 0.88) 100%);
}

.conservation-image img {
  width: 100%;
  height: 100%;
  position: absolute;
  object-fit: cover;
  transition: transform 700ms ease;
}

.conservation-image:hover img {
  transform: scale(1.04);
}

.image-label {
  position: absolute;
  right: 32px;
  bottom: 30px;
  left: 32px;
  z-index: 2;
  color: white;
  font-size: 25px;
  line-height: 1.2;
}

.image-label span {
  display: block;
  margin-bottom: 8px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.eyebrow {
  margin: 0 0 18px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

h2 {
  margin: 0;
  color: white;
  font-size: clamp(42px, 5vw, 68px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.045em;
}

.description {
  margin: 28px 0 0;
  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.75;
}

.action-list {
  margin: 32px 0;
  padding: 0;
  display: grid;
  gap: 14px;
  list-style: none;
}

.action-list li {
  display: flex;
  align-items: center;
  gap: 13px;
  color: #d5e8ef;
}

.action-list span {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border: 1px solid rgba(133, 242, 208, 0.3);
  border-radius: 50%;
  color: var(--color-mint);
  background: rgba(133, 242, 208, 0.08);
}

.conservation-link {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-cyan);
  color: var(--color-cyan);
  font-size: 14px;
  text-decoration: none;
}

.conservation-link span {
  transition: transform 180ms ease;
}

.conservation-link:hover span {
  transform: translateX(5px);
}

@media (max-width: 850px) {
  .conservation {
    grid-template-columns: 1fr;
    gap: 50px;
    padding-bottom: 80px;
  }

  .conservation-image {
    min-height: 500px;
  }
}

@media (max-width: 550px) {
  .conservation {
    width: min(100% - 32px, 1180px);
  }

  .conservation-image {
    min-height: 420px;
    border-radius: 18px;
  }

  .image-label {
    right: 22px;
    bottom: 22px;
    left: 22px;
  }
}
</style>
