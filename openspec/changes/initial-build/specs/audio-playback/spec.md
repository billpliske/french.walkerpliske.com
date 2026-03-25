# Audio Playback Specification

## ADDED Requirements

### Requirement: French Text-to-Speech
The system SHALL use the Web Speech API to convert French text to speech with proper French pronunciation.

#### Scenario: Play French vocabulary
- **WHEN** user clicks the audio button next to a French word
- **THEN** the browser speaks the word using French text-to-speech (fr-FR locale)

#### Scenario: Play French sentence
- **WHEN** user clicks the audio button next to a French sentence
- **THEN** the browser speaks the entire sentence using French text-to-speech

### Requirement: Audio Controls
The system SHALL provide play buttons next to all French text (vocabulary and sentences).

#### Scenario: Audio button visibility
- **WHEN** user views vocabulary or sentences
- **THEN** each French text item has a clearly visible play/audio button

#### Scenario: Audio playing state
- **WHEN** audio is currently playing
- **THEN** the play button shows a "playing" state indicator

### Requirement: Speed Control
The system SHALL allow users to adjust the speech rate for pronunciation practice.

#### Scenario: Slow speed playback
- **WHEN** user selects 0.75x speed and clicks play
- **THEN** the French text is spoken at 75% normal speed

#### Scenario: Normal speed playback
- **WHEN** user selects 1x speed and clicks play
- **THEN** the French text is spoken at normal conversational speed

#### Scenario: Fast speed playback
- **WHEN** user selects 1.25x speed and clicks play
- **THEN** the French text is spoken at 125% normal speed

#### Scenario: Speed preference persistence
- **WHEN** user selects a speed preference
- **THEN** that speed is remembered for subsequent audio playback

### Requirement: Browser Compatibility
The system SHALL work with Web Speech API across major modern browsers.

#### Scenario: Chrome support
- **WHEN** user accesses the app in Chrome
- **THEN** French text-to-speech works with good pronunciation quality

#### Scenario: Firefox support
- **WHEN** user accesses the app in Firefox
- **THEN** French text-to-speech works (pronunciation quality may vary)

#### Scenario: Safari support
- **WHEN** user accesses the app in Safari
- **THEN** French text-to-speech works (pronunciation quality may vary)

#### Scenario: Unsupported browser fallback
- **WHEN** user accesses the app in a browser without Web Speech API support
- **THEN** the system displays a message explaining audio is not available

### Requirement: Audio Queue Management
The system SHALL handle audio playback states properly to avoid overlapping speech.

#### Scenario: Stop previous audio
- **WHEN** user clicks play on a new item while another is playing
- **THEN** the previous audio stops and the new audio begins

#### Scenario: Replay capability
- **WHEN** audio finishes playing and user clicks play again
- **THEN** the audio plays again from the beginning
