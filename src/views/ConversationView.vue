<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { conversations } from '../data'
import ConversationCard from '../components/ConversationCard.vue'

const route = useRoute()
const router = useRouter()

const conversation = computed(() =>
  conversations.find(c => c.id === route.params.id) ?? null
)

function handleDone(): void {
  router.push('/')
}
</script>

<template>
  <div class="conv-view">

    <div class="top-bar">
      <button class="back-btn" @click="router.push('/')">✕</button>
      <p class="view-title">Conversation Practice</p>
    </div>

    <ConversationCard
      v-if="conversation"
      :conversation="conversation"
      @done="handleDone"
    />

    <div v-else class="not-found">
      <p>Conversation not found.</p>
      <button @click="router.push('/')">Go Home</button>
    </div>

  </div>
</template>

<style scoped>
.conv-view {
  padding: 1rem 1rem 2rem;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-height: 100dvh;
}

.top-bar {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.back-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 0.25rem;
}

.view-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
}

.not-found {
  text-align: center;
  color: var(--color-text-muted);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2rem;
}
</style>
