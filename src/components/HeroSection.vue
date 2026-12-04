<template>
  <section id="welcome" class="hero">
    <div class="hero-glow hero-glow-left" aria-hidden="true"></div>
    <div class="hero-glow hero-glow-right" aria-hidden="true"></div>

    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">Together With Our Families</span>

        <h1 class="hero-names">
          <span>{{ weddingInfo.groom }}</span>
          <span class="amp gold-foil-text">&amp;</span>
          <span>{{ weddingInfo.bride }}</span>
        </h1>

        <p class="hero-greeting">
          “{{ weddingInfo.greeting }}”
        </p>

        <div class="hero-meta-pills">
          <div class="meta-pill">
            <Calendar :size="17" class="pill-icon" />
            <span>{{ weddingInfo.dateDisplay }}</span>
          </div>
          <div class="meta-pill">
            <MapPin :size="17" class="pill-icon" />
            <span>{{ weddingInfo.locationSummary }}</span>
          </div>
        </div>

        <!-- Live Countdown -->
        <div class="countdown-card" aria-live="polite">
          <p class="countdown-heading">
            <Sparkles :size="15" />
            <span v-if="!countdown.isPast && !countdown.isToday">Counting down to “I Do”</span>
            <span v-else-if="countdown.isToday">Today is the Big Day! 💍</span>
            <span v-else>Happily Celebrating Forever 💛</span>
          </p>

          <div v-if="!countdown.isPast && !countdown.isToday" class="countdown-grid">
            <div class="count-box">
              <span class="count-val">{{ countdown.days }}</span>
              <span class="count-lbl">Days</span>
            </div>
            <div class="count-box">
              <span class="count-val">{{ countdown.hours }}</span>
              <span class="count-lbl">Hours</span>
            </div>
            <div class="count-box">
              <span class="count-val">{{ countdown.minutes }}</span>
              <span class="count-lbl">Mins</span>
            </div>
            <div class="count-box">
              <span class="count-val">{{ countdown.seconds }}</span>
              <span class="count-lbl">Secs</span>
            </div>
          </div>

          <p v-else class="countdown-celebrate">
            10 December 2026 • Oakwood House &amp; Vestry Hall, Kent
          </p>
        </div>

        <div class="hero-actions">
          <a href="#rsvp" class="btn btn-primary">
            <Heart :size="16" />
            RSVP Now
          </a>
          <a href="#schedule" class="btn btn-outline">
            <Clock :size="16" />
            View Schedule
          </a>
          <button type="button" class="btn btn-outline" @click="downloadIcsFile">
            <CalendarPlus :size="16" />
            Save Date
          </button>
        </div>
      </div>

      <div class="hero-visual">
        <!-- Decorative botanical halo -->
        <svg class="hero-wreath" viewBox="0 0 460 560" fill="none" aria-hidden="true">
          <path
            d="M40 310C40 160 120 45 230 30C340 45 420 160 420 310"
            stroke="rgba(182, 131, 40, 0.35)"
            stroke-width="1.2"
            stroke-dasharray="5 6"
          />
          <circle cx="230" cy="30" r="4" fill="#dab566" />
          <circle cx="42" cy="275" r="3" fill="#dab566" />
          <circle cx="418" cy="275" r="3" fill="#dab566" />
        </svg>

        <div class="arch-frame">
          <Transition name="photo-fade" mode="out-in">
            <img
              :key="activePortrait"
              :src="activePortraitSrc"
              alt="Abhimannue and Ashly"
              class="arch-photo"
            />
          </Transition>
          <div class="arch-caption">
            <span>10 • 12 • 2026</span>
          </div>
        </div>

        <button
          type="button"
          class="floating-polaroid"
          title="Swap portrait & view in gallery"
          @click="togglePortrait"
        >
          <img
            :src="secondaryPortraitSrc"
            alt="Switch featured portrait"
          />
          <span>{{ activePortrait === 'primary' ? 'Evening Glow ✨' : 'Emerald Grace 🌿' }}</span>
        </button>
      </div>
    </div>

    <!-- Elegant Marquee Ribbon -->
    <div class="marquee-wrap" aria-hidden="true">
      <div class="marquee-track">
        <span v-for="n in 4" :key="n" class="marquee-item">
          THURSDAY, 10 DECEMBER 2026 ✦ OAKWOOD HOUSE, MAIDSTONE ✦ VESTRY HALL, CRANBROOK ✦
          ABHIMANNUE &amp; ASHLY ✦ TWO HEARTS, ONE JOURNEY ✦
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { Calendar, MapPin, Sparkles, Heart, Clock, CalendarPlus } from 'lucide-vue-next';
import { weddingInfo } from '../data/wedding';
import { downloadIcsFile } from '../utils/calendar';

defineEmits(['open-gallery']);

const activePortrait = ref('primary');
const activePortraitSrc = computed(() =>
  activePortrait.value === 'primary'
    ? weddingInfo.heroPhotos.primary
    : weddingInfo.heroPhotos.secondary
);
const secondaryPortraitSrc = computed(() =>
  activePortrait.value === 'primary'
    ? weddingInfo.heroPhotos.secondary
    : weddingInfo.heroPhotos.primary
);

function togglePortrait() {
  activePortrait.value = activePortrait.value === 'primary' ? 'secondary' : 'primary';
}

const targetTime = new Date(weddingInfo.ceremonyIso).getTime();

const countdown = ref({
  days: '00',
  hours: '00',
  minutes: '00',
  seconds: '00',
  isToday: false,
  isPast: false
});

function updateCountdown() {
  const now = new Date();
  const diff = targetTime - now.getTime();
  const isSameDay =
    now.getUTCFullYear() === 2026 &&
    now.getUTCMonth() === 11 &&
    now.getUTCDate() === 10;

  if (diff <= 0) {
    countdown.value = {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      isToday: isSameDay,
      isPast: !isSameDay
    };
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  countdown.value = {
    days: String(d).padStart(2, '0'),
    hours: String(h).padStart(2, '0'),
    minutes: String(m).padStart(2, '0'),
    seconds: String(s).padStart(2, '0'),
    isToday: false,
    isPast: false
  };
}

let timer = null;
onMounted(() => {
  updateCountdown();
  timer = setInterval(updateCountdown, 1000);
});
onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<style scoped>
.hero {
  position: relative;
  padding: clamp(2.6rem, 5.5vw, 4.4rem) 0 0;
  overflow: hidden;
}

.hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
}

.hero-glow-left {
  width: 400px;
  height: 400px;
  top: -80px;
  left: -120px;
  background: rgba(231, 189, 180, 0.4);
}

.hero-glow-right {
  width: 440px;
  height: 440px;
  bottom: 0;
  right: -120px;
  background: rgba(218, 181, 102, 0.25);
}

.hero-grid {
  position: relative;
  z-index: 3;
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: clamp(2.2rem, 5vw, 4rem);
  align-items: center;
  padding-bottom: clamp(3rem, 6vw, 4.5rem);
}

.hero-names {
  font-family: var(--font-serif);
  font-size: clamp(3rem, 6.2vw, 4.85rem);
  font-weight: 600;
  line-height: 1.03;
  color: var(--emerald-deep);
  margin: 0.2rem 0 1rem;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 0.75rem;
}

.hero-names .amp {
  font-family: var(--font-script);
  font-weight: 400;
  font-size: clamp(3.1rem, 6.2vw, 4.8rem);
  padding: 0 0.15rem;
}

.hero-greeting {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(1.25rem, 2.2vw, 1.55rem);
  color: var(--ink-muted);
  margin: 0 0 1.35rem;
}

.hero-meta-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.6rem;
}

.meta-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  padding: 0.55rem 1rem;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--emerald-deep);
  box-shadow: 0 4px 14px rgba(24, 61, 46, 0.05);
}

.pill-icon {
  color: var(--gold);
}

.countdown-card {
  background: linear-gradient(145deg, #fffdf9, #f6eedf);
  border: 1px solid var(--border-soft);
  border-radius: 22px;
  padding: 1.15rem 1.35rem;
  box-shadow: var(--shadow-soft);
  margin-bottom: 1.85rem;
  max-width: 470px;
}

.countdown-heading {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--gold);
  margin: 0 0 0.85rem;
}

.countdown-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.count-box {
  background: var(--bg-card);
  border: 1px solid rgba(184, 134, 45, 0.22);
  border-radius: 14px;
  padding: 0.7rem 0.4rem;
  text-align: center;
}

.count-val {
  display: block;
  font-family: var(--font-serif);
  font-size: clamp(1.65rem, 3vw, 2.15rem);
  font-weight: 700;
  line-height: 1;
  color: var(--emerald-deep);
}

.count-lbl {
  display: block;
  margin-top: 0.25rem;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

.countdown-celebrate {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.25rem;
  color: var(--emerald-deep);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

/* Right side arched portrait + polaroid */
.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
  padding: 1.1rem 0 2.1rem;
}

.hero-wreath {
  position: absolute;
  top: -12px;
  width: min(450px, 94vw);
  height: auto;
  pointer-events: none;
  z-index: 0;
}

.arch-frame {
  position: relative;
  z-index: 1;
  width: min(410px, 86vw);
  aspect-ratio: 3 / 4;
  border-radius: 210px 210px 26px 26px;
  padding: 11px;
  background: linear-gradient(165deg, #fffdf9 0%, #ead8bc 100%);
  border: 1.5px solid rgba(182, 131, 40, 0.5);
  box-shadow: var(--shadow-soft);
}

.arch-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  border-radius: 200px 200px 18px 18px;
}

.arch-caption {
  position: absolute;
  bottom: -14px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  background: var(--emerald-deep);
  color: #fff6e5;
  padding: 0.42rem 1.2rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  border: 1.5px solid var(--gold-light);
  white-space: nowrap;
}

.floating-polaroid {
  position: absolute;
  bottom: 0.85rem;
  left: -0.5rem;
  z-index: 2;
  width: 146px;
  border: 1px solid rgba(182, 131, 40, 0.25);
  background: #fff;
  padding: 8px 8px 10px;
  border-radius: 12px;
  box-shadow: 0 18px 36px rgba(24, 61, 46, 0.2);
  transform: rotate(-6deg);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  text-align: center;
}

.floating-polaroid:hover {
  transform: rotate(-2deg) scale(1.05);
  box-shadow: 0 22px 42px rgba(24, 61, 46, 0.26);
}

.floating-polaroid img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: center 15%;
  border-radius: 7px;
}

.floating-polaroid span {
  display: block;
  margin-top: 6px;
  font-family: var(--font-script);
  font-size: 1.18rem;
  color: var(--emerald-deep);
  line-height: 1;
  white-space: nowrap;
}

.photo-fade-enter-active,
.photo-fade-leave-active {
  transition: opacity 0.3s ease;
}

.photo-fade-enter-from,
.photo-fade-leave-to {
  opacity: 0;
}

/* Marquee Ribbon */
.marquee-wrap {
  position: relative;
  z-index: 3;
  background: var(--emerald-deep);
  border-top: 1px solid rgba(218, 181, 102, 0.4);
  border-bottom: 1px solid rgba(218, 181, 102, 0.4);
  padding: 0.72rem 0;
  overflow: hidden;
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marqueeScroll 32s linear infinite;
}

.marquee-item {
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  color: #f6ebd4;
  white-space: nowrap;
  padding-right: 1.5rem;
}

@keyframes marqueeScroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@media (max-width: 920px) {
  .hero-grid {
    grid-template-columns: 1fr;
    text-align: center;
    padding-bottom: 2.4rem;
  }
  .hero-names {
    justify-content: center;
  }
  .hero-meta-pills {
    justify-content: center;
  }
  .hero-actions {
    justify-content: center;
  }
  .countdown-card {
    margin-left: auto;
    margin-right: auto;
  }
  .floating-polaroid {
    left: 2%;
    bottom: 3.1rem;
    width: 96px;
    padding: 5px 5px 7px;
  }
  .floating-polaroid span {
    font-size: 0.88rem;
  }
}

@media (max-width: 560px) {
  .hero {
    padding-top: 1.8rem;
  }
  .hero-names {
    font-size: clamp(2.45rem, 11vw, 3.2rem);
    gap: 0.25rem 0.55rem;
  }
  .hero-names .amp {
    font-size: clamp(2.6rem, 11vw, 3.3rem);
  }
  .hero-greeting {
    font-size: 1.12rem;
    margin-bottom: 1rem;
  }
  .meta-pill {
    font-size: 0.82rem;
    padding: 0.45rem 0.85rem;
  }
  .countdown-card {
    padding: 0.95rem 0.85rem;
    margin-bottom: 1.35rem;
  }
  .countdown-grid {
    gap: 0.45rem;
  }
  .count-box {
    padding: 0.58rem 0.25rem;
    border-radius: 12px;
  }
  .hero-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.65rem;
  }
  .hero-actions .btn {
    padding: 0.82rem 0.9rem;
    font-size: 0.88rem;
    min-height: 46px;
  }
  .hero-actions .btn-primary {
    grid-column: 1 / -1;
  }
  .arch-frame {
    width: min(330px, 84vw);
  }
}
</style>
