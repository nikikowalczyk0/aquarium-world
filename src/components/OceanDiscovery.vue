<script setup>
import { ref } from 'vue'

const facts = [
  {
    category: 'Coral reefs',
    title: 'Reefs support an extraordinary variety of marine life.',
    description:
      'Coral reefs provide food, shelter and breeding areas for thousands of ocean species.',
  },
  {
    category: 'Deep ocean',
    title: 'Much of the deep ocean remains unexplored.',
    description:
      'Extreme pressure, darkness and low temperatures make deep-sea exploration incredibly challenging.',
  },
  {
    category: 'Coastal habitats',
    title: 'Rockpools change dramatically throughout the day.',
    description:
      'Animals living between the tides must survive waves, changing temperatures and periods without seawater.',
  },
  {
    category: 'Conservation',
    title: 'Small everyday choices can help protect the ocean.',
    description:
      'Reducing plastic use, choosing sustainable products and protecting local waterways can make a difference.',
  },
]

const currentFactIndex = ref(0)

function showNextFact() {
  currentFactIndex.value = (currentFactIndex.value + 1) % facts.length
}
</script>

<template>
  <section class="discovery">
    <div class="discovery-introduction">
      <p class="eyebrow">Ocean discovery</p>

      <h2>There is always more beneath the surface.</h2>

      <p>
        Explore a selection of facts about marine environments and the challenges faced by ocean
        wildlife.
      </p>
    </div>

    <article class="fact-card">
      <div class="fact-number">0{{ currentFactIndex + 1 }}</div>

      <div class="fact-content">
        <p class="fact-category">
          {{ facts[currentFactIndex].category }}
        </p>

        <h3>
          {{ facts[currentFactIndex].title }}
        </h3>

        <p class="fact-description">
          {{ facts[currentFactIndex].description }}
        </p>

        <button type="button" @click="showNextFact">
          Show another fact
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <p class="fact-progress">{{ currentFactIndex + 1 }} / {{ facts.length }}</p>
    </article>
  </section>
</template>

<style scoped>
.discovery {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 20px 0 120px;
  display: grid;
  grid-template-columns: 0.75fr 1.25fr;
  align-items: center;
  gap: 80px;
}

.discovery-introduction .eyebrow {
  margin: 0 0 18px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.discovery-introduction h2 {
  margin: 0;
  color: white;
  font-size: clamp(40px, 5vw, 66px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.045em;
}

.discovery-introduction > p:last-child {
  margin: 26px 0 0;
  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.75;
}

.fact-card {
  position: relative;
  min-height: 450px;
  overflow: hidden;
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  border: 1px solid rgba(77, 217, 232, 0.22);
  border-radius: 24px;
  background:
    radial-gradient(circle at 80% 15%, rgba(77, 217, 232, 0.25), transparent 32%),
    linear-gradient(145deg, rgba(6, 63, 92, 0.9), rgba(3, 27, 45, 0.96));
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.24);
}

.fact-card::before {
  position: absolute;
  top: -70px;
  right: -50px;
  width: 250px;
  height: 250px;
  content: '';
  border: 1px solid rgba(77, 217, 232, 0.22);
  border-radius: 50%;
}

.fact-number {
  position: absolute;
  top: 35px;
  left: 45px;
  color: rgba(255, 255, 255, 0.1);
  font-size: 100px;
  font-weight: 600;
  line-height: 1;
}

.fact-content {
  position: relative;
  z-index: 2;
}

.fact-category {
  margin: 0 0 14px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.fact-content h3 {
  max-width: 680px;
  margin: 0;
  color: white;
  font-size: clamp(30px, 4vw, 48px);
  font-weight: 500;
  line-height: 1.12;
  letter-spacing: -0.035em;
}

.fact-description {
  max-width: 650px;
  margin: 22px 0 30px;
  color: #b9d0da;
  font-size: 16px;
  line-height: 1.7;
}

button {
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 13px;
  border: 0;
  border-bottom: 1px solid var(--color-cyan);
  color: var(--color-cyan);
  background: transparent;
  font-size: 14px;
  cursor: pointer;
}

button span {
  font-size: 18px;
  transition: transform 180ms ease;
}

button:hover span {
  transform: translateX(5px);
}

.fact-progress {
  position: absolute;
  right: 30px;
  bottom: 24px;
  margin: 0;
  color: var(--color-muted);
  font-size: 12px;
}

@media (max-width: 850px) {
  .discovery {
    grid-template-columns: 1fr;
    gap: 45px;
  }
}

@media (max-width: 550px) {
  .discovery {
    width: min(100% - 32px, 1180px);
    padding-bottom: 80px;
  }

  .fact-card {
    min-height: 500px;
    padding: 32px 24px;
    border-radius: 18px;
  }

  .fact-number {
    top: 28px;
    left: 24px;
    font-size: 80px;
  }

  .fact-progress {
    right: 24px;
  }
}
</style>
