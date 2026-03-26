// ─── Study Item ───────────────────────────────────────────────────────────────
// A flashcard-style item tracked by the spaced repetition system.
// type:
//   'vocabulary'  – a word or short expression (French ↔ English)
//   'phrase'      – a full sentence or social expression
//   'cognate'     – a French word whose meaning you can guess from English
export interface StudyItem {
  id: string
  type: 'vocabulary' | 'phrase' | 'cognate'
  french: string
  english: string
  hint?: string        // grammar note, gender, usage tip shown after reveal
  tags: string[]       // e.g. ['greeting', 'formal'] or ['verb', 'avoir']
  unit: string         // unit ID this item belongs to
}

// ─── Grammar Card ─────────────────────────────────────────────────────────────
// A lesson card shown as a reference at the start of a unit or on demand.
// Not directly tested via spaced repetition, but users can review it.
export interface GrammarCard {
  id: string
  type: 'grammar'
  title: string
  explanation: string
  pattern?: string                              // e.g. "ne + verb + pas"
  examples: { french: string; english: string }[]
  tips?: string[]
  unit: string
}

// ─── Conversation ─────────────────────────────────────────────────────────────
// A full dialogue scenario for role-play practice.
export interface ConversationLine {
  speaker: string
  role: 'user' | 'other'   // 'user' = the learner's lines
  french: string
  english: string
}

export interface Conversation {
  id: string
  title: string
  scenario: string          // short description of the situation
  userRole: string          // e.g. "You are Lisa"
  lines: ConversationLine[]
  unit: string
  requiredItems: string[]   // vocab IDs the user should know before attempting this conversation
}

// ─── Unit ─────────────────────────────────────────────────────────────────────
export interface Unit {
  id: string
  title: string
  description: string
  order: number
}
