<script setup lang="ts">
import { ref } from 'vue'
import type { StudyItem } from '../data/types'
import type { Rating } from '../stores/progress'
import AudioButton from './AudioButton.vue'
import RatingButtons from './RatingButtons.vue'

const props = defineProps<{
  item: StudyItem
}>()

const emit = defineEmits<{
  rate: [rating: Rating]
}>()

const revealed = ref(false)

function reveal(): void {
  revealed.value = true
}

function handleRate(rating: Rating): void {
  revealed.value = false
  emit('rate', rating)
}
</script>

<template>
  <div class="study-card">

    <!-- Card front: French text + audio -->
    <div class="card-front">
      <p class="card-type-label">{{ props.item.type === 'cognate' ? 'Cognate' : 'French' }}</p>
      <div class="french-row">
        <p class="french-text">{{ props.item.french }}</p>
        <AudioButton :text="props.item.french" size="lg" />
      </div>
    </div>

    <!-- Reveal button (shown before flip) -->
    <button v-if="!revealed" class="reveal-btn" @click="reveal">
      Tap to Reveal
    </button>

    <!-- Card back: English + hint + rating -->
    <transition name="fade">
      <div v-if="revealed" class="card-back">
        <div class="divider" />
        <p class="english-text">{{ props.item.english }}</p>
        <p v-if="props.item.hint" class="hint-text">{{ props.item.hint }}</p>
        <RatingButtons @rate="handleRate" />
      </div>
    </transition>

  </div>
</template>

<style scoped>
.study-card {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 2rem 1.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-height: 280px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.25);
}

.card-type-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
  margin: 0 0 0.5rem;
}

.card-front {
  flex: 1;
}

.french-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.french-text {
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.2;
  flex: 1;
}

.reveal-btn {
  background: none;
  border: 2px solid var(--color-border);
  color: var(--color-text-muted);
  border-radius: 10px;
  padding: 0.85rem;
  font-size: 1rem;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
  width: 100%;
}

.reveal-btn:hover,
.reveal-btn:active {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.divider {
  height: 1px;
  background: var(--color-border);
  margin: 0.5rem 0;
}

.english-text {
  font-size: 1.4rem;
  color: var(--color-text-primary);
  margin: 0;
}

.hint-text {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  font-style: italic;
  margin: 0;
  border-left: 3px solid var(--color-accent);
  padding-left: 0.75rem;
}

.fade-enter-active { transition: opacity 0.2s; }
.fade-enter-from  { opacity: 0; }
</style>
