import type { Conversation } from './types'

// Conversation dialogues for role-play practice.
// Source: french-docs/study-guide-reading-strategies.md + supplemental verified phrases.
// In role-play mode: 'user' lines = the learner's lines. 'other' lines = the other person.

export const conversations: Conversation[] = [

  // ── Conversation 1: "Qui est-ce?" ────────────────────────────────────────────
  // Source: study-guide-reading-strategies.md
  // Context: Lisa (American) visits her twin sister Léa in Nice.
  // David, a classmate, mistakes Lisa for Léa.

  {
    id: 'conv-qui-est-ce',
    title: 'Qui est-ce ? (Who Is It?)',
    scenario: 'You are Lisa, an American visiting Nice, France. You are waiting outside the Musée des Beaux-Arts for your twin sister Léa. A young man named David approaches and mistakes you for Léa.',
    userRole: 'Lisa',
    unit: 'unit-3',
    requiredItems: ['v-non', 'v-cava-question', 'v-je-regrette', 'v-je-suis', 'v-comprendre', 'v-ecoutez', 'v-etudiant', 'v-voila'],
    lines: [
      { speaker: 'David', role: 'other', french: 'Salut, Léa ! Ça va ?', english: 'Hi, Léa! How are you?' },
      { speaker: 'Lisa (you)', role: 'user', french: 'Non, non. Ça va, mais je regrette. Je ne suis pas Léa. Je suis Lisa.', english: "No, no. I'm fine, but I'm sorry — I'm not Léa. I'm Lisa." },
      { speaker: 'David', role: 'other', french: 'Comment ?', english: "What? / Pardon?" },
      { speaker: 'Lisa (you)', role: 'user', french: 'Non, non. Vous ne comprenez pas. Je ne suis pas Léa.', english: "No, no. You don't understand. I'm not Léa." },
      { speaker: 'David', role: 'other', french: "Comment ça, tu n'es pas Léa ?", english: "What do you mean you're not Léa?" },
      { speaker: 'Lisa (you)', role: 'user', french: "Je ne suis pas Léa. Vous ne comprenez pas ! Écoutez ! Je ne suis pas Léa ! Je ne suis pas étudiante.", english: "I'm not Léa. You don't understand! Listen! I'm not Léa! I'm not a student (here)." },
      { speaker: 'David', role: 'other', french: "Mais que dis-tu, Léa ? Tu es malade ? C'est moi, David. Nous sommes dans le même cours de littérature.", english: "But what are you saying, Léa? Are you sick? It's me, David. We're in the same literature class." },
      { speaker: 'Léa (arrives)', role: 'other', french: 'Salut, Lisa ! Bonjour, David !', english: 'Hi, Lisa! Hello, David!' },
      { speaker: 'David', role: 'other', french: "Mais, ce n'est pas possible ! Je vois double ! Maintenant, je comprends. C'est ta sœur jumelle, Léa.", english: "But, that's not possible! I'm seeing double! Now I understand. It's your twin sister, Léa." },
      { speaker: 'Léa', role: 'other', french: 'Mon pauvre David ! Voilà, je te présente ma sœur, Lisa.', english: 'My poor David! Here, let me introduce my sister, Lisa.' },
      { speaker: 'David', role: 'other', french: 'Bonjour, Lisa. Désolé pour la confusion, mais quelle ressemblance !', english: 'Hello, Lisa. Sorry for the confusion, but what a resemblance!' },
    ],
  },

  // ── Conversation 2: Meeting Someone New ──────────────────────────────────────
  // Supplemental — covers Unit 1 & 2 vocabulary in a realistic scenario.

  {
    id: 'conv-meeting-someone',
    title: 'Meeting Someone New',
    scenario: 'You are at a language exchange event in Paris. You approach someone you haven\'t met before.',
    userRole: 'Yourself',
    unit: 'unit-1',
    requiredItems: ['v-bonjour', 'v-je-mappelle', 'v-enchante', 'v-cava-response', 'v-merci', 'v-au-revoir', 'v-a-bientot', 'v-merci-beaucoup', 'v-non', 'v-je-suis', 'v-vous-etes'],
    lines: [
      { speaker: 'You', role: 'user', french: 'Bonjour ! Je m\'appelle [your name]. Et vous ?', english: "Hello! My name is [your name]. And you?" },
      { speaker: 'Marie', role: 'other', french: 'Bonjour ! Je m\'appelle Marie. Enchantée.', english: 'Hello! My name is Marie. Nice to meet you.' },
      { speaker: 'You', role: 'user', french: 'Enchantée. Comment allez-vous ?', english: 'Nice to meet you. How are you?' },
      { speaker: 'Marie', role: 'other', french: 'Très bien, merci. Et vous ?', english: 'Very well, thank you. And you?' },
      { speaker: 'You', role: 'user', french: 'Ça va bien, merci. Vous êtes de Paris ?', english: "I'm doing well, thank you. Are you from Paris?" },
      { speaker: 'Marie', role: 'other', french: 'Oui, je suis de Paris. Et vous ?', english: 'Yes, I am from Paris. And you?' },
      { speaker: 'You', role: 'user', french: 'Non, je suis américain(e). Je suis de [your city].', english: 'No, I am American. I am from [your city].' },
      { speaker: 'Marie', role: 'other', french: 'Ah, intéressant ! Parlez-vous français depuis longtemps ?', english: 'Ah, interesting! Have you been speaking French for long?' },
      { speaker: 'You', role: 'user', french: 'Non, je suis débutant(e). Je ne parle pas très bien français.', english: "No, I'm a beginner. I don't speak French very well." },
      { speaker: 'Marie', role: 'other', french: 'Mais vous parlez très bien ! Au revoir !', english: 'But you speak very well! Goodbye!' },
      { speaker: 'You', role: 'user', french: 'Merci beaucoup ! Au revoir ! À bientôt !', english: 'Thank you very much! Goodbye! See you soon!' },
    ],
  },

  // ── Conversation 3: At a Café ─────────────────────────────────────────────────
  // Supplemental — covers Unit 8 vocabulary.

  {
    id: 'conv-cafe',
    title: 'At a Café',
    scenario: 'You walk into a café in Lyon. A waiter comes to your table.',
    userRole: 'Customer',
    unit: 'unit-8',
    requiredItems: ['v-bonjour', 'v-svp-formal', 'v-merci-beaucoup', 'v-bonne-journee', 'v-je-voudrais', 'v-le-cafe', 'v-le-croissant', 'v-l-addition'],
    lines: [
      { speaker: 'Waiter', role: 'other', french: 'Bonjour ! Vous désirez ?', english: 'Hello! What would you like?' },
      { speaker: 'You', role: 'user', french: 'Bonjour. Je voudrais un café, s\'il vous plaît.', english: 'Hello. I would like a coffee, please.' },
      { speaker: 'Waiter', role: 'other', french: 'Très bien. Et avec ça ?', english: 'Very good. And with that?' },
      { speaker: 'You', role: 'user', french: 'Un croissant, s\'il vous plaît.', english: 'A croissant, please.' },
      { speaker: 'Waiter', role: 'other', french: 'Très bien. Un café et un croissant.', english: 'Very good. One coffee and one croissant.' },
      { speaker: '(later)', role: 'other', french: '...', english: '(Some time passes...)' },
      { speaker: 'You', role: 'user', french: "L'addition, s'il vous plaît.", english: 'The check, please.' },
      { speaker: 'Waiter', role: 'other', french: "Oui, bien sûr. C'est cinq euros, s'il vous plaît.", english: "Yes, of course. That's five euros, please." },
      { speaker: 'You', role: 'user', french: 'Voilà. Merci beaucoup !', english: 'Here you go. Thank you very much!' },
      { speaker: 'Waiter', role: 'other', french: 'Merci à vous. Bonne journée !', english: 'Thank you. Have a nice day!' },
      { speaker: 'You', role: 'user', french: 'Bonne journée !', english: 'Have a nice day!' },
    ],
  },

  // ── Conversation 4: Asking for Directions ────────────────────────────────────
  // Supplemental — covers Unit 7 vocabulary.

  {
    id: 'conv-directions',
    title: 'Asking for Directions',
    scenario: 'You are lost near the Eiffel Tower and need to find the nearest train station (la gare).',
    userRole: 'Tourist',
    unit: 'unit-7',
    requiredItems: ['v-excusez-moi', 'v-svp-formal', 'v-merci-beaucoup', 'v-ou-est', 'v-la-gare', 'v-tout-droit', 'v-a-gauche'],
    lines: [
      { speaker: 'You', role: 'user', french: 'Excusez-moi, monsieur. Où est la gare, s\'il vous plaît ?', english: 'Excuse me, sir. Where is the train station, please?' },
      { speaker: 'Passerby', role: 'other', french: 'La gare ? Elle est tout droit, puis à gauche.', english: 'The station? It\'s straight ahead, then to the left.' },
      { speaker: 'You', role: 'user', french: 'Tout droit, puis à gauche. D\'accord. C\'est loin ?', english: 'Straight ahead, then to the left. Okay. Is it far?' },
      { speaker: 'Passerby', role: 'other', french: 'Non, c\'est près d\'ici. Cinq minutes à pied.', english: "No, it's nearby. Five minutes on foot." },
      { speaker: 'You', role: 'user', french: 'Merci beaucoup, monsieur.', english: 'Thank you very much, sir.' },
      { speaker: 'Passerby', role: 'other', french: 'De rien. Bonne journée !', english: "You're welcome. Have a nice day!" },
    ],
  },

]
