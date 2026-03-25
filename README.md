# French 101 Learning Companion

A Vue 3 web application to supplement French 101 textbook learning with audio pronunciation, listening comprehension, and interactive practice modes.

## Features (Planned)

- **Topic Management**: Create custom learning topics based on classroom lessons
- **Vocabulary Builder**: Add French-English word pairs with example sentences
- **Grammar Notes**: Add free-form notes explaining grammar rules
- **Audio Pronunciation**: Hear every French word/sentence using text-to-speech
- **Speed Control**: Practice listening at 0.75x, 1x, or 1.25x speed
- **Practice Modes**:
  - Vocabulary Flashcards
  - Listening Comprehension
  - Speaking Practice
- **LocalStorage**: All data stays in your browser (no account needed)

## Tech Stack

- **Vue 3** with Composition API
- **TypeScript** for type safety
- **Vite** for fast development
- **Pinia** for state management
- **Web Speech API** for French text-to-speech
- **AWS Amplify Gen 2** for hosting

## Development

### Prerequisites
- Node.js 20+
- npm

### Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type check
npm run type-check

# Build for production
npm run build
```

### Project Structure

```
src/
├── main.ts           # App entry point
├── App.vue           # Root component
├── router/           # Vue Router config
├── views/            # Page components
├── components/       # Reusable components
├── stores/           # Pinia stores
├── composables/      # Reusable composition functions
└── assets/           # Static assets
```

## Development Workflow

This project uses [OpenSpec](https://github.com/openspec-community/openspec) for spec-driven development.

### View Current Progress
```bash
# List active changes
openspec list

# View the initial build proposal
openspec show initial-build

# View all tasks
cat openspec/changes/initial-build/tasks.md
```

### Implementation Status

See `SESSION_PROGRESS.md` for detailed progress tracking.

**Current Status**: 6/46 tasks completed (Phase 1 - Project Setup in progress)

## Deployment

(Will be added after Amplify setup is complete)

## License

Private project for educational use.
