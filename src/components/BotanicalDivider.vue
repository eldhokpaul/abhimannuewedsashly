<template>
  <div class="botanical-divider" aria-hidden="true">
    <span class="div-line"></span>
    <svg viewBox="0 0 120 32" class="div-svg" fill="none">
      <path
        d="M12 16C28 16 38 16 50 16M70 16C82 16 92 16 108 16"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        opacity="0.55"
      />
      <path
        d="M44 16C48 9 54 7 60 16C66 7 72 9 76 16C72 25 66 23 60 16C54 23 48 25 44 16Z"
        stroke="currentColor"
        stroke-width="1.2"
        fill="rgba(215, 177, 99, 0.14)"
      />
      <circle cx="60" cy="16" r="2.6" fill="currentColor" />
      <path
        d="M32 16C35 11 39 10 42 14M88 16C85 11 81 10 78 14M32 16C35 21 39 22 42 18M88 16C85 21 81 22 78 18"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
      />
    </svg>
    <span class="div-line"></span>
  </div>
</template>

<style scoped>
.botanical-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: min(460px, 82vw);
  margin: 0 auto;
  color: var(--gold);
}

.div-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(184, 134, 45, 0.45), transparent);
}

.div-svg {
  width: 112px;
  height: 30px;
  flex-shrink: 0;
}
</style>
