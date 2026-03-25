<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSessionStore } from '../stores/session'
import { useProgressStore, type Rating } from '../stores/progress'
import { allStudyItems } from '../data'
import StudyCard from '../components/StudyCard.vue'

const router = useRouter()
const sessionStore = useSessionStore()
const progressStore = useProgressStore()

onMounted(() => {
  // If navigated here directly without a session, go home
  if (!sessionStore.sessionActive && sessionStore.queue.length === 0) {
    router.replace('/')
  }
})

const currentItem = computed(() => {
  const id = sessionStore.currentItemId()
  if (!id) return null
  return allStudyItems.find(item => item.id === id) ?? null
})

const remaining = computed(() => sessionStore.remaining())
const total = computed(() => sessionStore.total())
const progressPct = computed(() =>
  total.value > 0 ? Math.round(((total.value - remaining.value) / total.value) * 100) : 0
)

function handleRate(rating: Rating): void {
  const id = sessionStore.currentItemId()
  if (id) progressStore.recordReview(id, rating)
  sessionStore.advance()

  if (sessionStore.isFinished()) {
    sessionStore.completeSession()
    router.push('/progress')
  }
}

function goHome(): void {
  router.push('/')
}
</script>

<template>
  <div class="study-view">

    <!-- Top bar -->
    <div class="top-bar">
      <button class="back-btn" @click="goHome">✕</button>
      <div class="session-progress">
        <div class="session-bar-wrap">
          <div class="session-bar-fill" :style="{ width: `${progressPct}%` }" />
        </div>
        <span class="session-count">{{ total - remaining }} / {{ total }}</span>
      </div>
    </div>

    <!-- Card or done state -->
    <div class="card-wrap">
      <StudyCard
        v-if="currentItem"
        :item="currentItem"
        @rate="handleRate"
      />

      <div v-else class="done-state">
        <p class="done-emoji">✅</p>
        <p class="done-text">Session complete!</p>
        <button class="done-btn" @click="router.push('/progress')">See Progress</button>
      </div>
    </div>

  </div>
</template>

<style scoped>
.study-view {
  padding: 1rem 1rem 2rem;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-height: 100dvh;
}

.top-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.back-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 0.25rem;
  flex-shrink: 0;
}

.session-progress {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.session-bar-wrap {
  flex: 1;
  height: 8px;
  background: var(--color-border);
  border-radius: 4px;
  overflow: hidden;
}

.session-bar-fill {
  height: 100%;
  background: var(--color-accent);
  border-radius: 4px;
  transition: width 0.3s;
}

.session-count {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.card-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.done-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
  padding: 2rem;
}

.done-emoji { font-size: 3rem; }

.done-text {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
}

.done-btn {
  background: var(--color-accent);
  border: none;
  color: #fff;
  border-radius: 12px;
  padding: 0.9rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}
</style>
