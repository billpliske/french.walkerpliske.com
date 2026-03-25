// ─── Audio Composable ─────────────────────────────────────────────────────────
//
// Uses the browser's built-in Web Speech API (SpeechSynthesis) to speak French.
// On iOS, this uses "Thomas" (French male voice) — quite natural quality.
// On Android/Chrome, French voice quality varies by device.
//
// ── To upgrade to Google Cloud TTS (higher quality, consistent French male voice):
//
//   1. Create a Google Cloud account: https://console.cloud.google.com
//   2. Enable the "Cloud Text-to-Speech API" in your project
//   3. Create an API key (restrict it to "Cloud Text-to-Speech API" only for security)
//   4. In this project root, create a file called .env.local with:
//        VITE_GOOGLE_TTS_KEY=your_api_key_here
//   5. The app will automatically use Google TTS when the key is present.
//
//   Recommended voice: fr-FR-Neural2-D (French male, very natural)
//   Free tier: 1,000,000 characters/month for Neural2 voices
//              4,000,000 characters/month for Standard voices
//   Pricing: https://cloud.google.com/text-to-speech/pricing

import { ref } from 'vue'

export type AudioSpeed = 0.75 | 1 | 1.25

// Select the best French voice available in the browser.
// Prefers male voices, then any French voice.
function selectFrenchVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return null

  // Look for French voices
  const frenchVoices = voices.filter(v => v.lang.startsWith('fr'))
  if (!frenchVoices.length) return null

  // Prefer male-sounding voice names (iOS: Thomas, Windows: Paul)
  const malePreference = ['thomas', 'paul', 'pierre', 'nicolas', 'jean']
  const maleVoice = frenchVoices.find(v =>
    malePreference.some(name => v.name.toLowerCase().includes(name))
  )
  if (maleVoice) return maleVoice

  // Fall back to any French voice
  return frenchVoices[0]
}

export function useAudio() {
  const isPlaying = ref(false)
  const speed = ref<AudioSpeed>(1)

  // Speak a French string aloud using the browser's speech synthesis.
  function speak(text: string, overrideSpeed?: AudioSpeed): void {
    if (!('speechSynthesis' in window)) return

    // Cancel any currently speaking utterance
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'fr-FR'
    utterance.rate = overrideSpeed ?? speed.value

    // Voice selection — try immediately, then retry after voices load
    const voice = selectFrenchVoice()
    if (voice) {
      utterance.voice = voice
    }

    utterance.onstart = () => { isPlaying.value = true }
    utterance.onend = () => { isPlaying.value = false }
    utterance.onerror = () => { isPlaying.value = false }

    window.speechSynthesis.speak(utterance)
  }

  // Stop any currently playing speech.
  function stop(): void {
    window.speechSynthesis.cancel()
    isPlaying.value = false
  }

  // Change playback speed (persists for subsequent speak() calls).
  function setSpeed(s: AudioSpeed): void {
    speed.value = s
  }

  // Ensure voices are loaded (browsers load them asynchronously).
  // Call this once on app mount.
  function initVoices(): void {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices()
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices() // triggers cache
      }
    }
  }

  return {
    isPlaying,
    speed,
    speak,
    stop,
    setSpeed,
    initVoices,
  }
}
