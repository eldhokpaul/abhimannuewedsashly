<template>
  <section id="gifts" class="section-pad gifts-rsvp-section">
    <div class="container">
      <!-- Gift Note -->
      <div class="gift-banner">
        <div class="gift-photo-wrap">
          <img
            :src="giftPhoto"
            alt="Abhimannue lifting Ashly joyfully by the sea"
            loading="lazy"
          />
        </div>
        <div class="gift-copy">
          <span class="eyebrow">Gift List</span>
          <h2 class="section-title gift-title">“{{ weddingInfo.giftMessage }}”</h2>
          <p>
            Celebrating with you as we begin our married life together is the greatest gift we could
            ever ask for. Bring your hugs, laughter, and happiest energy!
          </p>
          <div class="gift-pill">
            <Gift :size="16" />
            <span>No gifts needed — just you!</span>
          </div>
        </div>
      </div>

      <!-- RSVP & Wishes -->
      <div id="rsvp" class="rsvp-grid">
        <div class="rsvp-card">
          <span class="eyebrow">Be Our Guest</span>
          <h2 class="section-title">RSVP</h2>
          <p class="rsvp-sub">
            Let us know you’re coming so we can save your seat at Oakwood House and save a slice of
            cake at Vestry Hall!
          </p>

          <form
            v-if="!submitted"
            name="rsvp"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            class="rsvp-form"
            @submit.prevent="submitRsvp"
          >
            <input type="hidden" name="form-name" value="rsvp" />
            <p class="hidden-field" aria-hidden="true">
              <label>
                Don’t fill this out: <input v-model="form.botField" name="bot-field" />
              </label>
            </p>

            <div class="form-row">
              <div class="field">
                <label for="rsvp-name">Your Full Name *</label>
                <input
                  id="rsvp-name"
                  v-model.trim="form.name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Sarah Thomas"
                />
              </div>
              <div class="field">
                <label for="rsvp-email">Email Address *</label>
                <input
                  id="rsvp-email"
                  v-model.trim="form.email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div class="field">
              <span class="field-label">Will you be celebrating with us? *</span>
              <div class="choice-pills">
                <label class="choice-pill" :class="{ active: form.attendance === 'Joyfully Accepts' }">
                  <input
                    v-model="form.attendance"
                    type="radio"
                    name="attendance"
                    value="Joyfully Accepts"
                  />
                  <span>🎉 Joyfully Accepts</span>
                </label>
                <label class="choice-pill" :class="{ active: form.attendance === 'Regretfully Declines' }">
                  <input
                    v-model="form.attendance"
                    type="radio"
                    name="attendance"
                    value="Regretfully Declines"
                  />
                  <span>💌 Sending Love from Afar</span>
                </label>
              </div>
            </div>

            <div v-if="form.attendance === 'Joyfully Accepts'" class="form-row">
              <div class="field">
                <label for="rsvp-events">Which parts can you attend?</label>
                <select id="rsvp-events" v-model="form.events" name="events">
                  <option value="Both Ceremony & Reception">
                    Both Ceremony (11:45 AM) &amp; Party (1:30 PM)
                  </option>
                  <option value="Ceremony Only (Oakwood House)">
                    Ceremony Only — Oakwood House
                  </option>
                  <option value="Reception Only (Vestry Hall)">
                    Reception Only — Vestry Hall
                  </option>
                </select>
              </div>

              <div class="field">
                <label for="rsvp-guests">Number of Guests</label>
                <select id="rsvp-guests" v-model.number="form.guests" name="guests">
                  <option :value="1">1 Guest</option>
                  <option :value="2">2 Guests</option>
                  <option :value="3">3 Guests</option>
                  <option :value="4">4 Guests</option>
                  <option :value="5">5+ Guests</option>
                </select>
              </div>
            </div>

            <div v-if="form.attendance === 'Joyfully Accepts'" class="form-row">
              <div class="field">
                <label for="rsvp-dietary">Dietary Requirements (optional)</label>
                <input
                  id="rsvp-dietary"
                  v-model.trim="form.dietary"
                  name="dietary"
                  type="text"
                  placeholder="Vegetarian, vegan, allergies..."
                />
              </div>
              <div class="field">
                <label for="rsvp-song">Dance-Floor Song Request 🎶</label>
                <input
                  id="rsvp-song"
                  v-model.trim="form.song"
                  name="song"
                  type="text"
                  placeholder="Song that gets you dancing!"
                />
              </div>
            </div>

            <div class="field">
              <label for="rsvp-message">A Sweet Wish for Abhimannue &amp; Ashly</label>
              <textarea
                id="rsvp-message"
                v-model.trim="form.message"
                name="message"
                rows="3"
                placeholder="Write a note, blessing, or favourite memory..."
              ></textarea>
            </div>

            <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

            <button type="submit" class="btn btn-primary submit-btn" :disabled="submitting">
              <Sparkles :size="16" />
              <span>{{ submitting ? 'Sending RSVP...' : 'Confirm RSVP' }}</span>
            </button>
          </form>

          <!-- Confirmation State -->
          <div v-else class="rsvp-success">
            <div class="success-icon">🥂</div>
            <h3>Thank you, {{ form.name }}!</h3>
            <p v-if="form.attendance === 'Joyfully Accepts'">
              We can’t wait to celebrate with you on <strong>Thursday, 10 December 2026</strong>!
            </p>
            <p v-else>
              We’ll miss you on the day, thank you so much for sending your love and warm wishes!
            </p>
            <div class="ticket-summary">
              <span>Status: <strong>{{ form.attendance }}</strong></span>
              <span v-if="form.attendance === 'Joyfully Accepts'">
                Attending: <strong>{{ form.events }}</strong> ({{ form.guests }}
                {{ form.guests === 1 ? 'guest' : 'guests' }})
              </span>
            </div>
            <button type="button" class="btn btn-outline" @click="resetForm">
              Submit Another RSVP
            </button>
          </div>
        </div>

        <!-- Wishes & Quick Note Jar -->
        <aside class="wishes-panel">
          <div class="wishes-card">
            <div class="wishes-header">
              <MessageCircleHeart :size="22" class="gold-icon" />
              <div>
                <h3>Celebration Wall</h3>
                <p>Drop a blessing or party song request!</p>
              </div>
            </div>

            <!-- Quick Wish Form (for guests who already RSVPed on Joy!) -->
            <form
              name="wish"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              class="quick-wish-form"
              @submit.prevent="submitQuickWish"
            >
              <input type="hidden" name="form-name" value="wish" />
              <input
                v-model.trim="quickWish.author"
                type="text"
                name="author"
                required
                placeholder="Your name"
              />
              <textarea
                v-model.trim="quickWish.text"
                name="text"
                rows="2"
                required
                placeholder="Leave a cute note for Ashly & Abhimannue..."
              ></textarea>
              <div class="quick-wish-row">
                <input
                  v-model.trim="quickWish.song"
                  type="text"
                  name="song"
                  placeholder="Optional song 🎶"
                />
                <button type="submit" class="btn btn-gold quick-wish-btn">
                  <Send :size="14" />
                  Post
                </button>
              </div>
              <p v-if="wishSentBanner" class="wish-posted-msg">Added to the celebration wall! 💛</p>
            </form>

            <div class="wishes-list">
              <article v-for="wish in wishes" :key="wish.id" class="wish-item">
                <p class="wish-text">“{{ wish.text }}”</p>
                <div class="wish-meta">
                  <strong>— {{ wish.author }}</strong>
                  <span v-if="wish.song" class="wish-song">🎵 {{ wish.song }}</span>
                </div>
              </article>
            </div>

            <div class="joy-fallback-box">
              <p>Also listed on Joy for wedding updates:</p>
              <a
                :href="weddingInfo.joyUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline joy-link"
              >
                Visit Original Joy Page
                <ExternalLink :size="14" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, MessageCircleHeart, ExternalLink, Send } from 'lucide-vue-next';
import { weddingInfo } from '../data/wedding';
import giftPhoto from '../assets/photos/gift.jpg';

const WISHES_KEY = 'aa_wedding_wishes_v1';

const defaultWishes = [
  {
    id: 'w1',
    author: 'Ashly’s Bestie 💛',
    text: 'Wishing my favourite girl and Abhimannue a lifetime of laughter, endless adventures, and the happiest wedding day ever!',
    song: 'Perfect — Ed Sheeran'
  },
  {
    id: 'w2',
    author: 'Team Kent',
    text: 'Counting down the days to 10 December! Ready for Oakwood House and straight to Vestry Hall!',
    song: 'Dancing Queen — ABBA'
  }
];

const wishes = ref([...defaultWishes]);
const submitting = ref(false);
const submitted = ref(false);
const errorMsg = ref('');
const wishSentBanner = ref(false);

const form = reactive({
  botField: '',
  name: '',
  email: '',
  attendance: 'Joyfully Accepts',
  events: 'Both Ceremony & Reception',
  guests: 1,
  dietary: '',
  song: '',
  message: ''
});

const quickWish = reactive({
  author: '',
  text: '',
  song: ''
});

onMounted(() => {
  try {
    const raw = localStorage.getItem(WISHES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        wishes.value = parsed;
      }
    }
  } catch {
    // Ignore storage issues
  }
});

function encode(data) {
  return Object.keys(data)
    .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
    .join('&');
}

function addWishToWall(entry) {
  wishes.value = [entry, ...wishes.value].slice(0, 8);
  try {
    localStorage.setItem(WISHES_KEY, JSON.stringify(wishes.value));
  } catch {
    // Ignore
  }
}

async function submitQuickWish() {
  if (!quickWish.author || !quickWish.text) return;

  try {
    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({
        'form-name': 'wish',
        author: quickWish.author,
        text: quickWish.text,
        song: quickWish.song
      })
    });
  } catch {
    // Graceful local preview fallback
  }

  addWishToWall({
    id: `w-${Date.now()}`,
    author: quickWish.author,
    text: quickWish.text,
    song: quickWish.song
  });

  quickWish.author = '';
  quickWish.text = '';
  quickWish.song = '';
  wishSentBanner.value = true;
  setTimeout(() => {
    wishSentBanner.value = false;
  }, 3000);

  try {
    confetti({
      particleCount: 40,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#dab566', '#e7bdb4', '#1e4d3b']
    });
  } catch {
    // Ignore
  }
}

async function submitRsvp() {
  if (!form.name || !form.email) {
    errorMsg.value = 'Please enter your name and email address.';
    return;
  }

  errorMsg.value = '';
  submitting.value = true;

  const payload = {
    'form-name': 'rsvp',
    'bot-field': form.botField,
    name: form.name,
    email: form.email,
    attendance: form.attendance,
    events: form.attendance === 'Joyfully Accepts' ? form.events : 'Not Attending',
    guests: form.attendance === 'Joyfully Accepts' ? String(form.guests) : '0',
    dietary: form.dietary,
    song: form.song,
    message: form.message
  };

  try {
    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode(payload)
    });
  } catch {
    // Graceful local preview fallback
  } finally {
    submitting.value = false;
  }

  if (form.message || form.song) {
    addWishToWall({
      id: `w-${Date.now()}`,
      author: form.name,
      text:
        form.message ||
        'So excited to celebrate with you both on 10 December 2026!',
      song: form.song
    });
  }

  submitted.value = true;

  try {
    confetti({
      particleCount: 80,
      spread: 85,
      origin: { y: 0.65 },
      colors: ['#1e4d3b', '#d7b163', '#e7bdb4', '#fffaf2']
    });
  } catch {
    // Ignore
  }
}

function resetForm() {
  submitted.value = false;
  form.name = '';
  form.email = '';
  form.dietary = '';
  form.song = '';
  form.message = '';
}
</script>

<style scoped>
.gifts-rsvp-section {
  background: linear-gradient(180deg, var(--bg-champagne) 0%, var(--bg-ivory) 100%);
  border-top: 1px solid rgba(184, 134, 45, 0.14);
}

.gift-banner {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 2rem;
  align-items: center;
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  border-radius: 28px;
  padding: clamp(1.25rem, 3vw, 2rem);
  box-shadow: var(--shadow-soft);
  margin-bottom: 4rem;
}

.gift-photo-wrap {
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 4 / 4.2;
}

.gift-photo-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}

.gift-title {
  font-size: clamp(1.9rem, 3.5vw, 2.7rem);
}

.gift-copy p {
  color: var(--ink-muted);
  margin: 0 0 1.25rem;
}

.gift-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.05rem;
  border-radius: 999px;
  background: var(--emerald-soft);
  color: var(--emerald-deep);
  font-size: 0.86rem;
  font-weight: 600;
}

.rsvp-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2rem;
  align-items: start;
}

.rsvp-card {
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  border-radius: 28px;
  padding: clamp(1.5rem, 3.5vw, 2.5rem);
  box-shadow: var(--shadow-soft);
}

.rsvp-sub {
  margin: 0 0 1.65rem;
  color: var(--ink-muted);
}

.hidden-field {
  display: none;
}

.rsvp-form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field label,
.field-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--emerald-deep);
}

.field input,
.field select,
.field textarea,
.quick-wish-form input,
.quick-wish-form textarea {
  width: 100%;
  padding: 0.78rem 0.95rem;
  border-radius: 12px;
  border: 1.5px solid rgba(184, 134, 45, 0.25);
  background: #fff;
  color: var(--ink);
  font-size: 0.94rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.field input:focus,
.field select:focus,
.field textarea:focus,
.quick-wish-form input:focus,
.quick-wish-form textarea:focus {
  outline: none;
  border-color: var(--emerald);
  box-shadow: 0 0 0 3px rgba(30, 77, 59, 0.12);
}

.choice-pills {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.choice-pill {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.78rem 0.9rem;
  border-radius: 12px;
  border: 1.5px solid rgba(184, 134, 45, 0.28);
  background: #fff;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ink);
  transition: all 0.2s ease;
}

.choice-pill input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.choice-pill.active {
  background: var(--emerald-deep);
  border-color: var(--emerald-deep);
  color: #fffaf2;
}

.error-msg {
  margin: 0;
  color: #b42318;
  font-size: 0.88rem;
  font-weight: 600;
}

.submit-btn {
  margin-top: 0.4rem;
  width: 100%;
  padding: 0.95rem 1.5rem;
}

.rsvp-success {
  text-align: center;
  padding: 1.5rem 0.5rem;
}

.success-icon {
  font-size: 3rem;
  margin-bottom: 0.5rem;
}

.rsvp-success h3 {
  font-family: var(--font-serif);
  font-size: 2rem;
  margin: 0 0 0.5rem;
  color: var(--emerald-deep);
}

.ticket-summary {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  background: var(--bg-ivory);
  border: 1px dashed var(--gold);
  border-radius: 14px;
  padding: 1rem;
  margin: 1.25rem 0 1.5rem;
  font-size: 0.92rem;
}

/* Wishes aside */
.wishes-card {
  background: var(--bg-card);
  border: 1px solid var(--border-soft);
  border-radius: 26px;
  padding: 1.5rem;
  box-shadow: var(--shadow-card);
}

.wishes-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.gold-icon {
  color: var(--gold);
  flex-shrink: 0;
}

.wishes-header h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.55rem;
  color: var(--emerald-deep);
}

.wishes-header p {
  margin: 0;
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.quick-wish-form {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  border-bottom: 1px dashed var(--border-soft);
}

.quick-wish-form input,
.quick-wish-form textarea {
  padding: 0.58rem 0.78rem;
  font-size: 0.86rem;
}

.quick-wish-row {
  display: flex;
  gap: 0.5rem;
}

.quick-wish-btn {
  padding: 0.55rem 1rem;
  font-size: 0.82rem;
  flex-shrink: 0;
}

.wish-posted-msg {
  margin: 0.15rem 0 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--emerald);
}

.wishes-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 310px;
  overflow-y: auto;
}

.wish-item {
  background: var(--bg-ivory);
  border: 1px solid rgba(184, 134, 45, 0.16);
  border-radius: 14px;
  padding: 0.85rem 1rem;
}

.wish-text {
  margin: 0 0 0.45rem;
  font-size: 0.88rem;
  color: var(--ink);
  font-style: italic;
}

.wish-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.35rem;
  font-size: 0.76rem;
  color: var(--emerald-deep);
}

.wish-song {
  color: var(--gold);
  font-weight: 600;
}

.joy-fallback-box {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px dashed var(--border-soft);
  text-align: center;
}

.joy-fallback-box p {
  margin: 0 0 0.65rem;
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.joy-link {
  width: 100%;
  font-size: 0.84rem;
}

@media (max-width: 900px) {
  .gift-banner,
  .rsvp-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 580px) {
  .form-row,
  .choice-pills {
    grid-template-columns: 1fr;
  }
  .gift-photo-wrap {
    aspect-ratio: 4 / 3;
  }
  .field input,
  .field select,
  .field textarea,
  .quick-wish-form input,
  .quick-wish-form textarea {
    font-size: 16px;
    min-height: 46px;
  }
  .choice-pill {
    min-height: 48px;
  }
  .quick-wish-row {
    flex-direction: column;
  }
  .quick-wish-btn {
    width: 100%;
    min-height: 46px;
  }
}
</style>
