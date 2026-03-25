<script setup lang="ts">
import type { Rating } from '../stores/progress'

const emit = defineEmits<{
  rate: [rating: Rating]
}>()

const ratings: { value: Rating; label: string; desc: string }[] = [
  { value: 'again', label: 'Again',  desc: 'Right away' },
  { value: 'hard',  label: 'Hard',   desc: '2 days' },
  { value: 'good',  label: 'Good',   desc: '6 days' },
  { value: 'easy',  label: 'Easy',   desc: '12 days' },
]
</script>

<template>
  <div class="rating-row" role="group" aria-label="How well did you know it?">
    <p class="rating-label">How well did you know it?</p>
    <div class="rating-buttons">
      <button
        v-for="r in ratings"
        :key="r.value"
        class="rating-btn"
        :class="`rating-btn--${r.value}`"
        @click="emit('rate', r.value)"
      >
        <span class="btn-label">{{ r.label }}</span>
        <span class="btn-desc">{{ r.desc }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.rating-row {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 0 0;
}

.rating-label {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  margin: 0;
}

.rating-buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
  width: 100%;
}

.rating-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 56px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.1s, opacity 0.15s;
  padding: 0.4rem;
}

.rating-btn:active { transform: scale(0.95); }

.btn-label { font-size: 0.95rem; font-weight: 600; }
.btn-desc  { font-size: 0.7rem;  opacity: 0.8; margin-top: 2px; }

.rating-btn--again { background: #ef4444; color: #fff; }
.rating-btn--hard  { background: #f97316; color: #fff; }
.rating-btn--good  { background: #22c55e; color: #fff; }
.rating-btn--easy  { background: #3b82f6; color: #fff; }
</style>
