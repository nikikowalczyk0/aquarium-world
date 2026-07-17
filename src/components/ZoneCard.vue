<script setup>
defineProps({
  zone: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink class="zone-card" :to="`/zones#${zone.slug}`" :aria-label="`Discover ${zone.name}`">
    <img
      class="zone-image"
      :src="zone.image"
      :alt="`${zone.name} at Aquarium World`"
      :style="{ objectPosition: zone.imagePosition }"
    />

    <div class="zone-overlay"></div>

    <div class="zone-content">
      <span class="zone-link">
        Discover this zone
        <span aria-hidden="true">→</span>
      </span>

      <p class="zone-tagline">{{ zone.tagline }}</p>

      <h3>{{ zone.name }}</h3>

      <p class="zone-description">
        {{ zone.description }}
      </p>

      <span class="zone-experience">
        {{ zone.experience }}
      </span>
    </div>
  </RouterLink>
</template>

<style scoped>
.zone-card {
  position: relative;
  color: inherit;
  text-decoration: none;
  min-height: 440px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 22px;
  background: #062f46;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.22);
  transition:
    transform 220ms ease,
    border-color 220ms ease;
}

.zone-card:hover {
  transform: translateY(-8px);
  border-color: rgba(77, 217, 232, 0.55);
}

.zone-image {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 600ms ease;
}

.zone-card:hover .zone-image {
  transform: scale(1.06);
}

.zone-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(3, 27, 45, 0.05) 15%, rgba(3, 27, 45, 0.95) 90%);
}

.zone-content {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 2;
  padding: 34px;
}

.zone-tagline {
  margin: 0 0 12px;
  color: var(--color-cyan);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

h3 {
  margin: 0;
  color: white;
  font-size: 31px;
  font-weight: 500;
  letter-spacing: -0.03em;
}

.zone-description {
  max-width: 520px;
  margin: 16px 0 22px;
  color: #b9d0da;
  line-height: 1.65;
}

.zone-experience {
  display: inline-flex;
  padding: 8px 12px;
  border: 1px solid rgba(133, 242, 208, 0.3);
  border-radius: 999px;
  color: var(--color-mint);
  font-size: 12px;
  background: rgba(3, 27, 45, 0.55);
  backdrop-filter: blur(10px);
}

.zone-link {
  margin-top: 22px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
  font-size: 14px;
  font-weight: 600;
}

.zone-link span {
  color: var(--color-cyan);
  font-size: 18px;
  transition: transform 180ms ease;
}

.zone-card:hover .zone-link span {
  transform: translateX(5px);
}
</style>
