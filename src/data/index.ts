// Central export point for all French curriculum data.
// Import from here in stores and composables.

export * from './types'
export { units } from './units'
export { vocabularyItems } from './vocabulary'
export { grammarCards } from './grammar'
export { cognateItems } from './cognates'
export { conversations } from './conversations'

// Convenience: all study items (vocabulary + cognates) combined for the SR engine.
import { vocabularyItems } from './vocabulary'
import { cognateItems } from './cognates'
import type { StudyItem } from './types'

export const allStudyItems: StudyItem[] = [...vocabularyItems, ...cognateItems]
