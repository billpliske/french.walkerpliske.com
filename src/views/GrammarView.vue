<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { grammarCards } from '../data'
import { units } from '../data'
import GrammarCardDisplay from '../components/GrammarCardDisplay.vue'

const router = useRouter()

// Which card is open (null = list view, string = card id)
const openCardId = ref<string | null>(null)

const openCard = computed(() =>
  openCardId.value ? grammarCards.find(c => c.id === openCardId.value) ?? null : null
)

// Group cards by unit
const cardsByUnit = computed(() => {
  return units
    .map(unit => ({
      unit,
      cards: grammarCards.filter(c => c.unit === unit.id),
    }))
    .filter(group => group.cards.length > 0)
})

function open(id: string): void {
  openCardId.value = id
}

function back(): void {
  openCardId.value = null
}
</script>

<template>
  <div class="grammar-view">

    <!-- ── Detail: single grammar card ── -->
    <template v-if="openCard">
      <div class="top-bar">
        <button class="back-btn" @click="back">← Back</button>
      </div>
      <GrammarCardDisplay :card="openCard" :expanded="true" />
    </template>

    <!-- ── List: all grammar cards grouped by unit ── -->
    <template v-else>
      <div class="view-header">
        <h1 class="view-title">Grammar Reference</h1>
        <p class="view-sub">Tap any rule to read the full lesson.</p>
      </div>

      <div v-for="group in cardsByUnit" :key="group.unit.id" class="unit-group">
        <p class="unit-label">{{ group.unit.title }}</p>

        <button
          v-for="card in group.cards"
          :key="card.id"
          class="card-row"
          @click="open(card.id)"
        >
          <div class="card-row-text">
            <span class="card-row-title">{{ card.title }}</span>
            <span v-if="card.pattern" class="card-row-pattern">{{ card.pattern }}</span>
          </div>
          <span class="card-row-arrow">›</span>
        </button>
      </div>

      <!-- Coming soon section -->
      <div class="coming-soon">
        <p class="coming-label">Coming in future units</p>
        <div class="coming-list">
          <div class="coming-item">
            <span class="coming-icon">📅</span>
            <div>
              <p class="coming-title">Regular -er Verbs</p>
              <p class="coming-desc">parler, habiter, travailler — 80% of all French verbs</p>
            </div>
          </div>
          <div class="coming-item">
            <span class="coming-icon">📅</span>
            <div>
              <p class="coming-title">Passé Composé</p>
              <p class="coming-desc">The most important next step — how to talk about the past</p>
            </div>
          </div>
          <div class="coming-item">
            <span class="coming-icon">📅</span>
            <div>
              <p class="coming-title">Reflexive Verbs</p>
              <p class="coming-desc">s'appeler, se lever — daily routine conversation</p>
            </div>
          </div>
          <div class="coming-item">
            <span class="coming-icon">📅</span>
            <div>
              <p class="coming-title">Articles (le, la, un, une)</p>
              <p class="coming-desc">The building block of every French noun phrase</p>
            </div>
          </div>
        </div>
      </div>

    </template>

  </div>
</template>

<style scoped>
.grammar-view {
  padding: 1.25rem 1rem 6rem;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.top-bar {
  display: flex;
  align-items: center;
}

.back-btn {
  background: none;
  border: none;
  font-size: 0.95rem;
  color: var(--color-accent);
  cursor: pointer;
  padding: 0.25rem;
}

.view-header {
  padding-top: 0.25rem;
}

.view-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 0.25rem;
}

.view-sub {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin: 0;
}

/* Unit groups */
.unit-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.unit-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
  margin: 0;
  padding-left: 0.25rem;
}

.card-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--color-surface);
  border: none;
  border-radius: 12px;
  padding: 1rem;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s;
  box-shadow: 0 1px 4px rgba(0,0,0,0.15);
}

.card-row:active { background: var(--color-surface-raised); }

.card-row-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.card-row-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.card-row-pattern {
  font-size: 0.78rem;
  color: var(--color-text-muted);
  font-style: italic;
}

.card-row-arrow {
  font-size: 1.4rem;
  color: var(--color-text-muted);
}

/* Coming soon */
.coming-soon {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  border-top: 1px solid var(--color-border);
  padding-top: 1.25rem;
}

.coming-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
  margin: 0;
  padding-left: 0.25rem;
}

.coming-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.coming-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  background: var(--color-surface);
  border-radius: 10px;
  padding: 0.85rem;
  opacity: 0.6;
}

.coming-icon { font-size: 1.1rem; flex-shrink: 0; margin-top: 1px; }

.coming-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 2px;
}

.coming-desc {
  font-size: 0.78rem;
  color: var(--color-text-muted);
  margin: 0;
}
</style>
