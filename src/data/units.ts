import type { Unit } from './types'

// Units are ordered by conversational skill level.
// Start with survival basics → describing people → story/reading →
// essential verbs → numbers/time → navigation → food → family → cognates.

export const units: Unit[] = [
  {
    id: 'unit-1',
    title: 'Greetings & Survival Phrases',
    description: 'Say hello, goodbye, please, thank you, and handle basic social moments.',
    order: 1,
  },
  {
    id: 'unit-2',
    title: 'Être & Describing People',
    description: 'Use the verb "to be," describe personality and appearance, and form negatives.',
    order: 2,
  },
  {
    id: 'unit-3',
    title: 'Qui est-ce? — Reading & Story',
    description: 'Walk through a real French dialogue, spot cognates, and understand without translating every word.',
    order: 3,
  },
  {
    id: 'unit-4',
    title: 'Avoir & Aller — To Have & To Go',
    description: 'Two of the most essential French verbs, plus common expressions that use them.',
    order: 4,
  },
  {
    id: 'unit-5',
    title: 'Faire, Vouloir, Pouvoir & Prendre',
    description: 'Four more high-frequency verbs: to do, to want, to be able, and to take.',
    order: 5,
  },
  {
    id: 'unit-6',
    title: 'Numbers, Days & Months',
    description: 'Count to 100, name the days of the week, and say any month of the year.',
    order: 6,
  },
  {
    id: 'unit-7',
    title: 'Questions & Directions',
    description: 'Ask where, when, why, and how — and understand directions in the street.',
    order: 7,
  },
  {
    id: 'unit-8',
    title: 'Café & Food',
    description: 'Order food and drinks, ask for the bill, and navigate a French café or restaurant.',
    order: 8,
  },
  {
    id: 'unit-9',
    title: 'Family',
    description: 'Name family members and talk about the people in your life.',
    order: 9,
  },
  {
    id: 'unit-10',
    title: 'Cognates — Your Secret Weapon',
    description: 'Hundreds of French words you already know. Learn the patterns and read more than you think.',
    order: 10,
  },
]
