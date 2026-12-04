<template>
  <nav class="mobile-bottom-bar" aria-label="Quick mobile actions">
    <a href="#schedule" class="mbar-item">
      <Calendar :size="18" />
      <span>Schedule</span>
    </a>
    <a href="#gallery" class="mbar-item">
      <Images :size="18" />
      <span>Gallery</span>
    </a>
    <a href="#faq" class="mbar-item">
      <MapPin :size="18" />
      <span>Venues</span>
    </a>
    <a href="#rsvp" class="mbar-item mbar-rsvp">
      <Heart :size="17" />
      <span>RSVP</span>
    </a>
  </nav>
</template>

<script setup>
import { Calendar, Images, MapPin, Heart } from 'lucide-vue-next';
</script>

<style scoped>
.mobile-bottom-bar {
  display: none;
}

@media (max-width: 768px) {
  .mobile-bottom-bar {
    position: fixed;
    left: 12px;
    right: 12px;
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    z-index: 60;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
    padding: 7px;
    border-radius: 999px;
    background: rgba(255, 253, 249, 0.94);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(182, 131, 40, 0.35);
    box-shadow: 0 14px 36px rgba(23, 58, 44, 0.22);
  }

  .mbar-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    min-height: 46px;
    border-radius: 999px;
    text-decoration: none;
    color: var(--emerald-deep);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    transition: background-color 0.2s ease;
  }

  .mbar-item:active {
    background: var(--emerald-soft);
  }

  .mbar-rsvp {
    background: linear-gradient(135deg, var(--emerald-deep), var(--emerald));
    color: #fffaf2;
  }

  .mbar-rsvp:active {
    background: var(--emerald);
  }
}
</style>
