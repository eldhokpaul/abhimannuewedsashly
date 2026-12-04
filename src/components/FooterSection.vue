<template>
  <footer class="footer">
    <div class="container footer-inner">
      <p class="footer-monogram">Abhimannue &amp; Ashly</p>
      <p class="footer-date">Thursday, 10 December 2026 • Oakwood House &amp; Vestry Hall, Kent</p>

      <div class="footer-actions">
        <button type="button" class="footer-btn" @click="shareInvite">
          <Share2 :size="15" />
          <span>{{ copied ? 'Link Copied!' : 'Share Invitation' }}</span>
        </button>
        <button type="button" class="footer-btn" @click="$emit('replay-intro')">
          <MailOpen :size="15" />
          <span>Replay Wax Seal</span>
        </button>
      </div>

      <p class="footer-note">
        Made with love for Ashly &amp; Abhimannue 💛
      </p>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue';
import { Share2, MailOpen } from 'lucide-vue-next';

defineEmits(['replay-intro']);
const copied = ref(false);

async function shareInvite() {
  const url = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Abhimannue & Ashly — Wedding Invitation',
        text: 'Join us to celebrate Abhimannue & Ashly on Thursday, 10 December 2026!',
        url
      });
      return;
    } catch {
      // Fall through to clipboard
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2500);
  } catch {
    // Ignore
  }
}
</script>

<style scoped>
.footer {
  background: var(--emerald-deep);
  color: #faf7f2;
  padding: 3.5rem 0 3rem;
  text-align: center;
  border-top: 2px solid rgba(215, 177, 99, 0.38);
}

.footer-monogram {
  font-family: var(--font-script);
  font-size: clamp(2.4rem, 5vw, 3.2rem);
  color: #f6ebd4;
  margin: 0 0 0.25rem;
  line-height: 1.1;
}

.footer-date {
  margin: 0 0 1.4rem;
  font-size: 0.92rem;
  color: rgba(250, 247, 242, 0.8);
}

.footer-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.8rem;
  margin-bottom: 1.75rem;
}

.footer-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(215, 177, 99, 0.4);
  color: #fffaf2;
  padding: 0.55rem 1.15rem;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.footer-btn:hover {
  background: rgba(255, 255, 255, 0.16);
}

.footer-note {
  margin: 0;
  font-size: 0.84rem;
  color: rgba(246, 235, 212, 0.72);
}

@media (max-width: 768px) {
  .footer {
    padding-bottom: calc(6.2rem + env(safe-area-inset-bottom, 0px));
  }
  .footer-btn {
    min-height: 44px;
  }
}
</style>
