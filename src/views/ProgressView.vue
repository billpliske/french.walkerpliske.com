<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProgressStore } from '../stores/progress'
import { useSpacedRepetition } from '../composables/useSpacedRepetition'
import { units, allStudyItems } from '../data'

const router = useRouter()
const progressStore = useProgressStore()
const sr = useSpacedRepetition()

// Per-unit stats
const unitStats = computed(() =>
  units.map(unit => {
    const unitItems = allStudyItems.filter(i => i.unit === unit.id)
    const learned = unitItems.filter(i => !progressStore.isNew(i.id)).length
    const pct = unitItems.length > 0
      ? Math.round((learned / unitItems.length) * 100)
      : 0
    return { unit, total: unitItems.length, learned, pct }
  })
)

const totalItems = allStudyItems.length
const totalLearned = progressStore.totalLearned
const overallPct = sr.overallProgress.value

// Rating distribution
const ratings = computed(() => {
  const counts = { again: 0, hard: 0, good: 0, easy: 0 }
  Object.values(progressStore.itemProgress).forEach(p => {
    counts[p.lastRating]++
  })
  return counts
})
</script>

<template>
  <div class="progress-view">

    <div class="top-bar">
      <button class="back-btn" @click="router.push('/')">← Home</button>
      <p class="view-title">Progress</p>
    </div>

    <!-- Overall summary -->
    <section class="summary-card">
      <div class="summary-main">
        <span class="big-pct">{{ overallPct }}%</span>
        <span class="summary-label">of all content studied</span>
      </div>
      <div class="summary-bar-wrap">
        <div class="summary-bar-fill" :style="{ width: `${overallPct}%` }" />
      </div>
      <p class="summary-detail">{{ totalLearned }} of {{ totalItems }} items learned</p>
    </section>

    <!-- Rating breakdown -->
    <section class="ratings-section" v-if="totalLearned > 0">
      <p class="section-label">Last Ratings</p>
      <div class="rating-row">
        <div class="rating-stat rating-stat--again">
          <span class="rs-num">{{ ratings.again }}</span>
          <span class="rs-label">Again</span>
        </div>
        <div class="rating-stat rating-stat--hard">
          <span class="rs-num">{{ ratings.hard }}</span>
          <span class="rs-label">Hard</span>
        </div>
        <div class="rating-stat rating-stat--good">
          <span class="rs-num">{{ ratings.good }}</span>
          <span class="rs-label">Good</span>
        </div>
        <div class="rating-stat rating-stat--easy">
          <span class="rs-num">{{ ratings.easy }}</span>
          <span class="rs-label">Easy</span>
        </div>
      </div>
    </section>

    <!-- Per-unit breakdown -->
    <section class="units-section">
      <p class="section-label">Units</p>
      <div
        v-for="stat in unitStats"
        :key="stat.unit.id"
        class="unit-row"
      >
        <div class="unit-info">
          <p class="unit-title">{{ stat.unit.title }}</p>
          <p class="unit-detail">{{ stat.learned }} / {{ stat.total }} items</p>
        </div>
        <div class="unit-bar-wrap">
          <div class="unit-bar-fill" :style="{ width: `${stat.pct}%` }" />
        </div>
        <span class="unit-pct">{{ stat.pct }}%</span>
      </div>
    </section>

    <!-- Reset button (last resort) -->
    <section class="danger-zone">
      <button
        class="reset-btn"
        @click="progressStore.resetAll()"
      >
        Reset All Progress
      </button>
      <p class="reset-warning">This clears all review history and cannot be undone.</p>
    </section>

  </div>
</template>

<style scoped>
.progress-view {
  padding: 1rem 1rem 6rem;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.top-bar {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.back-btn {
  background: none;
  border: none;
  font-size: 0.95rem;
  color: var(--color-accent);
  cursor: pointer;
  padding: 0.25rem;
}

.view-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
}

/* Summary */
.summary-card {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  box-shadow: 0 2px 12px rgba(0,0,0,0.25);
}

.summary-main {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}

.big-pct {
  font-size: 3rem;
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1;
}

.summary-label {
  font-size: 0.95rem;
  color: var(--color-text-muted);
}

.summary-bar-wrap {
  height: 8px;
  background: var(--color-border);
  border-radius: 4px;
  overflow: hidden;
}

.summary-bar-fill {
  height: 100%;
  background: var(--color-accent);
  border-radius: 4px;
  transition: width 0.4s;
  min-width: 4px;
}

.summary-detail {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  margin: 0;
}

/* Ratings */
.ratings-section { display: flex; flex-direction: column; gap: 0.75rem; }

.section-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
  margin: 0;
}

.rating-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
}

.rating-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.75rem 0.5rem;
  border-radius: 10px;
  gap: 0.25rem;
}

.rs-num { font-size: 1.5rem; font-weight: 700; color: #fff; }
.rs-label { font-size: 0.7rem; color: rgba(255,255,255,0.85); }

.rating-stat--again { background: #ef4444; }
.rating-stat--hard  { background: #f97316; }
.rating-stat--good  { background: #22c55e; }
.rating-stat--easy  { background: #3b82f6; }

/* Units */
.units-section { display: flex; flex-direction: column; gap: 0.6rem; }

.unit-row {
  background: var(--color-surface);
  border-radius: 10px;
  padding: 0.85rem 1rem;
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.12);
}

.unit-info { display: flex; flex-direction: column; gap: 2px; }

.unit-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
}

.unit-detail {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin: 0;
}

.unit-bar-wrap {
  width: 80px;
  height: 6px;
  background: var(--color-border);
  border-radius: 3px;
  overflow: hidden;
}

.unit-bar-fill {
  height: 100%;
  background: var(--color-accent);
  border-radius: 3px;
  min-width: 2px;
  transition: width 0.3s;
}

.unit-pct {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  min-width: 36px;
  text-align: right;
}

/* Reset */
.danger-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.5rem;
}

.reset-btn {
  background: none;
  border: 1px solid #ef4444;
  color: #ef4444;
  border-radius: 8px;
  padding: 0.65rem 1.25rem;
  font-size: 0.9rem;
  cursor: pointer;
}

.reset-warning {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin: 0;
  text-align: center;
}
</style>
