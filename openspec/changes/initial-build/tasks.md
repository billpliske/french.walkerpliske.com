# Implementation Tasks

## 1. Project Setup
- [x] 1.1 Initialize Vite + Vue 3 + TypeScript project
- [x] 1.2 Install dependencies (Vue Router, Pinia, pinia-plugin-persistedstate)
- [ ] 1.3 Set up Amplify Gen 2 minimal backend (hosting only)
- [ ] 1.4 Create amplify.yml for build configuration
- [x] 1.5 Configure TypeScript and Vite
- [x] 1.6 Set up basic project structure (components/, views/, stores/, composables/)

## 2. Data Layer
- [ ] 2.1 Create TypeScript interfaces for Topic, Vocabulary, Sentence
- [ ] 2.2 Create Pinia store for topics with localStorage persistence
- [ ] 2.3 Implement CRUD actions (create, read, update, delete topics)
- [ ] 2.4 Test data persistence across browser refresh

## 3. Topic Management
- [ ] 3.1 Create TopicList view showing all topics
- [ ] 3.2 Create "Add Topic" button and modal/form
- [ ] 3.3 Create TopicDetail view for single topic
- [ ] 3.4 Implement topic name editing
- [ ] 3.5 Implement topic deletion with confirmation
- [ ] 3.6 Add grammar notes section to topic detail

## 4. Content Entry (Vocabulary & Sentences)
- [ ] 4.1 Create vocabulary entry form (French, English, example)
- [ ] 4.2 Display vocabulary list in topic detail
- [ ] 4.3 Implement edit/delete for vocabulary items
- [ ] 4.4 Create sentence entry form (French, English)
- [ ] 4.5 Display sentences list in topic detail
- [ ] 4.6 Implement edit/delete for sentence items

## 5. Audio Playback
- [ ] 5.1 Create useAudio composable wrapping Web Speech API
- [ ] 5.2 Add "play" button to vocabulary items
- [ ] 5.3 Add "play" button to sentences
- [ ] 5.4 Implement speed control (0.75x, 1x, 1.25x)
- [ ] 5.5 Add loading/playing state indicators
- [ ] 5.6 Test French pronunciation quality (fr-FR locale)

## 6. Practice Modes
- [ ] 6.1 Create practice mode selector/navigation
- [ ] 6.2 Build Vocabulary Flashcards mode:
  - [ ] 6.2.1 Show French word with audio button
  - [ ] 6.2.2 Click to flip and reveal English
  - [ ] 6.2.3 Navigate through vocabulary items
- [ ] 6.3 Build Listening Comprehension mode:
  - [ ] 6.3.1 Auto-play French audio
  - [ ] 6.3.2 Show multiple choice English translations
  - [ ] 6.3.3 Reveal correct answer
- [ ] 6.4 Build Speaking Practice mode:
  - [ ] 6.4.1 Display French text
  - [ ] 6.4.2 Play audio button
  - [ ] 6.4.3 Instructions for user to practice speaking

## 7. UI/UX Polish
- [ ] 7.1 Create consistent layout with navigation
- [ ] 7.2 Add responsive design for mobile/tablet
- [ ] 7.3 Style forms and buttons
- [ ] 7.4 Add helpful tooltips and instructions
- [ ] 7.5 Test cross-browser compatibility (Chrome, Firefox, Safari)

## 8. Deployment
- [ ] 8.1 Test production build locally (`npm run build`)
- [ ] 8.2 Deploy to Amplify sandbox for testing
- [ ] 8.3 Deploy to Amplify production
- [ ] 8.4 Configure custom domain (optional)
- [ ] 8.5 Test deployed application

## 9. Documentation
- [ ] 9.1 Add README with setup instructions
- [ ] 9.2 Document how to add topics and content
- [ ] 9.3 Document practice modes usage
- [ ] 9.4 Add troubleshooting section (browser compatibility, audio issues)
