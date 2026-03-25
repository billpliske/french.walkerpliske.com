<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSessionStore } from '../stores/session'
import { useProgressStore, MASTERY_LABELS } from '../stores/progress'
import { useSpacedRepetition } from '../composables/useSpacedRepetition'
import { conversations, units } from '../data'

const router = useRouter()
const sessionStore = useSessionStore()
const progressStore = useProgressStore()
const sr = useSpacedRepetition()

const { dueCount, newCount, sessionSize, overallProgress } = sr

const lastSession = computed(() => {
  if (!sessionStore.lastSessionDate) return null
  const d = new Date(sessionStore.lastSessionDate)
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
})

const hasSession = computed(() => sessionSize.value > 0)

// Current unit the user is actively working on
const currentUnit = computed(() =>
  units.find(u => u.id === progressStore.currentUnitId) ?? units[0]
)

const currentUnitMastery = computed(() =>
  progressStore.getUnitMastery(progressStore.currentUnitId ?? 'unit-1')
)

function startStudy(): void {
  const queue = sr.buildSessionQueue()
  sessionStore.startSession(queue)
  router.push('/study')
}

function startConversation(id: string): void {
  router.push(`/conversation/${id}`)
}
</script>

<template>
  <div class="home">

    <!-- Header -->
    <header class="home-header">
      <h1 class="app-title">Mon Français</h1>
      <p class="progress-pct">{{ overallProgress }}% complete</p>
    </header>

    <!-- Progress bar -->
    <div class="progress-bar-wrap">
      <div class="progress-bar-fill" :style="{ width: `${overallProgress}%` }" />
    </div>

    <!-- Stage advancement banner -->
    <section v-if="progressStore.readyToAdvance" class="advance-banner">
      <p class="advance-title">🎉 Ready for the Next Level!</p>
      <p class="advance-body">You've built a solid A1 foundation. Time to add passé composé, reflexive verbs, and regular -er verbs — the keys to real conversation.</p>
      <button class="advance-btn" @click="router.push('/progress')">See Your Progress →</button>
    </section>

    <!-- Current unit context -->
    <section class="current-unit-card">
      <p class="section-label">Currently Working On</p>
      <p class="unit-name">{{ currentUnit.title }}</p>
      <div class="unit-mastery-row">
        <div class="mastery-bar-wrap">
          <div class="mastery-bar-fill" :style="{ width: `${currentUnitMastery.score}%` }" />
        </div>
        <span class="mastery-label-text">{{ MASTERY_LABELS[currentUnitMastery.level] }}</span>
      </div>
      <p class="unit-detail">{{ currentUnitMastery.introduced }} of {{ currentUnitMastery.total }} items introduced</p>
    </section>

    <!-- Today's session card -->
    <section class="session-card">
      <p class="section-label">Today's Session</p>
      <div class="session-stats">
        <div class="stat">
          <span class="stat-num">{{ dueCount }}</span>
          <span class="stat-desc">due for review</span>
        </div>
        <div class="stat-divider" />
        <div class="stat">
          <span class="stat-num">{{ newCount }}</span>
          <span class="stat-desc">new items</span>
        </div>
      </div>

      <button
        class="start-btn"
        :disabled="!hasSession"
        @click="startStudy"
      >
        {{ hasSession ? `Start — ${sessionSize} cards` : 'All caught up! 🎉' }}
      </button>

      <p v-if="lastSession" class="last-session">Last session: {{ lastSession }}</p>
      <p v-else class="last-session">No sessions yet — start your first!</p>
    </section>

    <!-- Quick access -->
    <section class="quick-section">
      <p class="section-label">Practice</p>

      <button class="quick-btn" @click="router.push('/speaking')">
        <span class="quick-icon">🎙</span>
        <div class="quick-text">
          <span class="quick-title">Speaking Drills</span>
          <span class="quick-desc">Say it out loud, then check</span>
        </div>
        <span class="quick-arrow">›</span>
      </button>
    </section>

    <!-- Conversations -->
    <section class="quick-section">
      <p class="section-label">Conversations</p>
      <button
        v-for="conv in conversations"
        :key="conv.id"
        class="quick-btn"
        @click="startConversation(conv.id)"
      >
        <span class="quick-icon">💬</span>
        <div class="quick-text">
          <span class="quick-title">{{ conv.title }}</span>
          <span class="quick-desc">{{ conv.scenario.substring(0, 60) }}...</span>
        </div>
        <span class="quick-arrow">›</span>
      </button>
    </section>

  </div>
</template>

<style scoped>
.home {
  padding: 1.5rem 1rem 6rem;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.home-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.app-title {
  font-size: 1.6rem;
  font-weight: 700;
  margin: 0;
  color: var(--color-text-primary);
}

.progress-pct {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin: 0;
}

.progress-bar-wrap {
  height: 6px;
  background: var(--color-border);
  border-radius: 3px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: var(--color-accent);
  border-radius: 3px;
  transition: width 0.4s;
  min-width: 4px;
}

/* Advancement banner */
.advance-banner {
  background: linear-gradient(135deg, #1a3a5c, #1e4d3a);
  border: 1px solid #2a6b52;
  border-radius: 16px;
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.advance-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #fff;
  margin: 0;
}

.advance-body {
  font-size: 0.88rem;
  color: rgba(255,255,255,0.8);
  line-height: 1.5;
  margin: 0;
}

.advance-btn {
  background: none;
  border: 1px solid rgba(255,255,255,0.4);
  color: #fff;
  border-radius: 8px;
  padding: 0.5rem 0.85rem;
  font-size: 0.85rem;
  cursor: pointer;
  align-self: flex-start;
}

/* Current unit card */
.current-unit-card {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  box-shadow: 0 2px 12px rgba(0,0,0,0.25);
}

.unit-name {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
}

.unit-mastery-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.mastery-bar-wrap {
  flex: 1;
  height: 8px;
  background: var(--color-border);
  border-radius: 4px;
  overflow: hidden;
}

.mastery-bar-fill {
  height: 100%;
  background: var(--color-accent);
  border-radius: 4px;
  transition: width 0.4s;
  min-width: 4px;
}

.mastery-label-text {
  font-size: 0.82rem;
  color: var(--color-text-secondary);
  white-space: nowrap;
}

.unit-detail {
  font-size: 0.78rem;
  color: var(--color-text-muted);
  margin: 0;
}

/* Session card */
.session-card {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: 0 2px 12px rgba(0,0,0,0.25);
}

.section-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
  margin: 0;
}

.session-stats {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-num {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1;
}

.stat-desc {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: var(--color-border);
}

.start-btn {
  background: var(--color-accent);
  border: none;
  color: #fff;
  border-radius: 12px;
  padding: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s;
}

.start-btn:disabled {
  opacity: 0.5;
  cursor: default;
}

.start-btn:not(:disabled):active { opacity: 0.8; }

.last-session {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  text-align: center;
  margin: 0;
}

/* Quick section */
.quick-section {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.quick-btn {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  background: var(--color-surface);
  border: none;
  border-radius: 12px;
  padding: 1rem;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s;
  box-shadow: 0 1px 4px rgba(0,0,0,0.15);
}

.quick-btn:active { background: var(--color-surface-raised); }

.quick-icon { font-size: 1.5rem; }

.quick-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.quick-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.quick-desc {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.quick-arrow {
  font-size: 1.4rem;
  color: var(--color-text-muted);
}
</style>
