<template>
  <main class="not-found-page">
    <div class="content">
      <p class="error-code">404</p>

      <p class="eyebrow">Lost beneath the surface</p>

      <h1>This page has drifted away.</h1>

      <p class="description">
        The page you are looking for does not exist or may have moved to another part of Aquarium
        World.
      </p>

      <RouterLink class="home-link" to="/">
        Return to the homepage
        <span aria-hidden="true">→</span>
      </RouterLink>
    </div>
  </main>
</template>

<style scoped>
.not-found-page {
  width: min(1180px, calc(100% - 48px));
  min-height: 75vh;
  margin: 0 auto;
  display: grid;
  place-items: center;
  text-align: center;
}

.content {
  max-width: 760px;
  padding: 100px 0;
}

.error-code {
  margin: 0;
  color: rgba(77, 217, 232, 0.16);
  font-size: clamp(130px, 25vw, 280px);
  font-weight: 700;
  line-height: 0.75;
  letter-spacing: -0.08em;
}

.eyebrow {
  margin: 40px 0 18px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: white;
  font-size: clamp(42px, 6vw, 76px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.05em;
}

.description {
  max-width: 620px;
  margin: 28px auto 34px;
  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.75;
}

.home-link {
  min-height: 54px;
  padding: 0 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  border-radius: 13px;
  color: #032535;
  background: linear-gradient(135deg, var(--color-cyan), var(--color-mint));
  font-weight: 600;
  text-decoration: none;
  transition: transform 180ms ease;
}

.home-link:hover {
  transform: translateY(-3px);
}

@media (max-width: 550px) {
  .not-found-page {
    width: min(100% - 32px, 1180px);
  }

  .content {
    padding: 80px 0;
  }

  .home-link {
    width: 100%;
  }
}
</style>
