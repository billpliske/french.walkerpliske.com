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
  <div class="speaking-card">

    <!-- Prompt: show English, ask user to say the French -->
    <div class="prompt-section">
      <p class="prompt-label">Say this in French:</p>
      <p class="prompt-text">{{ props.item.english }}</p>
    </div>

    <div class="speaking-instruction">
      <span class="mic-icon">🎙</span>
      <span>Speak out loud — then tap Reveal</span>
    </div>

    <!-- Reveal button -->
    <button v-if="!revealed" class="reveal-btn" @click="reveal">
      Reveal Answer
    </button>

    <!-- Answer revealed -->
    <transition name="fade">
      <div v-if="revealed" class="answer-section">
        <div class="divider" />
        <div class="french-row">
          <p class="french-text">{{ props.item.french }}</p>
          <AudioButton :text="props.item.french" size="lg" />
        </div>
        <p v-if="props.item.hint" class="hint-text">{{ props.item.hint }}</p>
        <p class="check-prompt">How close were you?</p>
        <RatingButtons @rate="handleRate" />
      </div>
    </transition>

  </div>
</template>

<style scoped>
.speaking-card {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 2rem 1.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-height: 300px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.25);
}

.prompt-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
  margin: 0 0 0.5rem;
}

.prompt-text {
  font-size: 1.8rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.2;
}

.speaking-instruction {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--color-text-muted);
  background: var(--color-surface-raised);
  border-radius: 8px;
  padding: 0.75rem 1rem;
}

.mic-icon { font-size: 1.2rem; }

.reveal-btn {
  background: var(--color-accent);
  border: none;
  color: #fff;
  border-radius: 10px;
  padding: 0.9rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s;
}

.reveal-btn:active { opacity: 0.8; }

.divider {
  height: 1px;
  background: var(--color-border);
  margin: 0.25rem 0;
}

.french-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.french-text {
  font-size: 1.8rem;
  font-weight: 600;
  color: var(--color-accent);
  margin: 0;
  flex: 1;
}

.hint-text {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  font-style: italic;
  margin: 0;
  border-left: 3px solid var(--color-accent);
  padding-left: 0.75rem;
}

.check-prompt {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  margin: 0.25rem 0 0;
}

.fade-enter-active { transition: opacity 0.2s; }
.fade-enter-from  { opacity: 0; }
</style>
