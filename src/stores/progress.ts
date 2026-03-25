import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// Spaced repetition intervals (in days) per self-rating.
// Simple model — not full SM-2, but effective for a personal app.
const INTERVALS: Record<string, number> = {
  again: 1,   // see again tomorrow
  hard: 3,    // review in 3 days
  good: 7,    // review in a week
  easy: 14,   // review in two weeks
}

export type Rating = 'again' | 'hard' | 'good' | 'easy'

export interface ItemProgress {
  itemId: string
  nextReview: number    // Unix timestamp (ms) of when to review next
  interval: number      // current interval in days
  totalReviews: number  // how many times this item has been reviewed
  lastRating: Rating    // most recent self-rating
}

export const useProgressStore = defineStore('progress', () => {
  // Map of itemId → ItemProgress
  const itemProgress = ref<Record<string, ItemProgress>>({})

  // Record a self-rating for an item and schedule the next review.
  function recordReview(itemId: string, rating: Rating): void {
    const intervalDays = INTERVALS[rating]
    const nextReview = Date.now() + intervalDays * 24 * 60 * 60 * 1000
    const existing = itemProgress.value[itemId]

    itemProgress.value[itemId] = {
      itemId,
      nextReview,
      interval: intervalDays,
      totalReviews: (existing?.totalReviews ?? 0) + 1,
      lastRating: rating,
    }
  }

  // IDs of items that have been reviewed at least once.
  const reviewedIds = computed(() => new Set(Object.keys(itemProgress.value)))

  // IDs of items that are due for review today (nextReview <= now).
  const dueIds = computed(() => {
    const now = Date.now()
    return Object.values(itemProgress.value)
      .filter(p => p.nextReview <= now)
      .map(p => p.itemId)
  })

  // How many items have been reviewed at least once.
  const totalLearned = computed(() => reviewedIds.value.size)

  // Progress for a single item (null if never reviewed).
  function getProgress(itemId: string): ItemProgress | null {
    return itemProgress.value[itemId] ?? null
  }

  // Has this item ever been studied?
  function isNew(itemId: string): boolean {
    return !itemProgress.value[itemId]
  }

  // Reset all progress (use with care).
  function resetAll(): void {
    itemProgress.value = {}
  }

  return {
    itemProgress,
    reviewedIds,
    dueIds,
    totalLearned,
    recordReview,
    getProgress,
    isNew,
    resetAll,
  }
}, {
  // Persist to localStorage automatically via pinia-plugin-persistedstate.
  persist: true,
})
