<template>
  <div class="ambient-layer" aria-hidden="true">
    <span
      v-for="p in petals"
      :key="p.id"
      class="petal"
      :class="p.kind"
      :style="{
        left: p.left + '%',
        width: p.size + 'px',
        height: p.size * 1.25 + 'px',
        animationDuration: p.duration + 's',
        animationDelay: p.delay + 's',
        '--drift': p.drift + 'px',
        '--spin': p.spin + 'deg',
        opacity: p.opacity
      }"
    ></span>
  </div>
</template>

<script setup>
const petals = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  kind: i % 3 === 0 ? 'petal-gold' : i % 3 === 1 ? 'petal-blush' : 'petal-sage',
  left: ((i * 37) % 96) + 2,
  size: 8 + (i % 5) * 2.4,
  duration: 13 + (i % 6) * 2.5,
  delay: -(i * 1.7),
  drift: ((i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 14)),
  spin: (i % 2 === 0 ? 1 : -1) * (180 + (i % 3) * 90),
  opacity: 0.38 + (i % 3) * 0.14
}));
</script>

<style scoped>
.ambient-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 2;
  overflow: hidden;
}

.petal {
  position: absolute;
  top: -30px;
  border-radius: 75% 15% 75% 15%;
  animation-name: petalFall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
}

.petal-blush {
  background: linear-gradient(135deg, #f3cfc7, #e2a498);
}

.petal-gold {
  border-radius: 50%;
  background: radial-gradient(circle, #f6e2a7 0%, #cfa148 70%, transparent 100%);
}

.petal-sage {
  background: linear-gradient(135deg, #b8d3c2, #7aa18a);
}

@keyframes petalFall {
  0% {
    transform: translate3d(0, -5vh, 0) rotate(0deg);
  }
  50% {
    transform: translate3d(var(--drift), 50vh, 0) rotate(calc(var(--spin) * 0.5));
  }
  100% {
    transform: translate3d(calc(var(--drift) * -0.5), 108vh, 0) rotate(var(--spin));
  }
}

@media (prefers-reduced-motion: reduce) {
  .ambient-layer {
    display: none;
  }
}
</style>
