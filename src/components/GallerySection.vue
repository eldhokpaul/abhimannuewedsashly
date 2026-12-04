<template>
  <section id="gallery" class="section-pad gallery-section">
    <div class="container">
      <div class="gallery-header">
        <span class="eyebrow">Captured Moments</span>
        <h2 class="section-title">Our Gallery</h2>
        <p class="section-lead">
          A scrapbook of our favourite memories together — tap any polaroid to open it up!
        </p>

        <div class="filter-pills" role="tablist" aria-label="Filter gallery photos">
          <button
            v-for="tab in tabs"
            :key="tab"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab"
            class="filter-pill"
            :class="{ 'is-active': activeTab === tab }"
            @click="activeTab = tab"
          >
            {{ tab }}
          </button>
        </div>
      </div>

      <div class="polaroid-grid">
        <button
          v-for="(photo, index) in filteredPhotos"
          :key="photo.id"
          type="button"
          class="polaroid-card"
          :style="{ '--tilt': tilts[index % tilts.length] }"
          @click="openLightbox(index)"
        >
          <!-- Decorative Washi Tape -->
          <span class="washi-tape" aria-hidden="true"></span>

          <div class="polaroid-img-wrap">
            <img :src="photo.src" :alt="photo.title" loading="lazy" />
            <span class="film-num">No. 0{{ index + 1 }}</span>
            <span class="zoom-chip">
              <Maximize2 :size="14" />
            </span>
          </div>
          <div class="polaroid-meta">
            <h3>{{ photo.title }}</h3>
            <p>{{ photo.caption }}</p>
          </div>
        </button>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="lightboxIndex !== null"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          @click.self="closeLightbox"
          @touchstart.passive="onTouchStart"
          @touchend.passive="onTouchEnd"
        >
          <div class="lb-top-controls">
            <button
              type="button"
              class="lb-pill"
              @click="toggleSlideshow"
            >
              <Pause v-if="isPlaying" :size="15" />
              <Play v-else :size="15" />
              <span>{{ isPlaying ? 'Pause Slideshow' : 'Auto Slideshow' }}</span>
            </button>
            <button type="button" class="lb-close" aria-label="Close photo" @click="closeLightbox">
              <X :size="22" />
            </button>
          </div>

          <button
            type="button"
            class="lb-nav lb-prev"
            aria-label="Previous photo"
            @click="prevPhoto"
          >
            <ChevronLeft :size="28" />
          </button>

          <div class="lb-content">
            <img
              :src="filteredPhotos[lightboxIndex].src"
              :alt="filteredPhotos[lightboxIndex].title"
              class="lb-img"
            />
            <div class="lb-caption">
              <span class="lb-counter">{{ lightboxIndex + 1 }} / {{ filteredPhotos.length }}</span>
              <h3>{{ filteredPhotos[lightboxIndex].title }}</h3>
              <p>{{ filteredPhotos[lightboxIndex].caption }}</p>
            </div>
          </div>

          <button
            type="button"
            class="lb-nav lb-next"
            aria-label="Next photo"
            @click="nextPhoto"
          >
            <ChevronRight :size="28" />
          </button>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { Maximize2, X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-vue-next';
import { weddingInfo } from '../data/wedding';

const tabs = ['All Moments', 'Portraits', 'Adventures'];
const activeTab = ref('All Moments');
const lightboxIndex = ref(null);
const isPlaying = ref(false);
let slideTimer = null;

const tilts = ['-1.6deg', '1.3deg', '-0.9deg', '1.6deg', '-1.2deg', '1.0deg', '-1.4deg'];

const filteredPhotos = computed(() => {
  if (activeTab.value === 'All Moments') return weddingInfo.gallery;
  return weddingInfo.gallery.filter((p) => p.category === activeTab.value);
});

function stopSlideshow() {
  isPlaying.value = false;
  if (slideTimer) {
    clearInterval(slideTimer);
    slideTimer = null;
  }
}

function toggleSlideshow() {
  if (isPlaying.value) {
    stopSlideshow();
  } else {
    isPlaying.value = true;
    slideTimer = setInterval(() => {
      nextPhoto();
    }, 3000);
  }
}

function openLightbox(idx) {
  lightboxIndex.value = idx;
}

function openPhotoByGlobalIndex(idx) {
  activeTab.value = 'All Moments';
  if (idx >= 0 && idx < weddingInfo.gallery.length) {
    lightboxIndex.value = idx;
  }
}

defineExpose({ openPhotoByGlobalIndex });

function closeLightbox() {
  stopSlideshow();
  lightboxIndex.value = null;
}

function nextPhoto() {
  if (lightboxIndex.value === null) return;
  lightboxIndex.value = (lightboxIndex.value + 1) % filteredPhotos.value.length;
}

function prevPhoto() {
  if (lightboxIndex.value === null) return;
  lightboxIndex.value =
    (lightboxIndex.value - 1 + filteredPhotos.value.length) % filteredPhotos.value.length;
}

function onKeyDown(e) {
  if (lightboxIndex.value === null) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') nextPhoto();
  if (e.key === 'ArrowLeft') prevPhoto();
}

let touchStartX = 0;
function onTouchStart(e) {
  touchStartX = e.changedTouches?.[0]?.clientX ?? 0;
}

function onTouchEnd(e) {
  const touchEndX = e.changedTouches?.[0]?.clientX ?? 0;
  const delta = touchEndX - touchStartX;
  if (Math.abs(delta) > 45) {
    if (delta < 0) nextPhoto();
    else prevPhoto();
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown));
onUnmounted(() => {
  stopSlideshow();
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<style scoped>
.gallery-section {
  background: linear-gradient(180deg, var(--bg-ivory) 0%, var(--bg-champagne) 100%);
  border-top: 1px solid rgba(184, 134, 45, 0.14);
}

.gallery-header {
  text-align: center;
  margin-bottom: 2.8rem;
}

.filter-pills {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.55rem;
  margin-top: 1.5rem;
  padding: 0.35rem;
  background: rgba(255, 253, 249, 0.9);
  border: 1px solid var(--border-soft);
  border-radius: 999px;
}

.filter-pill {
  border: none;
  background: transparent;
  padding: 0.5rem 1.15rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--ink-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-pill.is-active {
  background: var(--emerald-deep);
  color: #fffaf2;
}

.polaroid-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 2rem 1.75rem;
}

.polaroid-card {
  position: relative;
  background: #fff;
  border: 1px solid rgba(184, 134, 45, 0.24);
  border-radius: 16px;
  padding: 12px 12px 18px;
  box-shadow: var(--shadow-card);
  text-align: left;
  cursor: pointer;
  transform: rotate(var(--tilt));
  transition: transform 0.28s ease, box-shadow 0.28s ease;
}

.polaroid-card:hover {
  transform: rotate(0deg) translateY(-6px) scale(1.02);
  box-shadow: 0 24px 48px rgba(24, 61, 46, 0.17);
  z-index: 4;
}

.washi-tape {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%) rotate(-2deg);
  width: 68px;
  height: 20px;
  background: linear-gradient(
    90deg,
    rgba(218, 181, 102, 0.55),
    rgba(231, 189, 180, 0.55)
  );
  border-radius: 3px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
  z-index: 2;
}

.polaroid-img-wrap {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  aspect-ratio: 3 / 3.7;
  background: var(--bg-champagne);
}

.polaroid-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  transition: transform 0.4s ease;
}

.polaroid-card:hover .polaroid-img-wrap img {
  transform: scale(1.04);
}

.film-num {
  position: absolute;
  bottom: 8px;
  left: 8px;
  background: rgba(23, 58, 44, 0.76);
  color: #f6ebd4;
  padding: 0.18rem 0.55rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.zoom-chip {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(24, 61, 46, 0.78);
  color: #fff;
  display: grid;
  place-items: center;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.polaroid-card:hover .zoom-chip {
  opacity: 1;
}

.polaroid-meta {
  padding: 0.9rem 0.35rem 0;
}

.polaroid-meta h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.32rem;
  font-weight: 600;
  color: var(--emerald-deep);
}

.polaroid-meta p {
  margin: 0.25rem 0 0;
  font-size: 0.85rem;
  color: var(--ink-muted);
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 900;
  background: rgba(13, 28, 21, 0.92);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.lb-top-controls {
  position: fixed;
  top: 20px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: 0.65rem;
  z-index: 10;
}

.lb-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  padding: 0.55rem 1rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.lb-pill:hover {
  background: rgba(255, 255, 255, 0.24);
}

.lb-content {
  max-width: min(760px, 88vw);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.lb-img {
  max-height: 68vh;
  width: auto;
  border-radius: 16px;
  border: 2px solid rgba(215, 177, 99, 0.55);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

.lb-caption {
  margin-top: 1rem;
  color: #faf7f2;
}

.lb-counter {
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  color: var(--gold-light);
}

.lb-caption h3 {
  font-family: var(--font-serif);
  font-size: 1.65rem;
  margin: 0.25rem 0 0.2rem;
}

.lb-caption p {
  margin: 0;
  font-size: 0.92rem;
  color: rgba(250, 247, 242, 0.82);
}

.lb-close,
.lb-nav {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.lb-nav {
  position: fixed;
}

.lb-close:hover,
.lb-nav:hover {
  background: rgba(255, 255, 255, 0.24);
}

.lb-prev {
  left: 20px;
}

.lb-next {
  right: 20px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.22s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .filter-pills {
    gap: 0.25rem;
    padding: 0.28rem;
  }
  .filter-pill {
    padding: 0.45rem 0.78rem;
    font-size: 0.78rem;
  }
  .polaroid-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem 0.75rem;
  }
  .polaroid-card {
    padding: 8px 8px 12px;
    border-radius: 12px;
  }
  .washi-tape {
    width: 48px;
    height: 14px;
    top: -7px;
  }
  .polaroid-meta {
    padding: 0.6rem 0.15rem 0;
  }
  .polaroid-meta h3 {
    font-size: 1.02rem;
    line-height: 1.2;
  }
  .polaroid-meta p {
    font-size: 0.75rem;
    line-height: 1.35;
  }
  .zoom-chip {
    opacity: 0.9;
    width: 26px;
    height: 26px;
    top: 7px;
    right: 7px;
  }
  .lb-img {
    max-height: 58vh;
  }
  .lb-prev,
  .lb-next {
    top: auto;
    bottom: 22px;
  }
  .lb-prev {
    left: 24%;
  }
  .lb-next {
    right: 24%;
  }
  .lb-content {
    padding-bottom: 3.5rem;
  }
}
</style>
