<script setup>
const currentYear = new Date().getFullYear()
const aquariumName = 'Aquarium World'
</script>

<template>
  <footer class="site-footer">
    <div class="footer-content">
      <div class="footer-brand">
        <RouterLink class="brand" to="/">
          {{ aquariumName }}
        </RouterLink>

        <p>Inspiring curiosity about marine life, underwater habitats and ocean conservation.</p>

        <div class="opening-hours">
          <span class="status-dot"></span>

          <div>
            <small>Open every day</small>
            <strong>09:00 – 18:00</strong>
          </div>
        </div>
      </div>

      <div class="footer-column">
        <h2>Explore</h2>

        <nav aria-label="Footer navigation">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/zones">Aquarium zones</RouterLink>
          <RouterLink to="/faq">Frequently asked questions</RouterLink>
          <RouterLink to="/contact">Contact us</RouterLink>
        </nav>
      </div>

      <div class="footer-column">
        <h2>Discover</h2>

        <ul>
          <li>Marine habitats</li>
          <li>Interactive experiences</li>
          <li>Ocean conservation</li>
          <li>Family learning</li>
        </ul>
      </div>

      <div class="footer-message">
        <p class="message-label">Protect what lies beneath</p>

        <p>Small choices can make a meaningful difference to rivers, coastlines and oceans.</p>

        <RouterLink to="/contact">
          Ask about our work
          <span aria-hidden="true">→</span>
        </RouterLink>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© {{ currentYear }} {{ aquariumName }}</p>

      <p>Marine discovery · Education · Conservation</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--color-border);
  background: radial-gradient(circle at 85% 10%, rgba(77, 217, 232, 0.1), transparent 25%), #021521;
}

.footer-content {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 80px 0 65px;
  display: grid;
  grid-template-columns: 1.3fr 0.7fr 0.7fr 1fr;
  gap: 60px;
}

.brand {
  color: white;
  font-size: 25px;
  font-weight: 600;
  text-decoration: none;
}

.footer-brand > p {
  max-width: 340px;
  margin: 20px 0 28px;
  color: var(--color-muted);
  line-height: 1.7;
}

.opening-hours {
  width: fit-content;
  padding: 12px 15px;
  display: flex;
  align-items: center;
  gap: 11px;
  border: 1px solid rgba(133, 242, 208, 0.2);
  border-radius: 14px;
  background: rgba(133, 242, 208, 0.06);
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-mint);
  box-shadow: 0 0 14px rgba(133, 242, 208, 0.7);
}

.opening-hours div {
  display: flex;
  flex-direction: column;
}

.opening-hours small {
  color: var(--color-muted);
  font-size: 11px;
}

.opening-hours strong {
  margin-top: 3px;
  color: var(--color-mint);
  font-size: 13px;
  font-weight: 600;
}

.footer-column h2 {
  margin: 4px 0 24px;
  color: white;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.footer-column nav,
.footer-column ul {
  margin: 0;
  padding: 0;
  display: grid;
  gap: 14px;
  list-style: none;
}

.footer-column a,
.footer-column li {
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
  text-decoration: none;
}

.footer-column a {
  transition: color 180ms ease;
}

.footer-column a:hover {
  color: var(--color-cyan);
}

.footer-message {
  padding: 27px;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.035);
}

.message-label {
  margin: 0;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.footer-message > p:nth-child(2) {
  margin: 18px 0 24px;
  color: var(--color-muted);
  line-height: 1.7;
}

.footer-message a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--color-cyan);
  color: var(--color-cyan);
  font-size: 14px;
  text-decoration: none;
}

.footer-message a span {
  transition: transform 180ms ease;
}

.footer-message a:hover span {
  transform: translateX(5px);
}

.footer-bottom {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 25px 0;
  display: flex;
  justify-content: space-between;
  gap: 30px;
  border-top: 1px solid var(--color-border);
}

.footer-bottom p {
  margin: 0;
  color: var(--color-muted);
  font-size: 12px;
}

@media (max-width: 950px) {
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .footer-content {
    width: min(100% - 32px, 1180px);
    padding-top: 60px;
    grid-template-columns: 1fr;
    gap: 45px;
  }

  .footer-bottom {
    width: min(100% - 32px, 1180px);
    flex-direction: column;
    gap: 10px;
  }
}
</style>
