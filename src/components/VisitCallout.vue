<template>
  <section class="visit-callout">
    <div class="callout-overlay"></div>

    <div class="callout-content">
      <p class="eyebrow">Your underwater journey begins here</p>

      <h2>Ready to explore Aquarium World?</h2>

      <p class="description">
        Discover immersive habitats, fascinating marine species and interactive experiences created
        for visitors of all ages.
      </p>

      <div class="callout-actions">
        <RouterLink class="primary-link" to="/zones">
          Explore our zones
          <span aria-hidden="true">→</span>
        </RouterLink>

        <RouterLink class="secondary-link" to="/contact"> Contact us </RouterLink>
      </div>
    </div>

    <aside class="hours-card">
      <span class="status-dot"></span>

      <div>
        <small>Open every day</small>
        <strong>09:00 – 18:00</strong>
      </div>
    </aside>
  </section>
</template>

<style scoped>
.visit-callout {
  position: relative;
  width: min(1180px, calc(100% - 48px));
  min-height: 560px;
  overflow: hidden;
  margin: 0 auto 110px;
  padding: 70px;
  display: flex;
  align-items: center;
  border: 1px solid var(--color-border);
  border-radius: 28px;
  background: url('/images/deep-sea.png') center / cover no-repeat;
  box-shadow: 0 35px 90px rgba(0, 0, 0, 0.35);
}

.callout-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(2, 20, 34, 0.96) 0%,
    rgba(2, 20, 34, 0.72) 55%,
    rgba(2, 20, 34, 0.25) 100%
  );
}

.callout-content {
  position: relative;
  z-index: 2;
  max-width: 680px;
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
  font-size: clamp(44px, 6vw, 76px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.05em;
}

.description {
  max-width: 620px;
  margin: 26px 0 0;
  color: #bed5df;
  font-size: 17px;
  line-height: 1.75;
}

.callout-actions {
  margin-top: 34px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.primary-link,
.secondary-link {
  min-height: 52px;
  padding: 0 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  border-radius: 13px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 180ms ease,
    background-color 180ms ease;
}

.primary-link {
  color: #032535;
  background: linear-gradient(135deg, var(--color-cyan), var(--color-mint));
}

.secondary-link {
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: white;
  background: rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(10px);
}

.primary-link:hover,
.secondary-link:hover {
  transform: translateY(-3px);
}

.hours-card {
  position: absolute;
  right: 30px;
  bottom: 30px;
  z-index: 2;
  padding: 15px 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid rgba(133, 242, 208, 0.22);
  border-radius: 15px;
  background: rgba(3, 27, 45, 0.76);
  backdrop-filter: blur(15px);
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
}

.hours-card strong {
  margin-top: 3px;
  color: var(--color-mint);
  font-weight: 600;
}

@media (max-width: 700px) {
  .visit-callout {
    width: min(100% - 32px, 1180px);
    min-height: 650px;
    margin-bottom: 75px;
    padding: 45px 25px 140px;
    align-items: flex-start;
    border-radius: 18px;
  }

  .callout-actions {
    flex-direction: column;
  }

  .primary-link,
  .secondary-link {
    width: 100%;
  }

  .hours-card {
    right: 25px;
    bottom: 25px;
    left: 25px;
  }
}
</style>
