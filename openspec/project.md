# Project Context

## Purpose
French 101 learning companion app that supplements textbook learning with audio pronunciation, listening comprehension, and interactive practice. Students can create custom topics based on classroom lessons, add vocabulary and grammar notes, and practice with multiple exercise modes.

## Tech Stack
### Frontend
- **Vue.js 3** - Frontend framework with Composition API
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Pinia** - State management with localStorage persistence plugin
- **Vue Router** - Client-side routing
- **Web Speech API** - French text-to-speech (browser native, no external API)

### Backend (AWS Amplify Gen 2)
- **Minimal setup** - Hosting only, no auth/database needed
- **AWS S3** - Static site hosting via Amplify
- **CloudFront** - CDN for fast global access

### Data Storage
- **LocalStorage** - All user data stored in browser
- **Pinia persisted state** - Automatic localStorage sync
- **No backend database** - Keeps app simple and cost-free

## Project Conventions

### Code Style
- **Formatting**: Prettier for consistent code formatting
- **TypeScript**: Strict type checking with vue-tsc
- **Naming**:
  - Components: PascalCase (e.g., `TopicCard.vue`, `AudioPlayer.vue`)
  - Composables: camelCase with `use` prefix (e.g., `useAudio.ts`, `useTopics.ts`)
  - Files: kebab-case for view files, PascalCase for components
- **Imports**: Path alias `@/` maps to `src/` directory
- **Simplicity**: Keep changes minimal and focused - avoid over-engineering

### Architecture Patterns
- **Frontend Architecture**:
  - Vue 3 Composition API for all components
  - Pinia stores for global state (topics, current practice session)
  - Composables for reusable logic (audio playback, practice mode logic)
  - Component organization: `/src/components/` for shared, `/src/views/` for pages

- **Data Flow**:
  - Pinia store → LocalStorage (automatic persistence)
  - All CRUD operations through Pinia actions
  - No backend API calls (everything local)

- **Audio Strategy**:
  - Web Speech API with `lang: 'fr-FR'`
  - Speed controls: 0.75x (slow), 1x (normal), 1.25x (fast)
  - No external TTS API needed

### Testing Strategy
- **Type Checking**: `npm run type-check` before builds
- **Manual Testing**: Test in multiple browsers (Chrome, Firefox, Safari)
- **Local Storage**: Test data persistence across browser sessions
- **Audio Testing**: Verify French pronunciation quality across browsers

### Git Workflow
- **Main Branch**: `main` (production-ready code)
- **Commit Frequency**: Commit after each completed feature/task
- **Workflow**: Make changes → Test locally → Commit → Deploy

## Domain Context
### French Learning Specifics
- **Topics**: User-created learning modules (e.g., "Greetings", "Tu vs Vous", "Numbers 0-59")
- **Vocabulary**: French-English word pairs with optional example sentences
- **Sentences**: Full French sentences with English translations for context
- **Grammar Notes**: Free-form text explaining rules (e.g., "tu is for friends, vous is formal")
- **Audio-First**: Every French word/sentence should be playable via TTS
- **Progressive Learning**: Students add content as they learn in class

### User Workflow
1. Create a new topic (e.g., "Les Salutations Formelles")
2. Add grammar notes explaining the concept
3. Add vocabulary words with translations
4. Add example sentences
5. Practice with different modes (flashcards, listening, speaking)
6. Repeat and reinforce learning

### Practice Modes
- **Vocabulary Flashcards**: Show French word → hear audio → reveal English
- **Listening Comprehension**: Hear French → select correct English translation
- **Speaking Practice**: See French text → hear audio → practice speaking aloud
- **Speed Training**: Adjust playback speed to build comprehension at natural pace

## Important Constraints
### Critical
- **Browser-Only**: No server-side logic, everything runs in browser
- **Privacy**: All data stays local, never sent to a server
- **Simplicity First**: Every feature should be as simple as possible
- **No Over-Engineering**: Don't add features beyond what's needed

### Technical
- **Browser Compatibility**: Must work in Chrome, Firefox, Safari (modern versions)
- **Audio API**: Web Speech API may have different voice quality per browser
- **LocalStorage Limits**: Keep data structures efficient (5-10MB browser limit)
- **No Authentication**: No user accounts, data is device-specific

### Pedagogical
- **Accuracy**: French text must be spelled correctly for TTS to work well
- **Scaffolding**: Practice modes should build from easy to challenging
- **Repetition**: Enable easy repetition of audio for pronunciation practice
- **Context**: Always provide English translations and context

## External Dependencies
### Browser APIs
- **Web Speech API**: `window.speechSynthesis` for text-to-speech
- **LocalStorage**: `window.localStorage` for data persistence

### Development Tools
- **Vite**: Fast dev server and build tool
- **Vue DevTools**: Browser extension for debugging
- **Amplify CLI**: `npx ampx` for deployment

### Deployment
- **Amplify Hosting**: Static site hosting with CDN
- **Custom Domain**: (Optional) e.g., `french.billpliske.com`
- **HTTPS**: Automatic SSL via Amplify
