<template>
  <Transition name="envelope-fade">
    <div
      v-if="visible"
      class="envelope-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      <div class="envelope-backdrop">
        <span
          v-for="n in 12"
          :key="n"
          class="bg-sparkle"
          :style="{
            left: ((n * 19) % 92 + 4) + '%',
            top: ((n * 29) % 88 + 6) + '%',
            animationDelay: (n * 0.4) + 's'
          }"
        ></span>
      </div>

      <div class="envelope-stage" :class="{ 'is-opening': isOpening }">
        <p class="top-note">A Special Keepsake Invitation</p>

        <div class="envelope-card" @click="openEnvelope">
          <!-- Gold Foil Postage Stamp -->
          <div class="postage-stamp" aria-hidden="true">
            <span class="stamp-city">KENT • UK</span>
            <span class="stamp-icon">💍</span>
            <span class="stamp-date">10 DEC 26</span>
          </div>

          <!-- Top triangular flap -->
          <div class="envelope-flap"></div>

          <!-- Inner invitation peek -->
          <div class="envelope-letter">
            <span class="letter-tag">Save the Date</span>
            <p class="letter-names">Abhimannue &amp; Ashly</p>
            <p class="letter-date">Thursday, 10 December 2026</p>
          </div>

          <!-- Front pocket -->
          <div class="envelope-pocket">
            <div class="pocket-border">
              <p class="pocket-script">For Our Dearest Family &amp; Friends</p>
              <p class="pocket-kicker">You are warmly invited</p>
              <h2 class="pocket-title">Abhimannue &amp; Ashly</h2>
              <p class="pocket-meta">10 December 2026 • Maidstone &amp; Cranbrook</p>
            </div>
          </div>

          <!-- Embossed Gold Wax Seal -->
          <button
            type="button"
            class="wax-seal"
            aria-label="Open wedding invitation"
            @click.stop="openEnvelope"
          >
            <span class="seal-outer-rim"></span>
            <span class="seal-ring"></span>
            <span class="seal-text">A&amp;A</span>
          </button>
        </div>

        <p class="tap-hint">Tap the embossed gold wax seal to open your invitation</p>

        <button type="button" class="skip-btn" @click="skipEnvelope">
          Skip intro →
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref } from 'vue';
import confetti from 'canvas-confetti';

defineProps({
  visible: {
    type: Boolean,
    default: true
  }
});

const emit = defineEmits(['opened']);
const isOpening = ref(false);

function openEnvelope() {
  if (isOpening.value) return;
  isOpening.value = true;

  try {
    confetti({
      particleCount: 55,
      spread: 78,
      origin: { y: 0.55 },
      colors: ['#b8862d', '#e4c273', '#1e4d3b', '#e7bdb4', '#faf7f2']
    });
  } catch {
    // Ignore confetti errors
  }

  setTimeout(() => {
    emit('opened');
  }, 900);
}

function skipEnvelope() {
  emit('opened');
}
</script>

<style scoped>
.envelope-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 1.5rem;
}

.envelope-backdrop {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 35%, #245440 0%, #143125 65%, #0c1d16 100%);
  overflow: hidden;
}

.bg-sparkle {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffe9b3 0%, rgba(218, 181, 102, 0) 75%);
  animation: twinkle 3.2s ease-in-out infinite;
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.2;
    transform: scale(0.8);
  }
  50% {
    opacity: 0.9;
    transform: scale(1.4);
  }
}

.envelope-stage {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.15rem;
  width: min(460px, 92vw);
}

.top-note {
  margin: 0;
  font-size: 0.76rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(247, 236, 214, 0.85);
}

.envelope-card {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: linear-gradient(155deg, #fbf7ee 0%, #f1e6d4 100%);
  border-radius: 18px;
  box-shadow: 0 34px 90px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(218, 181, 102, 0.45);
  cursor: pointer;
  overflow: visible;
  perspective: 1200px;
  transition: transform 0.35s ease;
}

.envelope-card:hover {
  transform: translateY(-5px);
}

.postage-stamp {
  position: absolute;
  top: 16px;
  right: 18px;
  z-index: 5;
  width: 64px;
  padding: 5px 4px;
  background: #fffdf8;
  border: 1.5px dashed rgba(182, 131, 40, 0.6);
  border-radius: 6px;
  box-shadow: 0 4px 10px rgba(24, 18, 6, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  transform: rotate(4deg);
  transition: opacity 0.25s ease;
}

.is-opening .postage-stamp {
  opacity: 0;
}

.stamp-city,
.stamp-date {
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--emerald-deep);
}

.stamp-icon {
  font-size: 0.95rem;
  line-height: 1.1;
}

.envelope-flap {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 54%;
  background: linear-gradient(180deg, #fffcf6 0%, #efe3cf 100%);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: top center;
  z-index: 4;
  border-top-left-radius: 18px;
  border-top-right-radius: 18px;
  filter: drop-shadow(0 7px 12px rgba(35, 31, 30, 0.14));
  transition: transform 0.72s cubic-bezier(0.4, 0, 0.2, 1);
}

.envelope-letter {
  position: absolute;
  inset: 14px 18px;
  background: #fffdf9;
  border: 1.5px solid rgba(184, 134, 45, 0.42);
  border-radius: 12px;
  z-index: 2;
  opacity: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1rem;
  transition: transform 0.78s cubic-bezier(0.22, 1, 0.36, 1) 0.15s, opacity 0.25s ease 0.1s;
}

.letter-tag {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  color: var(--gold);
  font-weight: 600;
}

.letter-names {
  font-family: var(--font-script);
  font-size: clamp(2.1rem, 6vw, 2.8rem);
  color: var(--emerald-deep);
  margin: 0.35rem 0 0.15rem;
  line-height: 1.1;
}

.letter-date {
  font-family: var(--font-serif);
  font-size: 1rem;
  color: var(--ink-muted);
  margin: 0;
}

.envelope-pocket {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  background: linear-gradient(160deg, #fbf7ee 0%, #ede0cb 100%);
  clip-path: polygon(0 38%, 50% 62%, 100% 38%, 100% 100%, 0 100%);
  z-index: 3;
  display: flex;
  align-items: flex-end;
  padding: 1.15rem;
}

.pocket-border {
  width: 100%;
  text-align: center;
  padding-top: 2.2rem;
}

.pocket-script {
  font-family: var(--font-script);
  font-size: 1.25rem;
  color: var(--emerald);
  margin: 0 0 0.1rem;
  line-height: 1;
}

.pocket-kicker {
  font-size: 0.65rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold);
  margin: 0 0 0.15rem;
  font-weight: 600;
}

.pocket-title {
  font-family: var(--font-serif);
  font-size: clamp(1.35rem, 4vw, 1.75rem);
  font-weight: 600;
  color: var(--emerald-deep);
  margin: 0;
}

.pocket-meta {
  font-size: 0.76rem;
  color: var(--ink-muted);
  margin: 0.15rem 0 0;
}

.wax-seal {
  position: absolute;
  top: 52%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
  width: 82px;
  height: 82px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  background: radial-gradient(circle at 32% 28%, #f2d58b 0%, #cc9734 50%, #8b5e14 100%);
  box-shadow: 0 12px 28px rgba(24, 18, 6, 0.42), inset 0 2px 6px rgba(255, 249, 226, 0.75);
  display: grid;
  place-items: center;
  animation: sealPulse 2.3s ease-in-out infinite;
  transition: transform 0.5s ease, opacity 0.4s ease;
}

.seal-outer-rim {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(215, 177, 99, 0.35), transparent 72%);
  pointer-events: none;
}

.seal-ring {
  position: absolute;
  inset: 7px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 246, 214, 0.6);
}

.seal-text {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 700;
  font-size: 1.4rem;
  color: #fff9ea;
  text-shadow: 0 1px 2px rgba(70, 44, 5, 0.55);
  letter-spacing: 0.04em;
}

.is-opening .wax-seal {
  transform: translate(-50%, -85%) scale(1.12);
  opacity: 0;
}

.is-opening .envelope-flap {
  transform: rotateX(175deg);
  z-index: 1;
}

.is-opening .envelope-letter {
  transform: translateY(-48%);
  opacity: 1;
  z-index: 4;
}

.tap-hint {
  color: rgba(250, 247, 242, 0.92);
  font-size: 0.9rem;
  letter-spacing: 0.03em;
  margin: 0.2rem 0 0;
  text-align: center;
}

.skip-btn {
  background: transparent;
  border: 1px solid rgba(250, 247, 242, 0.3);
  color: rgba(250, 247, 242, 0.85);
  padding: 0.45rem 1.15rem;
  border-radius: 999px;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.skip-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
}

@keyframes sealPulse {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.06);
  }
}

.envelope-fade-leave-active {
  transition: opacity 0.55s ease, transform 0.55s ease;
}
.envelope-fade-leave-to {
  opacity: 0;
  transform: scale(1.03);
}

@media (max-width: 480px) {
  .envelope-stage {
    gap: 0.9rem;
  }
  .postage-stamp {
    top: 10px;
    right: 12px;
    width: 52px;
    padding: 4px 3px;
  }
  .wax-seal {
    width: 60px;
    height: 60px;
    top: 42%;
  }
  .seal-text {
    font-size: 1.08rem;
  }
  .envelope-pocket {
    padding: 0.85rem 0.75rem;
  }
  .pocket-border {
    padding-top: 3rem;
  }
  .pocket-script {
    font-size: 1.08rem;
  }
  .pocket-kicker {
    font-size: 0.58rem;
  }
  .pocket-meta {
    font-size: 0.7rem;
  }
  .skip-btn {
    min-height: 42px;
    padding: 0.55rem 1.25rem;
  }
}
</style>
