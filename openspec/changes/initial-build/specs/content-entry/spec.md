# Content Entry Specification

## ADDED Requirements

### Requirement: Add Vocabulary
The system SHALL allow users to add vocabulary items to a topic with French text, English translation, and optional example sentence.

#### Scenario: Add vocabulary with all fields
- **WHEN** user enters French word, English translation, and example sentence, then clicks "Add"
- **THEN** the vocabulary item is added to the topic and displayed in the vocabulary list

#### Scenario: Add vocabulary with required fields only
- **WHEN** user enters French word and English translation (no example), then clicks "Add"
- **THEN** the vocabulary item is added to the topic without an example sentence

#### Scenario: Prevent empty vocabulary
- **WHEN** user tries to add vocabulary without French text or English translation
- **THEN** the system displays a validation error

### Requirement: Display Vocabulary List
The system SHALL display all vocabulary items for a topic in an organized list.

#### Scenario: Show vocabulary items
- **WHEN** user views a topic with vocabulary
- **THEN** all vocabulary items are displayed with French text, English translation, and example (if present)

#### Scenario: Empty vocabulary state
- **WHEN** user views a topic with no vocabulary yet
- **THEN** display a message prompting them to add their first vocabulary item

### Requirement: Edit Vocabulary
The system SHALL allow users to edit existing vocabulary items.

#### Scenario: Edit vocabulary fields
- **WHEN** user clicks "Edit" on a vocabulary item, changes any field, and saves
- **THEN** the vocabulary item is updated and persisted to localStorage

### Requirement: Delete Vocabulary
The system SHALL allow users to delete vocabulary items.

#### Scenario: Delete vocabulary item
- **WHEN** user clicks "Delete" on a vocabulary item
- **THEN** the vocabulary item is removed from the topic

### Requirement: Add Sentence
The system SHALL allow users to add full sentences to a topic with French text and English translation.

#### Scenario: Add sentence
- **WHEN** user enters French sentence and English translation, then clicks "Add"
- **THEN** the sentence is added to the topic and displayed in the sentences list

#### Scenario: Prevent empty sentence
- **WHEN** user tries to add a sentence without both French and English text
- **THEN** the system displays a validation error

### Requirement: Display Sentences List
The system SHALL display all sentences for a topic in an organized list.

#### Scenario: Show sentences
- **WHEN** user views a topic with sentences
- **THEN** all sentences are displayed with French text and English translation

#### Scenario: Empty sentences state
- **WHEN** user views a topic with no sentences yet
- **THEN** display a message prompting them to add their first sentence

### Requirement: Edit Sentence
The system SHALL allow users to edit existing sentences.

#### Scenario: Edit sentence fields
- **WHEN** user clicks "Edit" on a sentence, changes either field, and saves
- **THEN** the sentence is updated and persisted to localStorage

### Requirement: Delete Sentence
The system SHALL allow users to delete sentences.

#### Scenario: Delete sentence
- **WHEN** user clicks "Delete" on a sentence
- **THEN** the sentence is removed from the topic

### Requirement: Content Organization
The system SHALL organize vocabulary and sentences separately within each topic.

#### Scenario: Separate sections
- **WHEN** user views a topic detail page
- **THEN** vocabulary items and sentences are displayed in separate, clearly labeled sections
