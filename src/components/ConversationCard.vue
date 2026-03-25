<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Conversation } from '../data/types'
import AudioButton from './AudioButton.vue'

const props = defineProps<{
  conversation: Conversation
}>()

const emit = defineEmits<{
  done: []
}>()

// Which line we're on (0-indexed). -1 = show intro screen.
const currentLine = ref(-1)
// For YOUR lines: hide the French until you've attempted it out loud
const revealed = ref(false)

const line = computed(() => props.conversation.lines[currentLine.value] ?? null)
const isIntro = computed(() => currentLine.value === -1)
const isLast = computed(() => currentLine.value === props.conversation.lines.length - 1)
const isYourLine = computed(() => line.value?.role === 'user')

// Reset revealed state whenever the line changes
watch(currentLine, () => { revealed.value = false })

function start(): void {
  currentLine.value = 0
}

function reveal(): void {
  revealed.value = true
}

function next(): void {
  if (isLast.value) {
    emit('done')
  } else {
    currentLine.value++
  }
}
</script>

<template>
  <div class="conv-card">

    <!-- Intro screen -->
    <div v-if="isIntro" class="intro">
      <p class="conv-title">{{ props.conversation.title }}</p>
      <p class="conv-scenario">{{ props.conversation.scenario }}</p>
      <p class="your-role"><strong>Your role:</strong> {{ props.conversation.userRole }}</p>

      <div class="how-it-works">
        <p>👂 <strong>Their lines:</strong> listen and read</p>
        <p>🎙 <strong>Your lines:</strong> say it in French, then reveal</p>
      </div>

      <button class="start-btn" @click="start">Start Conversation</button>
    </div>

    <!-- Dialogue line -->
    <div v-else-if="line" class="line-view">
      <div class="progress-bar-wrap">
        <div
          class="progress-bar-fill"
          :style="{ width: `${((currentLine + 1) / props.conversation.lines.length) * 100}%` }"
        />
      </div>

      <!-- Speaker label -->
      <p class="speaker-label" :class="{ 'speaker-you': isYourLine }">
        {{ line.speaker }}
        <span v-if="isYourLine" class="you-badge">YOUR LINE</span>
      </p>

      <!-- ── OTHER person's line: show French + audio + English ── -->
      <template v-if="!isYourLine">
        <div class="french-row">
          <p class="french-line">{{ line.french }}</p>
          <AudioButton :text="line.french" size="md" />
        </div>
        <p class="english-line">{{ line.english }}</p>
        <button class="next-btn" @click="next">
          {{ isLast ? 'Finish' : 'Next →' }}
        </button>
      </template>

      <!-- ── YOUR line: English first → speak → reveal French + audio ── -->
      <template v-else>
        <div class="your-prompt">
          <p class="prompt-label">How would you say this in French?</p>
          <p class="prompt-english">{{ line.english }}</p>
        </div>

        <div class="speak-instruction">
          <span>🎙</span>
          <span>Say it out loud, then tap Reveal</span>
        </div>

        <button v-if="!revealed" class="reveal-btn" @click="reveal">
          Reveal French
        </button>

        <template v-if="revealed">
          <div class="french-row">
            <p class="french-line french-answer">{{ line.french }}</p>
            <AudioButton :text="line.french" size="md" />
          </div>
          <button class="next-btn" @click="next">
            {{ isLast ? 'Finish' : 'Next →' }}
          </button>
        </template>
      </template>
    </div>

  </div>
</template>

<style scoped>
.conv-card {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-height: 320px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.25);
}

/* ── Intro ── */
.intro { display: flex; flex-direction: column; gap: 1rem; }

.conv-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
}

.conv-scenario {
  font-size: 1rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
  margin: 0;
}

.your-role {
  font-size: 0.95rem;
  color: var(--color-text-primary);
  margin: 0;
  background: var(--color-surface-raised);
  padding: 0.6rem 0.85rem;
  border-radius: 8px;
}

.how-it-works {
  background: var(--color-surface-raised);
  border-radius: 8px;
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.9rem;
  color: var(--color-text-secondary);
}

.start-btn {
  background: var(--color-accent);
  border: none;
  color: #fff;
  border-radius: 10px;
  padding: 0.9rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: auto;
}

/* ── Dialogue line ── */
.line-view { display: flex; flex-direction: column; gap: 0.75rem; }

.progress-bar-wrap {
  height: 4px;
  background: var(--color-border);
  border-radius: 2px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: var(--color-accent);
  transition: width 0.3s;
}

.speaker-label {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.speaker-you { color: var(--color-accent); }

.you-badge {
  background: var(--color-accent);
  color: #fff;
  font-size: 0.65rem;
  padding: 1px 5px;
  border-radius: 4px;
}

.french-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.french-line {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
  flex: 1;
  line-height: 1.3;
}

.english-line {
  font-size: 1rem;
  color: var(--color-text-secondary);
  font-style: italic;
  margin: 0;
}

.your-prompt {
  background: var(--color-surface-raised);
  border-radius: 10px;
  padding: 1rem;
}

.prompt-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin: 0 0 0.4rem;
}

.prompt-english {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.3;
}

.speak-instruction {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.reveal-btn {
  background: var(--color-accent);
  border: none;
  color: #fff;
  border-radius: 10px;
  padding: 0.85rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: auto;
}

.french-answer {
  color: var(--color-accent);
}

.next-btn {
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  border-radius: 10px;
  padding: 0.85rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: auto;
  transition: background 0.15s;
}

.next-btn:active { background: var(--color-border); }
</style>
