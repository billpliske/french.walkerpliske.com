import type { GrammarCard } from './types'

// All grammar cards. Shown as reference lessons — not flashcard-tested.
// Verified against: Wikibooks French, Larousse, and the french-docs study guides.

export const grammarCards: GrammarCard[] = [

  // ── Unit 2: Être ────────────────────────────────────────────────────────────

  {
    id: 'g-etre-conjugation',
    type: 'grammar',
    title: 'Être (to be) — Present Tense',
    explanation: 'Être is the most important verb in French. It is highly irregular — you must memorize each form.',
    pattern: 'subject + conjugated form of être',
    examples: [
      { french: 'Je suis étudiant.', english: 'I am a student.' },
      { french: 'Tu es gentil.', english: 'You are nice.' },
      { french: 'Il est grand.', english: 'He is tall.' },
      { french: 'Nous sommes amis.', english: 'We are friends.' },
      { french: 'Vous êtes professeur.', english: 'You are a teacher.' },
      { french: 'Ils sont étudiants.', english: 'They are students.' },
    ],
    tips: [
      'Tu = informal (friends, family, children). Vous = formal OR plural.',
      'Ils = a group including at least one male. Elles = a group of all females.',
      'Do NOT use "un/une" with professions: elle est professeur (not elle est une professeur).',
    ],
    unit: 'unit-2',
  },

  {
    id: 'g-cest-vs-ilest',
    type: 'grammar',
    title: "C'est vs. Il est / Elle est",
    explanation: "Use c'est/ce sont when IDENTIFYING (followed by a noun). Use il est/elle est when DESCRIBING (followed by an adjective).",
    examples: [
      { french: "C'est David.", english: 'This is David. (identifying a person)' },
      { french: 'Ce sont mes amies.', english: 'These are my friends. (identifying a group)' },
      { french: 'Il est grand.', english: 'He is tall. (describing with adjective)' },
      { french: 'Elle est timide.', english: 'She is shy. (describing with adjective)' },
    ],
    tips: [
      "C'est + noun (a name, a thing, a person).",
      'Il/Elle est + adjective (a quality or characteristic).',
    ],
    unit: 'unit-2',
  },

  {
    id: 'g-negation',
    type: 'grammar',
    title: 'Making Negatives — ne...pas',
    explanation: 'To make any sentence negative, wrap the verb with ne...pas. Before a vowel, ne shortens to n\'.',
    pattern: 'ne + verb + pas',
    examples: [
      { french: 'Je ne suis pas grand.', english: 'I am not tall.' },
      { french: "Tu n'es pas timide.", english: 'You are not shy.' },
      { french: 'Il ne parle pas français.', english: 'He does not speak French.' },
      { french: 'Nous ne sommes pas étudiants.', english: 'We are not students.' },
    ],
    tips: [
      "ne → n' before a vowel sound (n'es, n'est, n'ai, n'ont).",
      'In informal spoken French, the ne is often dropped: "Je suis pas grand." — but always write both.',
    ],
    unit: 'unit-2',
  },

  {
    id: 'g-adjective-agreement',
    type: 'grammar',
    title: 'Adjective Agreement',
    explanation: 'French adjectives must match the gender and number of the noun they describe.',
    pattern: 'masculine (base) → feminine (add -e) → plural (add -s)',
    examples: [
      { french: 'Il est petit. / Elle est petite.', english: 'He is short. / She is short.' },
      { french: 'Il est marié. / Elle est mariée.', english: 'He is married. / She is married.' },
      { french: 'Il est gros. / Elle est grosse.', english: 'He is fat. / She is fat. (double consonant)' },
      { french: 'Il est gentil. / Elle est gentille.', english: 'He is nice. / She is nice. (double consonant)' },
    ],
    tips: [
      'If the adjective already ends in -e (like jeune, timide), it does not change for feminine.',
      'The added -e makes previously silent final consonants pronounced: petit (peh-TEE) → petite (peh-TEET).',
      'Plural: add -s to whatever the singular form is.',
    ],
    unit: 'unit-2',
  },

  {
    id: 'g-tu-vous',
    type: 'grammar',
    title: 'Tu vs. Vous',
    explanation: 'French has two words for "you." Choosing the right one matters for social context.',
    examples: [
      { french: 'Comment t\'appelles-tu ?', english: 'What is your name? (talking to a friend)' },
      { french: 'Comment vous appelez-vous ?', english: 'What is your name? (talking to a stranger or group)' },
    ],
    tips: [
      'Tu: friends, family, classmates, children, animals — people you know well.',
      'Vous: adults you don\'t know well, authority figures, strangers, OR any group of 2+ people.',
      'When in doubt, use vous — it is never rude.',
    ],
    unit: 'unit-2',
  },

  // ── Unit 3: Cognates ─────────────────────────────────────────────────────────

  {
    id: 'g-cognate-patterns',
    type: 'grammar',
    title: 'Cognate Patterns — Your Reading Shortcut',
    explanation: 'Cognates are words that look similar in French and English and share the same meaning. Recognizing patterns unlocks hundreds of words instantly.',
    examples: [
      { french: '-é in French = -ed in English', english: 'décidé → decided, compliqué → complicated' },
      { french: '-ment in French = -ly in English', english: 'décidément → decidedly, généralement → generally' },
      { french: 'Circumflex accent (ê, ô) = lost letter s', english: 'hôpital → hospital, île → isle/island, forêt → forest' },
      { french: '-tion endings are almost always the same', english: 'situation → situation, conversation → conversation' },
    ],
    tips: [
      'Focus on what you recognize — you don\'t need to translate every word.',
      'Context + cognates = understanding without a dictionary.',
    ],
    unit: 'unit-3',
  },

  // ── Unit 4: Avoir & Aller ────────────────────────────────────────────────────

  {
    id: 'g-avoir-conjugation',
    type: 'grammar',
    title: 'Avoir (to have) — Present Tense',
    explanation: 'Avoir is the second most important French verb. It is also highly irregular. It appears in many common expressions.',
    examples: [
      { french: "J'ai un livre.", english: 'I have a book.' },
      { french: 'Tu as faim ?', english: 'Are you hungry? (literally: do you have hunger?)' },
      { french: 'Il a vingt ans.', english: 'He is twenty years old. (literally: he has twenty years)' },
      { french: 'Nous avons le temps.', english: 'We have time.' },
      { french: 'Vous avez raison.', english: 'You are right. (literally: you have reason)' },
      { french: 'Ils ont une voiture.', english: 'They have a car.' },
    ],
    tips: [
      'Age uses avoir in French: "J\'ai trente ans" = I am thirty years old.',
      'Hunger/thirst: j\'ai faim (I\'m hungry), j\'ai soif (I\'m thirsty).',
    ],
    unit: 'unit-4',
  },

  {
    id: 'g-aller-conjugation',
    type: 'grammar',
    title: 'Aller (to go) — Present Tense',
    explanation: 'Aller means "to go." It is also used to form the near future (going to do something).',
    examples: [
      { french: 'Je vais bien.', english: 'I am doing well. (literally: I go well)' },
      { french: 'Tu vas à Paris ?', english: 'Are you going to Paris?' },
      { french: 'Il va au café.', english: 'He is going to the café.' },
      { french: 'Nous allons manger.', english: 'We are going to eat. (near future)' },
      { french: 'Vous allez voir.', english: 'You are going to see.' },
      { french: 'Ils vont partir.', english: 'They are going to leave.' },
    ],
    tips: [
      '"Aller + infinitive" = near future: je vais manger = I am going to eat.',
      '"Comment ça va?" uses aller: literally "How does it go?"',
    ],
    unit: 'unit-4',
  },

  // ── Unit 5: Faire, Vouloir, Pouvoir, Prendre ─────────────────────────────────

  {
    id: 'g-faire-conjugation',
    type: 'grammar',
    title: 'Faire (to do / to make) — Present Tense',
    explanation: 'Faire is used for many activities and weather expressions. Note the irregular "vous faites."',
    examples: [
      { french: 'Je fais mes devoirs.', english: 'I am doing my homework.' },
      { french: 'Tu fais du sport ?', english: 'Do you play sports?' },
      { french: 'Il fait beau aujourd\'hui.', english: 'The weather is nice today.' },
      { french: 'Nous faisons une promenade.', english: 'We are taking a walk.' },
      { french: 'Vous faites quoi ?', english: 'What are you doing?' },
      { french: 'Ils font la cuisine.', english: 'They are cooking.' },
    ],
    tips: [
      '"Vous faites" is irregular — not "vous faisez."',
      'Weather: il fait chaud (it\'s hot), il fait froid (it\'s cold), il fait beau (nice weather).',
    ],
    unit: 'unit-5',
  },

  {
    id: 'g-vouloir-conjugation',
    type: 'grammar',
    title: 'Vouloir (to want) — Present Tense',
    explanation: 'Vouloir means "to want." "Je voudrais" (I would like) is the polite form used for ordering food or making requests.',
    examples: [
      { french: 'Je voudrais un café, s\'il vous plaît.', english: 'I would like a coffee, please.' },
      { french: 'Tu veux venir ?', english: 'Do you want to come?' },
      { french: 'Il veut partir.', english: 'He wants to leave.' },
      { french: 'Nous voulons rester.', english: 'We want to stay.' },
      { french: 'Vous voulez quelque chose ?', english: 'Would you like something?' },
      { french: 'Ils veulent manger.', english: 'They want to eat.' },
    ],
    tips: [
      'Je voudrais (conditional) is more polite than je veux (present) when ordering or requesting.',
      'Always use je voudrais in cafés and restaurants, not je veux.',
    ],
    unit: 'unit-5',
  },

  {
    id: 'g-pouvoir-conjugation',
    type: 'grammar',
    title: 'Pouvoir (can / to be able) — Present Tense',
    explanation: 'Pouvoir expresses ability or permission. It is often used with another verb in the infinitive.',
    examples: [
      { french: 'Je peux vous aider ?', english: 'Can I help you?' },
      { french: 'Tu peux répéter ?', english: 'Can you repeat that?' },
      { french: 'Il peut parler français.', english: 'He can speak French.' },
      { french: 'Nous pouvons rester.', english: 'We can stay.' },
      { french: 'Vous pouvez entrer.', english: 'You may come in.' },
      { french: 'Ils peuvent partir.', english: 'They can leave.' },
    ],
    tips: [
      'Pouvoir + infinitive = can do something.',
      '"Pouvez-vous répéter?" = polite "Can you repeat?" — memorize this phrase.',
    ],
    unit: 'unit-5',
  },

  {
    id: 'g-prendre-conjugation',
    type: 'grammar',
    title: 'Prendre (to take) — Present Tense',
    explanation: 'Prendre means "to take." It is also used when ordering food and transport.',
    examples: [
      { french: 'Je prends le bus.', english: 'I take the bus.' },
      { french: 'Tu prends quoi ?', english: 'What are you having? (in a café)' },
      { french: 'Il prend un café.', english: 'He is having a coffee.' },
      { french: 'Nous prenons le train.', english: 'We are taking the train.' },
      { french: 'Vous prenez l\'avion ?', english: 'Are you taking the plane?' },
      { french: 'Ils prennent leurs affaires.', english: 'They are taking their things.' },
    ],
    tips: [
      'Note: ils/elles prennent (double n) — irregular.',
      '"Je prends" is natural when ordering at a café instead of "Je voudrais."',
    ],
    unit: 'unit-5',
  },

  // ── Unit 7: Questions ────────────────────────────────────────────────────────

  {
    id: 'g-question-formation',
    type: 'grammar',
    title: 'Forming Questions — 3 Ways',
    explanation: 'French has three ways to ask a question, from casual to formal.',
    examples: [
      { french: 'Vous parlez français ? (intonation)', english: 'You speak French? — just raise your voice at the end' },
      { french: 'Est-ce que vous parlez français ? (est-ce que)', english: 'Do you speak French? — add "est-ce que" at the front' },
      { french: 'Parlez-vous français ? (inversion)', english: 'Do you speak French? — flip verb and subject (formal)' },
    ],
    tips: [
      '"Est-ce que" is the most practical method for everyday speech.',
      'Inversion is used in writing and formal situations.',
      'Intonation alone works in casual conversation.',
    ],
    unit: 'unit-7',
  },
]
