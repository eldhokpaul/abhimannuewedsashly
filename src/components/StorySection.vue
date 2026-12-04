<template>
  <section id="story" class="section-pad story-section">
    <div class="container">
      <div class="story-grid">
        <div class="story-media">
          <div class="story-frame">
            <img
              :src="weddingInfo.story.photo"
              alt="Abhimannue smiling playfully through iron gates at Ashly"
              class="story-img"
              loading="lazy"
            />
            <div class="story-badge">
              <Heart :size="15" fill="currentColor" />
              <span>Two Hearts, One Journey</span>
            </div>
          </div>
        </div>

        <div class="story-content">
          <span class="eyebrow">How Forever Began</span>
          <h2 class="section-title">{{ weddingInfo.story.heading }}</h2>

          <blockquote class="story-quote">
            “Our journey has taught us that home isn’t always a place; sometimes, it’s a person.
            And in each other, we found ours.”
          </blockquote>

          <div class="story-paragraphs">
            <p
              v-for="(para, idx) in weddingInfo.story.paragraphs"
              :key="idx"
              :class="{ 'drop-cap': idx === 0 }"
            >
              {{ para }}
            </p>
          </div>

          <div class="love-meter">
            <button type="button" class="btn btn-gold love-btn" @click="sendLove">
              <Heart :size="16" :fill="sent ? 'currentColor' : 'none'" />
              <span>{{ sent ? 'Blessing Sent!' : 'Send Blessings & Love' }}</span>
            </button>
            <span class="love-count">{{ loveCount }} warm wishes sent 💛</span>
          </div>
        </div>
      </div>

      <div class="keepsake-divider">
        <BotanicalDivider />
      </div>

      <!-- Interactive Keepsake Flip Cards (grounded in real wedding Q&A) -->
      <div class="keepsake-cards">
        <button
          v-for="(card, i) in keepsakeCards"
          :key="card.title"
          type="button"
          class="keepsake-card"
          :class="{ 'is-flipped': flipped[i] }"
          @click="flipped[i] = !flipped[i]"
        >
          <div class="keepsake-face keepsake-front">
            <span class="k-emoji">{{ card.emoji }}</span>
            <h3>{{ card.title }}</h3>
            <span class="k-hint">Tap to peek</span>
          </div>
          <div class="keepsake-face keepsake-back">
            <p>{{ card.detail }}</p>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import confetti from 'canvas-confetti';
import { Heart } from 'lucide-vue-next';
import { weddingInfo } from '../data/wedding';
import BotanicalDivider from './BotanicalDivider.vue';

const STORAGE_KEY = 'aa_wedding_love_count';
const loveCount = ref(26);
const sent = ref(false);
const flipped = reactive([false, false, false]);

const keepsakeCards = [
  {
    emoji: '🏡',
    title: 'Our Favourite Truth',
    detail: 'Home isn’t always a place — sometimes, it’s a person. And in each other, we found ours.'
  },
  {
    emoji: '📸',
    title: 'Ceremony Promise',
    detail: 'Please keep phones tucked away during the ceremony — then snap & share freely at the party!'
  },
  {
    emoji: '🥳',
    title: 'Golden Rule of the Day',
    detail: 'Please don’t disappear after the ceremony! The party starts at 1:30 PM at Vestry Hall!'
  }
];

onMounted(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) loveCount.value = Math.max(26, Number(saved) || 26);
  } catch {
    // Ignore storage issues
  }
});

function sendLove() {
  loveCount.value += 1;
  sent.value = true;
  try {
    localStorage.setItem(STORAGE_KEY, String(loveCount.value));
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#e7bdb4', '#d7b163', '#1e4d3b', '#f472b6']
    });
  } catch {
    // Ignore
  }
}
</script>

<style scoped>
.story-section {
  background: linear-gradient(180deg, var(--bg-champagne) 0%, var(--bg-ivory) 100%);
  border-bottom: 1px solid rgba(184, 134, 45, 0.14);
}

.story-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: clamp(2rem, 5vw, 4.2rem);
  align-items: center;
}

.story-frame {
  position: relative;
  border-radius: 26px;
  padding: 12px;
  background: var(--bg-card);
  border: 1.5px solid var(--border-soft);
  box-shadow: var(--shadow-soft);
}

.story-img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 18px;
}

.story-badge {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(23, 58, 44, 0.92);
  backdrop-filter: blur(8px);
  color: #fffaf2;
  border: 1px solid rgba(215, 177, 99, 0.55);
  border-radius: 999px;
  padding: 0.45rem 1.05rem;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  font-weight: 500;
  white-space: nowrap;
}

.story-quote {
  margin: 0.75rem 0 1.45rem;
  padding: 1rem 1.25rem;
  border-left: 3px solid var(--gold);
  background: rgba(255, 253, 249, 0.85);
  border-radius: 0 14px 14px 0;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1.32rem;
  line-height: 1.45;
  color: var(--emerald-deep);
}

.story-paragraphs p {
  margin: 0 0 1rem;
  color: var(--ink-muted);
  font-size: 0.99rem;
}

.drop-cap::first-letter {
  font-family: var(--font-serif);
  font-size: 3.1rem;
  font-weight: 600;
  float: left;
  line-height: 0.82;
  padding-right: 0.55rem;
  padding-top: 0.15rem;
  color: var(--gold);
}

.story-paragraphs p:last-child {
  font-weight: 600;
  color: var(--emerald-deep);
}

.love-meter {
  margin-top: 1.6rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.love-count {
  font-size: 0.9rem;
  color: var(--ink-muted);
  font-weight: 500;
}

.keepsake-divider {
  margin: 3.2rem 0 2.4rem;
}

.keepsake-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

.keepsake-card {
  position: relative;
  min-height: 148px;
  border-radius: 20px;
  border: 1px solid var(--border-soft);
  background: transparent;
  padding: 0;
  cursor: pointer;
  perspective: 900px;
  text-align: center;
}

.keepsake-face {
  position: absolute;
  inset: 0;
  border-radius: 20px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  backface-visibility: hidden;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: var(--shadow-card);
}

.keepsake-front {
  background: linear-gradient(155deg, #fffdf9 0%, #f7efe2 100%);
  color: var(--emerald-deep);
}

.k-emoji {
  font-size: 1.7rem;
  margin-bottom: 0.35rem;
}

.keepsake-front h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.32rem;
}

.k-hint {
  margin-top: 0.4rem;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
}

.keepsake-back {
  background: var(--emerald-deep);
  color: #fffaf2;
  transform: rotateY(180deg);
  border: 1px solid rgba(218, 181, 102, 0.45);
}

.keepsake-back p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
}

.keepsake-card.is-flipped .keepsake-front {
  transform: rotateY(180deg);
}

.keepsake-card.is-flipped .keepsake-back {
  transform: rotateY(360deg);
}

@media (max-width: 880px) {
  .story-grid {
    grid-template-columns: 1fr;
  }
  .story-media {
    max-width: 390px;
    margin: 0 auto;
    width: 100%;
  }
  .story-badge {
    max-width: 90%;
    font-size: 0.76rem;
    padding: 0.4rem 0.85rem;
  }
  .love-meter {
    justify-content: center;
  }
  .keepsake-divider {
    margin: 2.4rem 0 1.8rem;
  }
  .keepsake-cards {
    grid-template-columns: 1fr;
    gap: 0.85rem;
  }
  .keepsake-card {
    min-height: 122px;
  }
}
</style>
