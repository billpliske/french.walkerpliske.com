import { computed } from 'vue'
import { useProgressStore } from '../stores/progress'
import { allStudyItems } from '../data'
import { NEW_ITEMS_PER_SESSION } from '../stores/session'

export function useSpacedRepetition() {
  const progressStore = useProgressStore()

  // Items due for review (already studied, due date has passed).
  const dueItems = computed(() => {
    const dueIds = new Set(progressStore.dueIds)
    return allStudyItems.filter(item => dueIds.has(item.id))
  })

  // Items never studied yet, ordered by unit (start from unit-1).
  const newItems = computed(() => {
    return allStudyItems.filter(item => progressStore.isNew(item.id))
  })

  // Build today's session queue:
  // 1. All due review items (must be done)
  // 2. Up to NEW_ITEMS_PER_SESSION new items
  function buildSessionQueue(): string[] {
    const due = dueItems.value.map(i => i.id)
    const fresh = newItems.value.slice(0, NEW_ITEMS_PER_SESSION).map(i => i.id)
    return [...due, ...fresh]
  }

  // How many items are due for review.
  const dueCount = computed(() => dueItems.value.length)

  // How many new items would be introduced today.
  const newCount = computed(() =>
    Math.min(newItems.value.length, NEW_ITEMS_PER_SESSION)
  )

  // Total items in today's session.
  const sessionSize = computed(() => dueCount.value + newCount.value)

  // How many total items are left to learn (never studied).
  const remainingNew = computed(() => newItems.value.length)

  // Percentage of all content studied at least once.
  const overallProgress = computed(() => {
    const total = allStudyItems.length
    if (total === 0) return 0
    return Math.round((progressStore.totalLearned / total) * 100)
  })

  return {
    dueItems,
    newItems,
    dueCount,
    newCount,
    sessionSize,
    remainingNew,
    overallProgress,
    buildSessionQueue,
  }
}
