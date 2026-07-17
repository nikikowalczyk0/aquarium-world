<script setup>
import { ref } from 'vue'

const questions = [
  {
    id: 1,
    question: 'What are the aquarium opening times?',
    answer:
      'Aquarium World is open every day from 09:00 to 18:00, giving visitors plenty of time to explore every marine zone.',
  },
  {
    id: 2,
    question: 'Is Aquarium World suitable for children?',
    answer:
      'Yes. Our exhibits, interactive activities and educational experiences are designed for curious visitors of all ages.',
  },
  {
    id: 3,
    question: 'Is the aquarium accessible?',
    answer:
      'The aquarium includes step-free routes, accessible facilities and spacious viewing areas throughout the main visitor journey.',
  },
  {
    id: 4,
    question: 'Can visitors take photographs?',
    answer:
      'Personal photography is welcome. We ask visitors not to use flash, as bright light may disturb some marine animals.',
  },
  {
    id: 5,
    question: 'Are there places to rest during a visit?',
    answer:
      'Seating and quiet rest areas are available throughout Aquarium World, including spaces close to the main exhibits.',
  },
  {
    id: 6,
    question: 'How does Aquarium World support conservation?',
    answer:
      'We promote responsible animal care, marine habitat education and practical ways visitors can reduce their impact on rivers and oceans.',
  },
]

const openQuestionId = ref(1)

function toggleQuestion(id) {
  if (openQuestionId.value === id) {
    openQuestionId.value = null
  } else {
    openQuestionId.value = id
  }
}
</script>

<template>
  <main class="faq-page">
    <section class="faq-hero">
      <div>
        <p class="eyebrow">Visitor information</p>

        <h1>Questions before you dive in?</h1>

        <p class="hero-description">
          Find answers about opening times, accessibility, photography and visiting Aquarium World.
        </p>
      </div>

      <aside class="hours-card">
        <span class="status-dot"></span>

        <div>
          <small>Open every day</small>
          <strong>09:00 – 18:00</strong>
        </div>
      </aside>
    </section>

    <section class="faq-layout">
      <aside class="help-card">
        <p class="help-label">Still need help?</p>

        <h2>Our team is here to help.</h2>

        <p>
          Send us your question through our contact form and we will help you prepare for your
          visit.
        </p>

        <RouterLink to="/contact">
          Contact Aquarium World
          <span aria-hidden="true">→</span>
        </RouterLink>
      </aside>

      <div class="faq-list">
        <article
          v-for="question in questions"
          :key="question.id"
          class="faq-item"
          :class="{ 'faq-item--open': openQuestionId === question.id }"
        >
          <button
            type="button"
            :aria-expanded="openQuestionId === question.id"
            :aria-controls="`answer-${question.id}`"
            @click="toggleQuestion(question.id)"
          >
            <span class="question-number">0{{ question.id }}</span>

            <span class="question-text">
              {{ question.question }}
            </span>

            <span class="faq-icon" aria-hidden="true">
              {{ openQuestionId === question.id ? '−' : '+' }}
            </span>
          </button>

          <div
            v-if="openQuestionId === question.id"
            :id="`answer-${question.id}`"
            class="faq-answer"
          >
            <p>{{ question.answer }}</p>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.faq-page {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding-bottom: 120px;
}

.faq-hero {
  min-height: 480px;
  padding: 110px 0 75px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 70px;
  border-bottom: 1px solid var(--color-border);
}

.faq-hero > div:first-child {
  max-width: 800px;
}

.eyebrow,
.help-label {
  margin: 0 0 18px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: white;
  font-size: clamp(55px, 7vw, 96px);
  font-weight: 500;
  line-height: 0.96;
  letter-spacing: -0.055em;
}

.hero-description {
  max-width: 680px;
  margin: 30px 0 0;
  color: var(--color-muted);
  font-size: 18px;
  line-height: 1.75;
}

.hours-card {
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

.hours-card div {
  display: flex;
  flex-direction: column;
}

.hours-card small {
  color: var(--color-muted);
  font-size: 11px;
}

.hours-card strong {
  margin-top: 3px;
  color: var(--color-mint);
  font-size: 14px;
}

.faq-layout {
  padding-top: 90px;
  display: grid;
  grid-template-columns: 0.65fr 1.35fr;
  align-items: start;
  gap: 80px;
}

.help-card {
  position: sticky;
  top: 120px;
  padding: 32px;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background:
    radial-gradient(circle at 90% 10%, rgba(77, 217, 232, 0.14), transparent 35%),
    rgba(255, 255, 255, 0.04);
}

.help-card h2 {
  margin: 0;
  color: white;
  font-size: 34px;
  font-weight: 500;
  line-height: 1.1;
}

.help-card > p:nth-child(3) {
  margin: 22px 0 28px;
  color: var(--color-muted);
  line-height: 1.7;
}

.help-card a {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--color-cyan);
  color: var(--color-cyan);
  font-size: 14px;
  text-decoration: none;
}

.help-card a span {
  transition: transform 180ms ease;
}

.help-card a:hover span {
  transform: translateX(5px);
}

.faq-list {
  border-top: 1px solid var(--color-border);
}

.faq-item {
  border-bottom: 1px solid var(--color-border);
  transition: background-color 180ms ease;
}

.faq-item--open {
  background: rgba(77, 217, 232, 0.035);
}

.faq-item button {
  width: 100%;
  padding: 28px 20px;
  display: grid;
  grid-template-columns: 45px 1fr auto;
  align-items: center;
  gap: 16px;
  border: 0;
  color: white;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.question-number {
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.1em;
}

.question-text {
  font-size: 20px;
  font-weight: 500;
  line-height: 1.4;
}

.faq-icon {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  color: var(--color-cyan);
  font-size: 21px;
}

.faq-answer {
  padding: 0 72px 30px 81px;
}

.faq-answer p {
  max-width: 720px;
  margin: 0;
  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.75;
}

@media (max-width: 850px) {
  .faq-hero {
    min-height: auto;
    flex-direction: column;
    align-items: flex-start;
  }

  .faq-layout {
    grid-template-columns: 1fr;
    gap: 50px;
  }

  .help-card {
    position: static;
  }
}

@media (max-width: 550px) {
  .faq-page {
    width: min(100% - 32px, 1180px);
    padding-bottom: 80px;
  }

  .faq-hero {
    padding-top: 70px;
  }

  h1 {
    font-size: 52px;
  }

  .faq-layout {
    padding-top: 60px;
  }

  .faq-item button {
    padding: 24px 8px;
    grid-template-columns: 32px 1fr auto;
    gap: 10px;
  }

  .question-text {
    font-size: 17px;
  }

  .faq-answer {
    padding: 0 48px 25px 50px;
  }
}
</style>
