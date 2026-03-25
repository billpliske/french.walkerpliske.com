<script setup lang="ts">
import { ref } from 'vue'
import type { GrammarCard } from '../data/types'

defineProps<{
  card: GrammarCard
  expanded?: boolean
}>()
</script>

<template>
  <div class="grammar-card" :class="{ 'grammar-card--expanded': expanded }">

    <div class="card-header">
      <h2 class="card-title">{{ card.title }}</h2>
    </div>

    <p class="card-explanation">{{ card.explanation }}</p>

    <div v-if="card.pattern" class="pattern-block">
      <span class="pattern-label">Pattern</span>
      <span class="pattern-text">{{ card.pattern }}</span>
    </div>

    <div class="examples-section">
      <p class="examples-label">Examples</p>
      <div class="examples-list">
        <div v-for="(ex, i) in card.examples" :key="i" class="example-row">
          <p class="ex-french">{{ ex.french }}</p>
          <p class="ex-english">{{ ex.english }}</p>
        </div>
      </div>
    </div>

    <div v-if="card.tips?.length" class="tips-section">
      <p class="tips-label">Tips</p>
      <ul class="tips-list">
        <li v-for="(tip, i) in card.tips" :key="i" class="tip-item">{{ tip }}</li>
      </ul>
    </div>

  </div>
</template>

<style scoped>
.grammar-card {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  box-shadow: 0 2px 12px rgba(0,0,0,0.2);
}

.card-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.3;
}

.card-explanation {
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: 0;
}

.pattern-block {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  background: var(--color-surface-raised);
  border-left: 3px solid var(--color-accent);
  border-radius: 0 8px 8px 0;
  padding: 0.6rem 0.85rem;
}

.pattern-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-accent);
  font-weight: 600;
  flex-shrink: 0;
}

.pattern-text {
  font-size: 0.95rem;
  color: var(--color-text-primary);
  font-style: italic;
}

.examples-label,
.tips-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
  margin: 0 0 0.6rem;
}

.examples-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.example-row {
  border-left: 2px solid var(--color-border);
  padding-left: 0.85rem;
}

.ex-french {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 2px;
}

.ex-english {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  font-style: italic;
  margin: 0;
}

.tips-section { display: flex; flex-direction: column; }

.tips-list {
  margin: 0;
  padding-left: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tip-item {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
}
</style>
