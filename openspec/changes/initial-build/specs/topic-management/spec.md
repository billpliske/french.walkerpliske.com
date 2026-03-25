# Topic Management Specification

## ADDED Requirements

### Requirement: Create Topic
The system SHALL allow users to create new learning topics with a unique name and optional grammar notes.

#### Scenario: Create topic with name only
- **WHEN** user enters a topic name and clicks "Create"
- **THEN** a new topic is created and displayed in the topic list

#### Scenario: Create topic with grammar notes
- **WHEN** user enters a topic name and grammar notes, then clicks "Create"
- **THEN** a new topic is created with both name and notes saved

#### Scenario: Prevent empty topic name
- **WHEN** user tries to create a topic without entering a name
- **THEN** the system displays a validation error

### Requirement: View Topics List
The system SHALL display all user-created topics in a list view.

#### Scenario: Display topics
- **WHEN** user navigates to the home/topics page
- **THEN** all topics are displayed with their names

#### Scenario: Empty state
- **WHEN** user has no topics yet
- **THEN** display a helpful message prompting them to create their first topic

### Requirement: View Topic Details
The system SHALL allow users to view detailed information about a single topic including its grammar notes, vocabulary, and sentences.

#### Scenario: Navigate to topic detail
- **WHEN** user clicks on a topic from the list
- **THEN** the topic detail page opens showing the topic name, notes, vocabulary, and sentences

### Requirement: Edit Topic
The system SHALL allow users to edit the name and grammar notes of existing topics.

#### Scenario: Edit topic name
- **WHEN** user clicks "Edit" on a topic name, changes the text, and saves
- **THEN** the topic name is updated and persisted to localStorage

#### Scenario: Edit grammar notes
- **WHEN** user clicks "Edit" on grammar notes, changes the text, and saves
- **THEN** the grammar notes are updated and persisted to localStorage

### Requirement: Delete Topic
The system SHALL allow users to delete topics with confirmation.

#### Scenario: Delete topic with confirmation
- **WHEN** user clicks "Delete" on a topic and confirms the action
- **THEN** the topic and all its content (vocabulary, sentences) are permanently removed

#### Scenario: Cancel deletion
- **WHEN** user clicks "Delete" but cancels the confirmation
- **THEN** the topic is not deleted and remains in the list

### Requirement: Data Persistence
The system SHALL persist all topic data to browser localStorage.

#### Scenario: Data survives refresh
- **WHEN** user creates/edits topics and then refreshes the browser
- **THEN** all topics and their data are still present

#### Scenario: Data survives browser restart
- **WHEN** user closes the browser and reopens it later
- **THEN** all topics and their data are still present
