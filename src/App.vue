<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useAudio } from './composables/useAudio'

const route = useRoute()
const { initVoices } = useAudio()

// Initialize speech synthesis voices early so they're ready when needed.
onMounted(() => {
  initVoices()
})
</script>

<template>
  <div id="app">
    <main class="main-content">
      <RouterView />
    </main>

    <!-- Bottom navigation bar -->
    <nav class="bottom-nav">
      <RouterLink to="/" class="nav-item" :class="{ active: route.path === '/' }">
        <span class="nav-icon">🏠</span>
        <span class="nav-label">Today</span>
      </RouterLink>
      <RouterLink to="/speaking" class="nav-item" :class="{ active: route.path === '/speaking' }">
        <span class="nav-icon">🎙</span>
        <span class="nav-label">Speak</span>
      </RouterLink>
      <RouterLink to="/grammar" class="nav-item" :class="{ active: route.path === '/grammar' }">
        <span class="nav-icon">📖</span>
        <span class="nav-label">Grammar</span>
      </RouterLink>
      <RouterLink to="/progress" class="nav-item" :class="{ active: route.path === '/progress' }">
        <span class="nav-icon">📊</span>
        <span class="nav-label">Progress</span>
      </RouterLink>
    </nav>
  </div>
</template>

<style>
/* ── CSS Custom Properties (design tokens) ─────────────────────────────────── */
:root {
  /* Dark mode by default — easier to read outdoors while walking */
  --color-bg:           #0f1117;
  --color-surface:      #1c1f27;
  --color-surface-raised: #252933;
  --color-border:       #2e3240;
  --color-accent:       #4f9ef8;
  --color-accent-muted: #3a7ac9;
  --color-text-primary:   #f0f2f8;
  --color-text-secondary: #b0b8cc;
  --color-text-muted:     #6b748a;
}

/* ── Global reset & base ────────────────────────────────────────────────────── */
*, *::before, *::after {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  background: var(--color-bg);
  color: var(--color-text-primary);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 18px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

/* Prevent text from being too small on mobile */
@media (max-width: 380px) {
  html { font-size: 16px; }
}

#app {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 64px; /* space for bottom nav */
}

/* ── Bottom navigation ───────────────────────────────────────────────────────── */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  display: flex;
  align-items: stretch;
  z-index: 100;
  /* Safe area for iPhone notch */
  padding-bottom: env(safe-area-inset-bottom, 0);
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  text-decoration: none;
  color: var(--color-text-muted);
  transition: color 0.15s;
  cursor: pointer;
}

.nav-item.active {
  color: var(--color-accent);
}

.nav-icon {
  font-size: 1.4rem;
  line-height: 1;
}

.nav-label {
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.03em;
}

/* ── Utility classes ────────────────────────────────────────────────────────── */
button {
  font-family: inherit;
  font-size: inherit;
}

p { margin: 0; }
h1, h2, h3 { margin: 0; }
</style>
