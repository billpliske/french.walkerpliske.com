import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { allStudyItems } from '../data'
import type { Conversation } from '../data/types'

// Spaced repetition intervals (in days) per self-rating.
const INTERVALS: Record<string, number> = {
  again: 0,
  hard: 2,
  good: 6,
  easy: 12,
}

// Numeric value of each rating — used to compute mastery scores.
const RATING_VALUES: Record<string, number> = {
  again: 1,
  hard:  2,
  good:  3,
  easy:  4,
}

export type Rating = 'again' | 'hard' | 'good' | 'easy'

// Mastery level thresholds (0–100 score).
// Score = sum of item rating values / (total items × 4) × 100
// Unseen items count as 0, which pulls the score down until everything is introduced.
export type MasteryLevel = 'discovering' | 'learning' | 'building' | 'solid' | 'mastered'

export interface UnitMastery {
  unitId: string
  score: number           // 0–100
  level: MasteryLevel
  introduced: number      // items seen at least once
  total: number           // total items in unit
  introductionPct: number // introduced / total × 100
  averageRating: number   // avg rating of introduced items (1–4)
}

export interface ItemProgress {
  itemId: string
  nextReview: number
  interval: number
  totalReviews: number
  lastRating: Rating
}

function scoreToLevel(score: number): MasteryLevel {
  if (score >= 90) return 'mastered'
  if (score >= 65) return 'solid'
  if (score >= 40) return 'building'
  if (score >= 15) return 'learning'
  return 'discovering'
}

export const MASTERY_LABELS: Record<MasteryLevel, string> = {
  discovering: '🌱 Discovering',
  learning:    '📚 Learning',
  building:    '💪 Building',
  solid:       '✅ Solid',
  mastered:    '🌟 Mastered',
}

// How many units must be Solid/Mastered to trigger "ready to advance."
const ADVANCE_THRESHOLD = 7  // 7 of 10 units must be Solid or Mastered

export const useProgressStore = defineStore('progress', () => {
  const itemProgress = ref<Record<string, ItemProgress>>({})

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

  const reviewedIds = computed(() => new Set(Object.keys(itemProgress.value)))

  const dueIds = computed(() => {
    const now = Date.now()
    return Object.values(itemProgress.value)
      .filter(p => p.nextReview <= now)
      .map(p => p.itemId)
  })

  const totalLearned = computed(() => reviewedIds.value.size)

  function getProgress(itemId: string): ItemProgress | null {
    return itemProgress.value[itemId] ?? null
  }

  function isNew(itemId: string): boolean {
    return !itemProgress.value[itemId]
  }

  // Compute mastery stats for a single unit.
  function getUnitMastery(unitId: string): UnitMastery {
    const unitItems = allStudyItems.filter(i => i.unit === unitId)
    const total = unitItems.length

    if (total === 0) {
      return { unitId, score: 0, level: 'discovering', introduced: 0, total: 0, introductionPct: 0, averageRating: 0 }
    }

    let ratingSum = 0
    let introduced = 0

    for (const item of unitItems) {
      const p = itemProgress.value[item.id]
      if (p) {
        ratingSum += RATING_VALUES[p.lastRating]
        introduced++
      }
      // Unseen items contribute 0 to ratingSum
    }

    // Score: sum of ratings / max possible (all items rated Easy)
    const score = Math.round((ratingSum / (total * 4)) * 100)
    const introductionPct = Math.round((introduced / total) * 100)
    const averageRating = introduced > 0 ? ratingSum / introduced : 0

    return {
      unitId,
      score,
      level: scoreToLevel(score),
      introduced,
      total,
      introductionPct,
      averageRating,
    }
  }

  // True when the user has enough Solid/Mastered units to advance to the next stage.
  const readyToAdvance = computed(() => {
    const unitIds = [...new Set(allStudyItems.map(i => i.unit))]
    const solidOrMastered = unitIds.filter(id => {
      const level = getUnitMastery(id).level
      return level === 'solid' || level === 'mastered'
    })
    return solidOrMastered.length >= ADVANCE_THRESHOLD
  })

  // The unit the user is currently most actively working on:
  // the first unit that isn't yet Solid/Mastered.
  const currentUnitId = computed(() => {
    const unitIds = [...new Set(allStudyItems.map(i => i.unit))]
    return unitIds.find(id => {
      const level = getUnitMastery(id).level
      return level !== 'solid' && level !== 'mastered'
    }) ?? unitIds[unitIds.length - 1]
  })

  // IDs of conversations the user has already been shown a "newly unlocked" nudge for.
  const seenUnlockIds = ref<string[]>([])

  // A conversation unlocks when ≥70% of its requiredItems have been rated good or easy.
  function isConversationUnlocked(conv: Conversation): boolean {
    if (!conv.requiredItems.length) return true
    const goodOrEasy = conv.requiredItems.filter(id => {
      const p = itemProgress.value[id]
      return p && (p.lastRating === 'good' || p.lastRating === 'easy')
    })
    return goodOrEasy.length / conv.requiredItems.length >= 0.7
  }

  function markConversationSeen(id: string): void {
    if (!seenUnlockIds.value.includes(id)) {
      seenUnlockIds.value.push(id)
    }
  }

  function resetAll(): void {
    itemProgress.value = {}
    seenUnlockIds.value = []
  }

  return {
    itemProgress,
    reviewedIds,
    dueIds,
    totalLearned,
    recordReview,
    getProgress,
    isNew,
    getUnitMastery,
    readyToAdvance,
    currentUnitId,
    seenUnlockIds,
    isConversationUnlocked,
    markConversationSeen,
    resetAll,
  }
}, {
  persist: true,
})
