<script setup lang="ts">
import { useAudio } from '../composables/useAudio'

const props = defineProps<{
  text: string
  size?: 'sm' | 'md' | 'lg'
}>()

const { speak, isPlaying } = useAudio()
</script>

<template>
  <button
    class="audio-btn"
    :class="[`audio-btn--${props.size ?? 'md'}`, { playing: isPlaying }]"
    :aria-label="`Play: ${props.text}`"
    @click.stop="speak(props.text)"
  >
    <span v-if="isPlaying" class="icon">⏸</span>
    <span v-else class="icon">🔊</span>
  </button>
</template>

<style scoped>
.audio-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: var(--color-accent);
  color: #fff;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;
  flex-shrink: 0;
}

.audio-btn:active {
  transform: scale(0.93);
}

.audio-btn.playing {
  background: var(--color-accent-muted);
}

.audio-btn--sm  { width: 36px; height: 36px; font-size: 1rem; }
.audio-btn--md  { width: 48px; height: 48px; font-size: 1.2rem; }
.audio-btn--lg  { width: 60px; height: 60px; font-size: 1.5rem; }

.icon { line-height: 1; }
</style>
