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
