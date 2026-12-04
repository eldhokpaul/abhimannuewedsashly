<template>
  <header class="navbar" :class="{ 'is-scrolled': isScrolled }">
    <div class="container nav-inner">
      <a href="#welcome" class="brand">
        <span class="brand-monogram">A &amp; A</span>
        <span class="brand-date">10 Dec 2026</span>
      </a>

      <nav class="nav-links" aria-label="Primary navigation">
        <a v-for="item in links" :key="item.href" :href="item.href" class="nav-link">
          {{ item.label }}
        </a>
        <button
          type="button"
          class="toast-btn"
          title="Throw celebratory confetti"
          @click="throwConfetti"
        >
          <Sparkles :size="15" />
          <span>Celebrate</span>
        </button>
        <a href="#rsvp" class="btn btn-primary nav-rsvp">RSVP</a>
      </nav>

      <div class="mobile-actions">
        <button
          type="button"
          class="toast-btn toast-btn-sm"
          aria-label="Throw celebratory confetti"
          @click="throwConfetti"
        >
          <Sparkles :size="16" />
        </button>
        <button
          type="button"
          class="menu-toggle"
          :aria-expanded="menuOpen"
          aria-label="Toggle navigation menu"
          @click="menuOpen = !menuOpen"
        >
          <Menu v-if="!menuOpen" :size="22" />
          <X v-else :size="22" />
        </button>
      </div>
    </div>

    <Transition name="drawer">
      <div v-if="menuOpen" class="mobile-drawer">
        <a
          v-for="item in links"
          :key="item.href"
          :href="item.href"
          class="mobile-link"
          @click="menuOpen = false"
        >
          {{ item.label }}
        </a>
        <a href="#rsvp" class="btn btn-primary mobile-rsvp" @click="menuOpen = false">
          RSVP Now
        </a>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import confetti from 'canvas-confetti';
import { Menu, X, Sparkles } from 'lucide-vue-next';

const isScrolled = ref(false);
const menuOpen = ref(false);

const links = [
  { label: 'Welcome', href: '#welcome' },
  { label: 'Our Story', href: '#story' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Q&A', href: '#faq' },
  { label: 'Gifts', href: '#gifts' }
];

function throwConfetti() {
  try {
    confetti({
      particleCount: 65,
      spread: 90,
      origin: { y: 0.15 },
      colors: ['#1e4d3b', '#dab566', '#e7bdb4', '#fffaf2']
    });
  } catch {
    // Ignore
  }
}

function onScroll() {
  isScrolled.value = window.scrollY > 24;
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
onUnmounted(() => window.removeEventListener('scroll', onScroll));
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(14px);
  background: rgba(250, 247, 242, 0.86);
  border-bottom: 1px solid rgba(184, 134, 45, 0.16);
  transition: box-shadow 0.25s ease, background-color 0.25s ease;
}

.navbar.is-scrolled {
  background: rgba(250, 247, 242, 0.96);
  box-shadow: 0 8px 30px rgba(24, 61, 46, 0.08);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.brand {
  display: inline-flex;
  align-items: baseline;
  gap: 0.65rem;
  text-decoration: none;
}

.brand-monogram {
  font-family: var(--font-script);
  font-size: 2.05rem;
  color: var(--emerald-deep);
  line-height: 1;
}

.brand-date {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.45rem;
}

.nav-link {
  text-decoration: none;
  color: var(--ink);
  font-size: 0.9rem;
  font-weight: 500;
  position: relative;
  transition: color 0.2s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -4px;
  height: 1.5px;
  background: var(--gold);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.22s ease;
}

.nav-link:hover {
  color: var(--emerald-deep);
}

.nav-link:hover::after {
  transform: scaleX(1);
}

.toast-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: var(--gold-pale);
  border: 1px solid rgba(182, 131, 40, 0.35);
  color: var(--emerald-deep);
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.toast-btn:hover {
  transform: translateY(-1px);
  background: #f5e2ba;
}

.nav-rsvp {
  padding: 0.55rem 1.25rem;
  font-size: 0.85rem;
}

.mobile-actions {
  display: none;
  align-items: center;
  gap: 0.55rem;
}

.toast-btn-sm {
  padding: 0.45rem;
  border-radius: 10px;
}

.menu-toggle {
  display: inline-flex;
  background: transparent;
  border: 1px solid var(--border-soft);
  border-radius: 10px;
  padding: 0.45rem;
  color: var(--emerald-deep);
  cursor: pointer;
}

.mobile-drawer {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem 4vw 1.35rem;
  background: var(--bg-ivory);
  border-top: 1px solid var(--border-soft);
  box-shadow: 0 18px 40px rgba(23, 58, 44, 0.12);
}

.mobile-link {
  display: flex;
  align-items: center;
  min-height: 46px;
  padding: 0.65rem 0.4rem;
  text-decoration: none;
  color: var(--ink);
  font-weight: 500;
  font-size: 1rem;
  border-bottom: 1px dashed rgba(184, 134, 45, 0.2);
}

.mobile-rsvp {
  margin-top: 0.65rem;
  min-height: 48px;
}

.toast-btn-sm,
.menu-toggle {
  min-width: 42px;
  min-height: 42px;
  justify-content: center;
}

@media (max-width: 920px) {
  .nav-links {
    display: none;
  }
  .mobile-actions {
    display: flex;
  }
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
