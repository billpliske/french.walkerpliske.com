<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProgressStore, type Rating } from '../stores/progress'
import { allStudyItems } from '../data'
import SpeakingCard from '../components/SpeakingCard.vue'

const router = useRouter()
const progressStore = useProgressStore()

// Build a finite drill queue: due items first, then up to 5 new items, max 15 total.
// This is a snapshot taken when you open the view — rating items here removes them
// from future sessions per the spaced repetition schedule, just like flashcard mode.
function buildDrillQueue(): string[] {
  const dueIds = new Set(progressStore.dueIds)
  const due = allStudyItems.filter(i => dueIds.has(i.id))
  const fresh = allStudyItems.filter(i => progressStore.isNew(i.id)).slice(0, 5)
  const combined = [...due, ...fresh].slice(0, 15)
  // Fall back to first 10 items if nothing is due yet (brand new user)
  return combined.length > 0
    ? combined.map(i => i.id)
    : allStudyItems.slice(0, 10).map(i => i.id)
}

const queue = ref<string[]>(buildDrillQueue())
const currentIndex = ref(0)

const currentItem = computed(() => {
  const id = queue.value[currentIndex.value]
  return id ? (allStudyItems.find(i => i.id === id) ?? null) : null
})

const isDone = computed(() => currentIndex.value >= queue.value.length)
const remaining = computed(() => queue.value.length - currentIndex.value)
const total = computed(() => queue.value.length)

function handleRate(rating: Rating): void {
  const id = currentItem.value?.id
  if (id) progressStore.recordReview(id, rating)
  currentIndex.value++
}
</script>

<template>
  <div class="speaking-view">

    <div class="top-bar">
      <button class="back-btn" @click="router.push('/')">✕</button>
      <div class="top-info">
        <p class="view-title">Speaking Drills</p>
        <p v-if="!isDone" class="drill-count">{{ currentIndex + 1 }} of {{ total }}</p>
      </div>
    </div>

    <div v-if="!isDone" class="progress-bar-wrap">
      <div class="progress-bar-fill" :style="{ width: `${(currentIndex / total) * 100}%` }" />
    </div>

    <div class="instructions">
      <p>Read the English prompt. <strong>Say the French out loud.</strong> Then reveal and hear the correct answer.</p>
    </div>

    <div class="card-wrap">
      <SpeakingCard
        v-if="currentItem && !isDone"
        :item="currentItem"
        @rate="handleRate"
      />

      <!-- Done state -->
      <div v-else-if="isDone" class="done-state">
        <p class="done-emoji">✅</p>
        <p class="done-text">Drills complete!</p>
        <p class="done-sub">Rated items are scheduled — they'll return based on your ratings.</p>
        <button class="done-btn" @click="router.push('/')">Back to Home</button>
      </div>

      <p v-else class="no-items">
        No items available yet — start a study session first.
      </p>
    </div>

  </div>
</template>

<style scoped>
.speaking-view {
  padding: 1rem 1rem 2rem;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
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
}

.top-info {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.view-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
}

.drill-count {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  margin: 0;
}

.instructions {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  background: var(--color-surface);
  border-radius: 10px;
  padding: 0.85rem 1rem;
  line-height: 1.5;
}

.card-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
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
  transition: width 0.3s;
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

.done-sub {
  font-size: 0.9rem;
  color: var(--color-text-muted);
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

.no-items {
  text-align: center;
  color: var(--color-text-muted);
  font-size: 0.95rem;
}
</style>
