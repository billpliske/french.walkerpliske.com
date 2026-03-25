# Practice Modes Specification

## ADDED Requirements

### Requirement: Practice Mode Selection
The system SHALL provide a way to select and enter different practice modes for a topic.

#### Scenario: Access practice modes
- **WHEN** user views a topic detail page
- **THEN** there is a "Practice" button or section to access practice modes

#### Scenario: Choose practice mode
- **WHEN** user clicks "Practice"
- **THEN** they can select from Vocabulary Flashcards, Listening Comprehension, or Speaking Practice

### Requirement: Vocabulary Flashcards Mode
The system SHALL provide a flashcard interface for vocabulary practice with audio.

#### Scenario: Display flashcard front
- **WHEN** user starts Vocabulary Flashcards mode
- **THEN** a French word is displayed with an audio play button

#### Scenario: Play flashcard audio
- **WHEN** user clicks the audio button on a flashcard
- **THEN** the French word is spoken using text-to-speech

#### Scenario: Flip flashcard
- **WHEN** user clicks the card or a "Flip" button
- **THEN** the English translation is revealed

#### Scenario: Navigate flashcards
- **WHEN** user clicks "Next" or "Previous"
- **THEN** the next/previous vocabulary item is shown

#### Scenario: Complete flashcard set
- **WHEN** user reaches the end of all vocabulary items
- **THEN** the system shows a completion message and option to restart

### Requirement: Listening Comprehension Mode
The system SHALL provide listening practice with multiple choice questions.

#### Scenario: Auto-play audio
- **WHEN** user starts a Listening Comprehension exercise
- **THEN** French audio (word or sentence) plays automatically

#### Scenario: Display choices
- **WHEN** audio plays
- **THEN** multiple English translation options are displayed (correct answer + 2-3 distractors)

#### Scenario: Select answer
- **WHEN** user selects one of the translation options
- **THEN** the system indicates whether the answer is correct or incorrect

#### Scenario: Replay audio
- **WHEN** user clicks a "Replay" button
- **THEN** the French audio plays again

#### Scenario: Next exercise
- **WHEN** user answers and clicks "Next"
- **THEN** the next listening exercise is presented

### Requirement: Speaking Practice Mode
The system SHALL provide a structured way to practice speaking French out loud.

#### Scenario: Display French text
- **WHEN** user starts Speaking Practice mode
- **THEN** a French word or sentence is displayed on screen

#### Scenario: Play model audio
- **WHEN** user clicks the audio button
- **THEN** the French text is spoken for the user to hear the correct pronunciation

#### Scenario: Practice instructions
- **WHEN** user views the Speaking Practice interface
- **THEN** clear instructions tell them to listen and then practice speaking out loud

#### Scenario: Navigate practice items
- **WHEN** user clicks "Next"
- **THEN** the next French word or sentence is displayed for practice

### Requirement: Practice Progress
The system SHALL show progress through practice exercises.

#### Scenario: Show item count
- **WHEN** user is in any practice mode
- **THEN** the system displays current item number and total (e.g., "3 / 10")

#### Scenario: Exit practice mode
- **WHEN** user clicks "Exit" or "Back"
- **THEN** they return to the topic detail page

### Requirement: Empty Practice State
The system SHALL handle topics with insufficient content for practice.

#### Scenario: No vocabulary for flashcards
- **WHEN** user tries to start Vocabulary Flashcards on a topic with no vocabulary
- **THEN** the system displays a message prompting them to add vocabulary first

#### Scenario: Too few items for listening comprehension
- **WHEN** user tries to start Listening Comprehension on a topic with fewer than 3 vocabulary/sentence items
- **THEN** the system displays a message explaining more content is needed
