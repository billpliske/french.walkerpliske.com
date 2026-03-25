import type { StudyItem } from './types'

// French-English cognate pairs.
// Source: french-docs/GlossaryCognatesFrenchUpdated5-5-2014.pdf + study-guide-reading-strategies.md
// These are words a beginner can recognize immediately — learn the pattern, unlock hundreds.

export const cognateItems: StudyItem[] = [

  // ── Pattern 1: -é in French = -ed in English ─────────────────────────────────

  { id: 'cog-oblige', type: 'cognate', french: 'obligé', english: 'obliged', hint: 'Pattern: -é → -ed', tags: ['cognate', 'pattern-e-ed', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-sauve', type: 'cognate', french: 'sauvé', english: 'saved', hint: 'Pattern: -é → -ed', tags: ['cognate', 'pattern-e-ed', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-decide', type: 'cognate', french: 'décidé', english: 'decided', hint: 'Pattern: -é → -ed', tags: ['cognate', 'pattern-e-ed', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-complique', type: 'cognate', french: 'compliqué', english: 'complicated', hint: 'Pattern: -é → -ed', tags: ['cognate', 'pattern-e-ed', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-reserve', type: 'cognate', french: 'réservé', english: 'reserved', hint: 'Pattern: -é → -ed', tags: ['cognate', 'pattern-e-ed', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-avance', type: 'cognate', french: 'avancé', english: 'advanced', hint: 'Pattern: -é → -ed', tags: ['cognate', 'pattern-e-ed', 'unit-10'], unit: 'unit-10' },

  // ── Pattern 2: -ment in French = -ly in English ──────────────────────────────

  { id: 'cog-decidement', type: 'cognate', french: 'décidément', english: 'decidedly', hint: 'Pattern: -ment → -ly', tags: ['cognate', 'pattern-ment-ly', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-completement', type: 'cognate', french: 'complètement', english: 'completely', hint: 'Pattern: -ment → -ly', tags: ['cognate', 'pattern-ment-ly', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-generalement', type: 'cognate', french: 'généralement', english: 'generally', hint: 'Pattern: -ment → -ly', tags: ['cognate', 'pattern-ment-ly', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-naturellement', type: 'cognate', french: 'naturellement', english: 'naturally', hint: 'Pattern: -ment → -ly', tags: ['cognate', 'pattern-ment-ly', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-exactement', type: 'cognate', french: 'exactement', english: 'exactly', hint: 'Pattern: -ment → -ly', tags: ['cognate', 'pattern-ment-ly', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-probablement', type: 'cognate', french: 'probablement', english: 'probably', hint: 'Pattern: -ment → -ly', tags: ['cognate', 'pattern-ment-ly', 'unit-10'], unit: 'unit-10' },

  // ── Pattern 3: Circumflex accent = missing 's' ────────────────────────────────

  { id: 'cog-hopital', type: 'cognate', french: 'hôpital', english: 'hospital', hint: 'Pattern: ô = o+s in Old French. hôpital → hospital.', tags: ['cognate', 'pattern-circumflex', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-ile', type: 'cognate', french: 'île', english: 'isle / island', hint: 'Pattern: î = i+s. île → isle.', tags: ['cognate', 'pattern-circumflex', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-foret', type: 'cognate', french: 'forêt', english: 'forest', hint: 'Pattern: ê = e+s. forêt → forest.', tags: ['cognate', 'pattern-circumflex', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-honnete', type: 'cognate', french: 'honnête', english: 'honest', hint: 'Pattern: ê = e+s. honnête → honest.', tags: ['cognate', 'pattern-circumflex', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-fete', type: 'cognate', french: 'fête', english: 'feast / festival', hint: 'Pattern: ê = e+s. fête → feast.', tags: ['cognate', 'pattern-circumflex', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-bete', type: 'cognate', french: 'bête', english: 'beast (→ now means "stupid")', hint: 'Pattern: ê = e+s. bête → beast.', tags: ['cognate', 'pattern-circumflex', 'unit-10'], unit: 'unit-10' },

  // ── Pattern 4: -tion endings (almost identical) ───────────────────────────────

  { id: 'cog-situation', type: 'cognate', french: 'la situation', english: 'the situation', hint: 'Pattern: -tion endings are almost always the same in French and English.', tags: ['cognate', 'pattern-tion', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-conversation', type: 'cognate', french: 'la conversation', english: 'the conversation', hint: 'Pattern: -tion endings match.', tags: ['cognate', 'pattern-tion', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-information', type: 'cognate', french: "l'information", english: 'the information', hint: 'Pattern: -tion endings match.', tags: ['cognate', 'pattern-tion', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-nation', type: 'cognate', french: 'la nation', english: 'the nation', hint: 'Pattern: -tion endings match.', tags: ['cognate', 'pattern-tion', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-organisation', type: 'cognate', french: "l'organisation", english: 'the organisation', hint: 'Pattern: -tion endings match.', tags: ['cognate', 'pattern-tion', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-education', type: 'cognate', french: "l'éducation", english: 'education', hint: 'Pattern: -tion endings match.', tags: ['cognate', 'pattern-tion', 'unit-10'], unit: 'unit-10' },

  // ── Pattern 5: Words related to English words (not exact cognates) ────────────

  { id: 'cog-pense', type: 'cognate', french: 'pense', english: 'thinks (related to "pensive")', hint: 'Related: "pensive" = thoughtful. penser = to think.', tags: ['cognate', 'related', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-dit', type: 'cognate', french: 'dit', english: 'says (related to "diction")', hint: 'Related: "diction" = way of speaking. dire = to say.', tags: ['cognate', 'related', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-repondre', type: 'cognate', french: 'répondre', english: 'to answer (related to "respond")', hint: 'Related: répondre → respond. The verb means "to answer/reply."', tags: ['cognate', 'related', 'unit-10'], unit: 'unit-10' },

  // ── High-frequency cognates ───────────────────────────────────────────────────

  { id: 'cog-important', type: 'cognate', french: 'important(e)', english: 'important', hint: 'Many adjectives ending in -ant are the same in French and English.', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-excellent', type: 'cognate', french: 'excellent(e)', english: 'excellent', hint: 'Same word, same meaning.', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-possible', type: 'cognate', french: 'possible', english: 'possible', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-impossible', type: 'cognate', french: 'impossible', english: 'impossible', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-probable', type: 'cognate', french: 'probable', english: 'probable', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-different', type: 'cognate', french: 'différent(e)', english: 'different', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-normal', type: 'cognate', french: 'normal(e)', english: 'normal', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-possible2', type: 'cognate', french: 'visible', english: 'visible', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-urgent', type: 'cognate', french: 'urgent(e)', english: 'urgent', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-recent', type: 'cognate', french: 'récent(e)', english: 'recent', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-absent', type: 'cognate', french: 'absent(e)', english: 'absent', tags: ['cognate', 'adjective', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-president', type: 'cognate', french: 'le président', english: 'the president', tags: ['cognate', 'noun', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-restaurant2', type: 'cognate', french: 'le restaurant', english: 'the restaurant', hint: 'Same word in English.', tags: ['cognate', 'noun', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-hotel', type: 'cognate', french: "l'hôtel", english: 'the hotel', tags: ['cognate', 'noun', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-concert', type: 'cognate', french: 'le concert', english: 'the concert', tags: ['cognate', 'noun', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-cinema', type: 'cognate', french: 'le cinéma', english: 'the cinema / movie theater', tags: ['cognate', 'noun', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-musique', type: 'cognate', french: 'la musique', english: 'music', hint: 'Pattern: -que often = -c in English. musique → music.', tags: ['cognate', 'noun', 'unit-10'], unit: 'unit-10' },
  { id: 'cog-politique', type: 'cognate', french: 'la politique', english: 'politics / policy', hint: 'Pattern: -que often = -cs or -c. politique → politics.', tags: ['cognate', 'noun', 'unit-10'], unit: 'unit-10' },

]
