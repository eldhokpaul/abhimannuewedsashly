<template>
  <section id="schedule" class="section-pad schedule-section">
    <div class="container">
      <div class="schedule-header">
        <span class="eyebrow">Thursday, 10 December 2026</span>
        <h2 class="section-title">The Big Day Plan</h2>
        <p class="section-lead">
          🎉 {{ weddingInfo.schedule.intro }}
        </p>

        <div class="calendar-bar">
          <a
            :href="googleCalUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline"
          >
            <Calendar :size="16" />
            Add to Google Calendar
          </a>
          <button type="button" class="btn btn-outline" @click="downloadIcsFile">
            <Download :size="16" />
            Download Apple / Outlook (.ics)
          </button>
        </div>
      </div>

      <div class="schedule-layout">
        <!-- Timeline Cards -->
        <div class="timeline-col">
          <article class="event-card">
            <div class="event-top">
              <span class="event-badge">{{ ceremony.badge }}</span>
              <span class="event-emoji" aria-hidden="true">{{ ceremony.emoji }}</span>
            </div>

            <div class="event-time-row">
              <Clock :size="18" class="gold-icon" />
              <div>
                <h3 class="event-time">{{ ceremony.time }}</h3>
                <p class="event-window">{{ ceremony.window }}</p>
              </div>
            </div>

            <h4 class="event-title">{{ ceremony.title }}</h4>

            <div class="venue-box">
              <MapPin :size="18" class="gold-icon shrink-0" />
              <div class="venue-details">
                <p class="venue-name">{{ ceremony.venue }}</p>
                <p class="venue-address">{{ ceremony.address }}</p>
                <button
                  type="button"
                  class="copy-postcode-btn"
                  @click="copyPostcode('ME16 8AE', 'ceremony')"
                >
                  <Check v-if="copiedKey === 'ceremony'" :size="13" />
                  <Copy v-else :size="13" />
                  <span>{{ copiedKey === 'ceremony' ? 'Copied ME16 8AE!' : 'Copy Postcode: ME16 8AE' }}</span>
                </button>
              </div>
            </div>

            <p class="event-note">🚗 {{ ceremony.note }} 😂</p>

            <a
              :href="ceremony.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary card-btn"
            >
              <Navigation :size="15" />
              Directions to Oakwood House
            </a>
          </article>

          <!-- Scenic Kent Route Connector -->
          <div class="drive-connector">
            <div class="drive-line"></div>
            <a
              :href="weddingInfo.schedule.routeDirectionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="drive-pill"
            >
              <span class="car-bounce"><Car :size="16" /></span>
              <span>~30 mins scenic drive • Maidstone → Cranbrook</span>
              <ExternalLink :size="13" />
            </a>
            <div class="drive-line"></div>
          </div>

          <article class="event-card event-card-party">
            <div class="event-top">
              <span class="event-badge">{{ reception.badge }}</span>
              <span class="event-emoji" aria-hidden="true">{{ reception.emoji }}</span>
            </div>

            <div class="event-time-row">
              <Clock :size="18" class="gold-icon" />
              <div>
                <h3 class="event-time">{{ reception.time }}</h3>
                <p class="event-window">{{ reception.window }}</p>
              </div>
            </div>

            <h4 class="event-title">{{ reception.title }}</h4>

            <div class="venue-box">
              <MapPin :size="18" class="gold-icon shrink-0" />
              <div class="venue-details">
                <p class="venue-name">{{ reception.venue }}</p>
                <p class="venue-address">{{ reception.address }}</p>
                <button
                  type="button"
                  class="copy-postcode-btn"
                  @click="copyPostcode('TN17 3HA', 'reception')"
                >
                  <Check v-if="copiedKey === 'reception'" :size="13" />
                  <Copy v-else :size="13" />
                  <span>{{ copiedKey === 'reception' ? 'Copied TN17 3HA!' : 'Copy Postcode: TN17 3HA' }}</span>
                </button>
              </div>
            </div>

            <p class="event-note">🥳 {{ reception.note }}</p>

            <a
              :href="reception.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-gold card-btn"
            >
              <Navigation :size="15" />
              Directions to Vestry Hall
            </a>
          </article>
        </div>

        <!-- Side Scenic Feature Card -->
        <aside class="schedule-aside">
          <div class="aside-card">
            <img
              :src="weddingInfo.schedule.photo"
              alt="Abhimannue and Ashly smiling on the UK chalk cliffs"
              class="aside-photo"
              loading="lazy"
            />
            <div class="aside-body">
              <span class="aside-tag">Save the Times!</span>
              <h3>From “I Do” to Dancing Shoes</h3>
              <p>
                Start the morning with us at historic <strong>Oakwood House</strong> in Maidstone,
                then follow the countryside route south to <strong>Vestry Hall</strong> in
                Cranbrook for afternoon &amp; evening celebrations.
              </p>
              <div class="aside-checklist">
                <div class="check-item">✓ Arrive by 11:30 AM for 11:45 AM ceremony</div>
                <div class="check-item">✓ Free parking at both venues</div>
                <div class="check-item">✓ Reception starts 1:30 PM in Cranbrook</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import {
  Calendar,
  Download,
  Clock,
  MapPin,
  Navigation,
  Car,
  ExternalLink,
  Copy,
  Check
} from 'lucide-vue-next';
import { weddingInfo } from '../data/wedding';
import { getGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

const ceremony = weddingInfo.schedule.events[0];
const reception = weddingInfo.schedule.events[1];
const googleCalUrl = getGoogleCalendarUrl();
const copiedKey = ref('');

async function copyPostcode(code, key) {
  try {
    await navigator.clipboard.writeText(code);
    copiedKey.value = key;
    setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = '';
    }, 2200);
  } catch {
    // Ignore clipboard issues
  }
}
</script>

<style scoped>
.schedule-header {
  text-align: center;
  margin-bottom: 3rem;
}

.calendar-bar {
  margin-top: 1.4rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
}

.schedule-layout {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2.2rem;
  align-items: start;
}

.timeline-col {
  display: flex;
  flex-direction: column;
}

.event-card {
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  border-radius: 24px;
  padding: clamp(1.4rem, 3vw, 2rem);
  box-shadow: var(--shadow-card);
}

.event-card-party {
  background: linear-gradient(155deg, #fffdf9 0%, #f9f1e2 100%);
}

.event-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.event-badge {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  background: var(--emerald-soft);
  color: var(--emerald-deep);
}

.event-emoji {
  font-size: 1.55rem;
}

.event-time-row {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  margin-bottom: 0.65rem;
}

.gold-icon {
  color: var(--gold);
  margin-top: 0.2rem;
}

.shrink-0 {
  flex-shrink: 0;
}

.event-time {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.65rem;
  font-weight: 700;
  line-height: 1.1;
  color: var(--emerald-deep);
}

.event-window {
  margin: 0.15rem 0 0;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--gold);
}

.event-title {
  font-family: var(--font-serif);
  font-size: 1.4rem;
  margin: 0.4rem 0 0.9rem;
  color: var(--ink);
}

.venue-box {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.9rem 1rem;
  background: var(--bg-ivory);
  border: 1px solid rgba(184, 134, 45, 0.18);
  border-radius: 14px;
  margin-bottom: 1rem;
}

.venue-details {
  flex: 1;
}

.venue-name {
  margin: 0;
  font-weight: 700;
  color: var(--emerald-deep);
}

.venue-address {
  margin: 0.1rem 0 0.5rem;
  font-size: 0.9rem;
  color: var(--ink-muted);
}

.copy-postcode-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 36px;
  padding: 0.38rem 0.82rem;
  border-radius: 999px;
  border: 1px solid rgba(182, 131, 40, 0.35);
  background: #fff;
  color: var(--emerald-deep);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.copy-postcode-btn:hover {
  background: var(--gold-pale);
}

.event-note {
  margin: 0 0 1.25rem;
  font-size: 0.93rem;
  color: var(--ink-muted);
}

.card-btn {
  width: 100%;
}

.drive-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.5rem 0;
}

.drive-line {
  width: 2px;
  height: 22px;
  background: repeating-linear-gradient(
    to bottom,
    var(--gold) 0,
    var(--gold) 5px,
    transparent 5px,
    transparent 10px
  );
}

.drive-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 1.15rem;
  border-radius: 999px;
  background: var(--emerald-deep);
  color: #fffaf2;
  font-size: 0.82rem;
  font-weight: 500;
  text-decoration: none;
  border: 1px solid rgba(215, 177, 99, 0.45);
  transition: transform 0.2s ease;
  text-align: center;
}

.drive-pill:hover {
  transform: scale(1.03);
}

.car-bounce {
  display: inline-flex;
  animation: carCruise 2.4s ease-in-out infinite;
}

@keyframes carCruise {
  0%,
  100% {
    transform: translateX(-2px);
  }
  50% {
    transform: translateX(3px);
  }
}

.aside-card {
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  position: sticky;
  top: 92px;
}

.aside-photo {
  width: 100%;
  aspect-ratio: 4 / 4.2;
  object-fit: cover;
  object-position: center 15%;
}

.aside-body {
  padding: 1.4rem;
}

.aside-tag {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold);
}

.aside-body h3 {
  font-family: var(--font-serif);
  font-size: 1.55rem;
  margin: 0.35rem 0 0.6rem;
  color: var(--emerald-deep);
}

.aside-body p {
  margin: 0 0 1rem;
  font-size: 0.92rem;
  color: var(--ink-muted);
}

.aside-checklist {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding-top: 0.85rem;
  border-top: 1px dashed var(--border-soft);
}

.check-item {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--emerald);
}

@media (max-width: 920px) {
  .schedule-layout {
    grid-template-columns: 1fr;
  }
  .aside-card {
    position: static;
  }
}

@media (max-width: 560px) {
  .calendar-bar {
    flex-direction: column;
    align-items: stretch;
  }
  .calendar-bar .btn {
    width: 100%;
    min-height: 46px;
  }
  .drive-pill {
    max-width: 94%;
    padding: 0.55rem 0.95rem;
    font-size: 0.78rem;
    line-height: 1.35;
  }
}
</style>
