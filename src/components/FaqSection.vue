<template>
  <section id="faq" class="section-pad faq-section">
    <div class="container faq-grid">
      <div class="faq-intro">
        <span class="eyebrow">Good to Know</span>
        <h2 class="section-title">Travel &amp; Q&amp;A</h2>
        <p class="faq-lead">
          Everything you need for a smooth, joyful day in Kent — from parking to ceremony etiquette.
        </p>

        <div class="travel-cards">
          <div class="mini-venue-card">
            <Car :size="18" class="gold-icon" />
            <div>
              <h4>Parking at Both Venues</h4>
              <p>Plenty of parking near the ceremony hall at Oakwood House and near Vestry Hall.</p>
            </div>
          </div>
          <div class="mini-venue-card">
            <Camera :size="18" class="gold-icon" />
            <div>
              <h4>Unplugged Ceremony</h4>
              <p>
                Please hold off on photos during the ceremony — then snap &amp; share freely all
                afternoon!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="faq-list">
        <div
          v-for="(item, index) in weddingInfo.faqs"
          :key="index"
          class="faq-item"
          :class="{ 'is-open': openIndex === index }"
        >
          <button
            type="button"
            class="faq-trigger"
            :aria-expanded="openIndex === index"
            @click="toggle(index)"
          >
            <span>{{ item.q }}</span>
            <ChevronDown :size="19" class="faq-chevron" />
          </button>
          <div v-show="openIndex === index" class="faq-answer">
            <p>{{ item.a }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { ChevronDown, Car, Camera } from 'lucide-vue-next';
import { weddingInfo } from '../data/wedding';

const openIndex = ref(0);

function toggle(index) {
  openIndex.value = openIndex.value === index ? -1 : index;
}
</script>

<style scoped>
.faq-section {
  background: var(--bg-ivory);
}

.faq-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: clamp(2rem, 5vw, 3.8rem);
  align-items: start;
}

.faq-lead {
  color: var(--ink-muted);
  margin: 0 0 1.6rem;
}

.travel-cards {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.mini-venue-card {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  border-radius: 18px;
  padding: 1rem 1.15rem;
  box-shadow: 0 6px 20px rgba(24, 61, 46, 0.05);
}

.gold-icon {
  color: var(--gold);
  flex-shrink: 0;
  margin-top: 2px;
}

.mini-venue-card h4 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.25rem;
  color: var(--emerald-deep);
}

.mini-venue-card p {
  margin: 0.25rem 0 0;
  font-size: 0.88rem;
  color: var(--ink-muted);
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.faq-item {
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  border-radius: 18px;
  overflow: hidden;
  transition: box-shadow 0.22s ease, border-color 0.22s ease;
}

.faq-item.is-open {
  border-color: var(--gold);
  box-shadow: var(--shadow-card);
}

.faq-trigger {
  width: 100%;
  background: transparent;
  border: none;
  padding: 1.15rem 1.35rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  text-align: left;
  font-family: var(--font-serif);
  font-size: 1.26rem;
  font-weight: 600;
  color: var(--emerald-deep);
  cursor: pointer;
}

.faq-chevron {
  flex-shrink: 0;
  color: var(--gold);
  transition: transform 0.25s ease;
}

.faq-item.is-open .faq-chevron {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 1.35rem 1.2rem;
  border-top: 1px dashed rgba(184, 134, 45, 0.2);
}

.faq-answer p {
  margin: 0.85rem 0 0;
  color: var(--ink-muted);
  font-size: 0.94rem;
}

@media (max-width: 880px) {
  .faq-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .faq-trigger {
    padding: 1rem 1.1rem;
    font-size: 1.15rem;
    min-height: 54px;
  }
  .faq-answer {
    padding: 0 1.1rem 1rem;
  }
}
</style>
