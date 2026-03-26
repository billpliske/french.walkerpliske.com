<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSessionStore } from '../stores/session'
import { useProgressStore, MASTERY_LABELS } from '../stores/progress'
import { useSpacedRepetition } from '../composables/useSpacedRepetition'
import { conversations, units, grammarCards } from '../data'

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

// Speaking drills hint: show soft message until 10 items introduced
const speakingReady = computed(() => progressStore.totalLearned >= 10)

// Grammar tip: show when current unit has grammar cards
const currentUnitHasGrammar = computed(() =>
  grammarCards.some(g => g.unit === progressStore.currentUnitId)
)

// Conversations: compute unlocked state and nudge for each
const conversationStates = computed(() =>
  conversations.map(conv => {
    const unlocked = progressStore.isConversationUnlocked(conv)
    const isNew = unlocked && !progressStore.seenUnlockIds.includes(conv.id)
    return { conv, unlocked, isNew }
  })
)

// The first newly-unlocked conversation (drives the nudge card)
const nudgeConversation = computed(() =>
  conversationStates.value.find(s => s.isNew) ?? null
)

// Unit title lookup for lock hint
const unitTitles = Object.fromEntries(units.map(u => [u.id, u.title]))

function unlockHint(conv: typeof conversations[0]): string {
  const unit = unitTitles[conv.unit] ?? conv.unit
  return `Keep studying ${unit} phrases to unlock`
}

function startStudy(): void {
  const queue = sr.buildSessionQueue()
  sessionStore.startSession(queue)
  router.push('/study')
}

function startConversation(conv: typeof conversations[0]): void {
  progressStore.markConversationSeen(conv.id)
  router.push(`/conversation/${conv.id}`)
}

// Help modal
const showHelp = ref(false)
</script>

<template>
  <div class="home">

    <!-- Header -->
    <header class="home-header">
      <h1 class="app-title">Mon Français</h1>
      <div class="header-right">
        <p class="progress-pct">{{ overallProgress }}% complete</p>
        <button class="help-btn" @click="showHelp = true" aria-label="Help">?</button>
      </div>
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

    <!-- Grammar tip -->
    <p v-if="currentUnitHasGrammar" class="grammar-tip">
      📖 There's a grammar note for this unit — check the <strong>Grammar</strong> tab
    </p>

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
          <span class="quick-desc">{{ speakingReady ? 'Say it out loud, then check' : 'Come back after a few sessions' }}</span>
        </div>
        <span class="quick-arrow">›</span>
      </button>
    </section>

    <!-- Conversations -->
    <section class="quick-section">
      <p class="section-label">Conversations</p>

      <!-- Nudge card: newly unlocked conversation -->
      <div v-if="nudgeConversation" class="nudge-card">
        <span class="nudge-emoji">🎉</span>
        <div class="nudge-text">
          <span class="nudge-title">Ready to try a conversation!</span>
          <span class="nudge-desc">"{{ nudgeConversation.conv.title }}" just unlocked — give it a shot.</span>
        </div>
      </div>

      <button
        v-for="{ conv, unlocked } in conversationStates"
        :key="conv.id"
        class="quick-btn"
        :class="{ 'quick-btn--locked': !unlocked }"
        :disabled="!unlocked"
        @click="startConversation(conv)"
      >
        <span class="quick-icon">{{ unlocked ? '💬' : '🔒' }}</span>
        <div class="quick-text">
          <span class="quick-title">{{ conv.title }}</span>
          <span class="quick-desc">{{ unlocked ? conv.scenario.substring(0, 60) + '...' : unlockHint(conv) }}</span>
        </div>
        <span v-if="unlocked" class="quick-arrow">›</span>
      </button>
    </section>

    <!-- Help modal -->
    <div v-if="showHelp" class="modal-overlay" @click.self="showHelp = false">
      <div class="modal-card">
        <div class="modal-header">
          <span class="modal-title">How to Use This App</span>
          <button class="modal-close" @click="showHelp = false">✕</button>
        </div>
        <ul class="modal-list">
          <li><strong>Daily Cards</strong> — Start here every day. Reviews due cards and introduces up to 5 new phrases.</li>
          <li><strong>Speaking Drills</strong> — Practice saying phrases out loud. Unlocks after a few sessions.</li>
          <li><strong>Conversations</strong> — Role-play real scenarios. Unlocks as you learn the phrases inside each one.</li>
          <li><strong>Grammar tab</strong> — Reference guide. Tap anytime to review rules for your current unit.</li>
          <li><strong>Progress tab</strong> — See your mastery level for each unit.</li>
        </ul>
      </div>
    </div>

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

.quick-btn--locked {
  opacity: 0.45;
  cursor: default;
}

/* Grammar tip */
.grammar-tip {
  font-size: 0.82rem;
  color: var(--color-text-muted);
  margin: -0.75rem 0 0;
  padding: 0 0.25rem;
  line-height: 1.4;
}

.grammar-tip strong {
  color: var(--color-text-secondary);
}

/* Header right group */
.header-right {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.help-btn {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-muted);
  border-radius: 50%;
  width: 1.75rem;
  height: 1.75rem;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* Nudge card */
.nudge-card {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  background: linear-gradient(135deg, #1a3a5c, #1b3d2e);
  border: 1px solid var(--color-accent);
  border-radius: 12px;
  padding: 0.9rem 1rem;
}

.nudge-emoji {
  font-size: 1.4rem;
  flex-shrink: 0;
}

.nudge-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nudge-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.nudge-desc {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

/* Help modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 1.5rem;
}

.modal-card {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 1.5rem;
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.modal-close {
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: 1rem;
  cursor: pointer;
  padding: 0.25rem;
}

.modal-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.modal-list li {
  font-size: 0.88rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.modal-list li strong {
  color: var(--color-text-primary);
}
</style>
