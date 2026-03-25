import { defineStore } from 'pinia'
import { ref } from 'vue'

// How many NEW items to introduce per session (not reviews).
export const NEW_ITEMS_PER_SESSION = 5

export const useSessionStore = defineStore('session', () => {
  // The queue of item IDs for the current active session.
  const queue = ref<string[]>([])

  // Index into the queue — which card we're on right now.
  const currentIndex = ref(0)

  // The unit the user was last studying (to resume in the same place).
  const lastUnitId = ref<string>('unit-1')

  // When the last session was completed (Unix timestamp ms).
  const lastSessionDate = ref<number | null>(null)

  // Whether a session is currently in progress.
  const sessionActive = ref(false)

  // Start a session with a given list of item IDs.
  function startSession(itemIds: string[]): void {
    queue.value = itemIds
    currentIndex.value = 0
    sessionActive.value = true
  }

  // Advance to the next card.
  function advance(): void {
    currentIndex.value++
  }

  // Mark the session as complete.
  function completeSession(): void {
    sessionActive.value = false
    lastSessionDate.value = Date.now()
    queue.value = []
    currentIndex.value = 0
  }

  // The ID of the current card.
  function currentItemId(): string | null {
    return queue.value[currentIndex.value] ?? null
  }

  // Whether the session has no more cards.
  function isFinished(): boolean {
    return currentIndex.value >= queue.value.length
  }

  // How many cards are left (including current).
  function remaining(): number {
    return Math.max(0, queue.value.length - currentIndex.value)
  }

  // Total cards in this session.
  function total(): number {
    return queue.value.length
  }

  return {
    queue,
    currentIndex,
    lastUnitId,
    lastSessionDate,
    sessionActive,
    startSession,
    advance,
    completeSession,
    currentItemId,
    isFinished,
    remaining,
    total,
  }
}, {
  persist: true,
})
