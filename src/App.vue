<template>
  <div class="app-shell">
    <AmbientPetals />
    <EnvelopeIntro :visible="showIntro" @opened="handleIntroOpened" />

    <Navbar />

    <main class="main-content">
      <HeroSection @open-gallery="openGalleryAt" />
      <StorySection />
      <div class="divider-band"><BotanicalDivider /></div>
      <ScheduleSection />
      <GallerySection ref="galleryRef" />
      <div class="divider-band"><BotanicalDivider /></div>
      <FaqSection />
      <GiftAndRsvpSection />
    </main>

    <FooterSection @replay-intro="replayIntro" />
    <MobileQuickBar v-if="!showIntro" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AmbientPetals from './components/AmbientPetals.vue';
import BotanicalDivider from './components/BotanicalDivider.vue';
import EnvelopeIntro from './components/EnvelopeIntro.vue';
import Navbar from './components/Navbar.vue';
import HeroSection from './components/HeroSection.vue';
import StorySection from './components/StorySection.vue';
import ScheduleSection from './components/ScheduleSection.vue';
import GallerySection from './components/GallerySection.vue';
import FaqSection from './components/FaqSection.vue';
import GiftAndRsvpSection from './components/GiftAndRsvpSection.vue';
import FooterSection from './components/FooterSection.vue';
import MobileQuickBar from './components/MobileQuickBar.vue';

const showIntro = ref(true);
const galleryRef = ref(null);

onMounted(() => {
  if (
    window.location.hash ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    showIntro.value = false;
  }
});

function handleIntroOpened() {
  showIntro.value = false;
}

function replayIntro() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showIntro.value = true;
}

function openGalleryAt(index) {
  galleryRef.value?.openPhotoByGlobalIndex(index);
}
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  position: relative;
}

.main-content {
  position: relative;
  z-index: 3;
}

.divider-band {
  padding: 1.25rem 0;
  background: var(--bg-ivory);
}
</style>
