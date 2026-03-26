# French Learning App - Development Plan

**NOTE: This project is now using OpenSpec for spec-driven development.**
- View the change proposal: `openspec show initial-build`
- View tasks: See `openspec/changes/initial-build/tasks.md`
- View specs: `openspec/changes/initial-build/specs/*/spec.md`

The content below is kept for reference, but the source of truth is now in `openspec/`.

## Project Overview
A Vue 3 web app to supplement French 101 learning with:
- User-created topics and content
- Audio pronunciation (text-to-speech)
- Interactive practice exercises
- Focus on listening comprehension and speaking practice

## Tech Stack
- Vue 3 with Composition API
- Vite (build tool)
- AWS Amplify Gen 2 (for hosting)
- Pinia (state management with persistence)
- LocalStorage for data persistence (no backend database needed)
- Web Speech API for French text-to-speech
- TypeScript
- Simple CSS for styling

## Reference Projects
- `CODE/billpliske.com` - Vue 3 + Amplify Gen 2 with auth/database
- `CODE/art-pricing-calculator` - Vue 3 + Amplify Gen 2 with complex backend
- `CODE/todo.billpliske.com` - Vue 3 + Amplify Gen 2 example

**Note:** This app will be simpler than these projects - no auth, no database, just hosting + localStorage.

## Tasks

### Phase 1: Project Setup
- [ ] Initialize Vite + Vue 3 + TypeScript project
- [ ] Install dependencies (Vue Router, Pinia, aws-amplify, etc.)
- [ ] Set up Amplify Gen 2 backend (minimal setup for hosting only)
- [ ] Configure amplify.yml for deployment
- [ ] Set up basic project structure (components, views, stores, utils)
- [ ] Create App layout with simple navigation
- [ ] Set up Pinia store with localStorage persistence
- [ ] Create localStorage utilities for data persistence

### Phase 2: Topic Management
- [ ] Create data model for topics (notes, vocabulary, sentences)
- [ ] Build Topics List view - display all topics
- [ ] Add "Create New Topic" functionality
- [ ] Build Topic Detail view - view/edit single topic
- [ ] Add ability to edit topic name and notes
- [ ] Add ability to delete topics

### Phase 3: Content Entry (Vocabulary & Sentences)
- [ ] Create vocabulary entry form (French word, English translation, example sentence)
- [ ] Display vocabulary list for a topic
- [ ] Add edit/delete for vocabulary items
- [ ] Create sentence entry form (French sentence, English translation)
- [ ] Display sentences list for a topic
- [ ] Add edit/delete for sentences

### Phase 4: Audio/Speech Integration
- [ ] Implement Web Speech API wrapper for French TTS
- [ ] Add "play audio" button for vocabulary words
- [ ] Add "play audio" button for sentences
- [ ] Implement speed control (slow 0.75x, normal 1x)
- [ ] Test pronunciation accuracy with French text

### Phase 5: Practice Modes
- [ ] Create Practice Mode selector (vocabulary, listening, speaking)
- [ ] Build Vocabulary Flashcards:
  - Show French word with audio button
  - Flip to reveal English translation
  - Navigate through all vocabulary in topic
- [ ] Build Listening Practice:
  - Play audio of vocabulary/sentence
  - User selects correct translation from multiple choice
- [ ] Build Speaking Practice:
  - Display French text
  - Play audio for user to listen
  - User practices speaking out loud

### Phase 6: Polish & UX
- [ ] Add responsive design for mobile/tablet
- [ ] Improve visual design and styling
- [ ] Add helpful instructions/tooltips
- [ ] Test across different browsers
- [ ] Add keyboard shortcuts for practice modes

### Phase 7: Deployment
- [ ] Test local build with `npm run build`
- [ ] Deploy to Amplify hosting
- [ ] Configure custom domain (if needed)
- [ ] Test deployed app

## Example Data Structure
```javascript
{
  topics: [
    {
      id: "1",
      name: "Tu vs Vous (Formal vs Informal)",
      notes: "tu is used for a friend, child, relative, or animal. vous is used for an adult you don't know.",
      vocabulary: [
        {
          id: "v1",
          french: "tu",
          english: "you (informal singular)",
          example: "Tu es mon ami"
        },
        {
          id: "v2",
          french: "vous",
          english: "you (formal or plural)",
          example: "Vous êtes le professeur"
        }
      ],
      sentences: [
        {
          id: "s1",
          french: "Tu es mon ami",
          english: "You are my friend"
        },
        {
          id: "s2",
          french: "Vous êtes le professeur",
          english: "You are the teacher"
        }
      ]
    }
  ]
}
```

## Review Section
(Will be added after implementation)

---

# Guided Progression & Help System

## Goal
Surface the right activity at the right time: unlock conversations based on whether the user actually knows the words inside them, suggest Speaking Drills once there's a real queue to work from, hint at Grammar when it's relevant, and add a simple help modal.

## Implementation Plan

### Step 1 — Add `requiredItems` to Conversation type & data
- Add `requiredItems: string[]` to the `Conversation` interface in `src/data/types.ts`
- Populate each conversation with the specific vocab IDs the user needs to know:
  - `conv-meeting-someone` (Unit 1): `v-bonjour`, `v-je-mappelle`, `v-enchante`, `v-cava-response`, `v-merci`, `v-au-revoir`, `v-a-bientot`, `v-merci-beaucoup`, `v-non`, `v-je-suis`, `v-vous-etes`
  - `conv-qui-est-ce` (Unit 3): `v-non`, `v-cava-question`, `v-je-regrette`, `v-je-suis`, `v-comprendre`, `v-ecoutez`, `v-etudiant`, `v-voila`
  - `conv-cafe` (Unit 8): `v-bonjour`, `v-svp-formal`, `v-merci-beaucoup`, `v-bonne-journee`, `v-je-voudrais`, `v-le-cafe`, `v-le-croissant`, `v-l-addition`
  - `conv-directions` (Unit 7): `v-excusez-moi`, `v-svp-formal`, `v-merci-beaucoup`, `v-ou-est`, `v-la-gare`, `v-tout-droit`, `v-a-gauche`

### Step 2 — Add unlock logic to progress store
- Add `isConversationUnlocked(conv: Conversation): boolean` to `src/stores/progress.ts`
- Logic: ≥70% of `requiredItems` must have `lastRating` of 'good' or 'easy'
- Add `newlyUnlockedConversationId` ref + `markConversationSeen(id)` to track first-time unlocks for the nudge banner

### Step 3 — Update HomeView: conversations
- Lock state: grayed out button, lock icon, text like "Learn more Unit 1 phrases to unlock"
- Unlocked: normal button (existing style)
- Nudge card: when a conversation just unlocked (not yet seen), show a highlighted card above the conversations list: "Ready to try 'Meeting Someone New'?"

### Step 4 — Update HomeView: Speaking Drills hint
- If `totalLearned < 10`: show subtitle "Come back after a few sessions" (still tappable, not hard-blocked)
- If `totalLearned >= 10`: normal subtitle (existing)

### Step 5 — Update HomeView: Grammar tip
- Check if current unit has grammar cards in `src/data/grammar.ts`
- If yes, show a small tip line below the Current Unit card: "There's a grammar note for this unit — check the Grammar tab"

### Step 6 — Help modal
- Add a `?` icon button to the home page header (right side, replacing or alongside the % text)
- Clicking it opens a simple modal overlay with:
  - Start here: do your daily cards
  - Speaking Drills: unlocks after a few sessions
  - Conversations: unlock as you learn phrases
  - Grammar: reference tab, always available
  - Progress: track your mastery per unit
- Close button at top or tap-outside to dismiss

## Tasks
- [ ] Step 1: Add `requiredItems` field to Conversation type and populate all 4 conversations
- [ ] Step 2: Add `isConversationUnlocked` and unlock tracking to progress store
- [ ] Step 3: Locked/unlocked conversation UI + nudge card on HomeView
- [ ] Step 4: Speaking Drills hint text based on total items learned
- [ ] Step 5: Grammar tip on HomeView when current unit has grammar cards
- [ ] Step 6: Help `?` button and modal on HomeView
