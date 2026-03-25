import type { StudyItem } from './types'

// All vocabulary flashcard items.
// Verified against: french-docs study guides + Wikibooks French + Larousse.
// Each item is a French ↔ English flashcard tracked by spaced repetition.

export const vocabularyItems: StudyItem[] = [

  // ── Unit 1: Greetings & Survival Phrases ────────────────────────────────────

  { id: 'v-bonjour', type: 'vocabulary', french: 'Bonjour', english: 'Hello / Good day', hint: 'Used any time before evening. Safe in all situations.', tags: ['greeting', 'unit-1'], unit: 'unit-1' },
  { id: 'v-bonsoir', type: 'vocabulary', french: 'Bonsoir', english: 'Good evening', hint: 'Use after around 6 pm.', tags: ['greeting', 'unit-1'], unit: 'unit-1' },
  { id: 'v-salut', type: 'vocabulary', french: 'Salut', english: 'Hi / Bye (informal)', hint: 'Casual — use with friends and family only, not strangers.', tags: ['greeting', 'informal', 'unit-1'], unit: 'unit-1' },
  { id: 'v-au-revoir', type: 'vocabulary', french: 'Au revoir', english: 'Goodbye', tags: ['farewell', 'unit-1'], unit: 'unit-1' },
  { id: 'v-a-bientot', type: 'vocabulary', french: 'À bientôt', english: 'See you soon', tags: ['farewell', 'unit-1'], unit: 'unit-1' },
  { id: 'v-a-demain', type: 'vocabulary', french: 'À demain', english: 'See you tomorrow', tags: ['farewell', 'unit-1'], unit: 'unit-1' },
  { id: 'v-bonne-journee', type: 'vocabulary', french: 'Bonne journée', english: 'Have a nice day', hint: 'Said when parting during the day.', tags: ['farewell', 'unit-1'], unit: 'unit-1' },
  { id: 'v-merci', type: 'vocabulary', french: 'Merci', english: 'Thank you', tags: ['polite', 'unit-1'], unit: 'unit-1' },
  { id: 'v-merci-beaucoup', type: 'vocabulary', french: 'Merci beaucoup', english: 'Thank you very much', tags: ['polite', 'unit-1'], unit: 'unit-1' },
  { id: 'v-de-rien', type: 'vocabulary', french: 'De rien', english: "You're welcome", hint: 'Literally "it\'s nothing." Casual response to merci.', tags: ['polite', 'unit-1'], unit: 'unit-1' },
  { id: 'v-je-vous-en-prie', type: 'vocabulary', french: 'Je vous en prie', english: "You're welcome (formal)", hint: 'More formal than "de rien."', tags: ['polite', 'formal', 'unit-1'], unit: 'unit-1' },
  { id: 'v-svp-formal', type: 'vocabulary', french: "S'il vous plaît", english: 'Please (formal)', hint: 'Use with strangers and in shops. Literally "if it pleases you."', tags: ['polite', 'formal', 'unit-1'], unit: 'unit-1' },
  { id: 'v-stp-informal', type: 'vocabulary', french: "S'il te plaît", english: 'Please (informal)', hint: 'Use with friends and family.', tags: ['polite', 'informal', 'unit-1'], unit: 'unit-1' },
  { id: 'v-excusez-moi', type: 'vocabulary', french: 'Excusez-moi', english: 'Excuse me / I\'m sorry', hint: 'Use to get attention or to apologize. More formal than "pardon."', tags: ['polite', 'unit-1'], unit: 'unit-1' },
  { id: 'v-pardon', type: 'vocabulary', french: 'Pardon', english: 'Pardon / Sorry', hint: 'Used when you bump into someone or didn\'t hear something.', tags: ['polite', 'unit-1'], unit: 'unit-1' },
  { id: 'v-desole', type: 'vocabulary', french: 'Désolé(e)', english: 'Sorry (sincere apology)', hint: 'Add -e if you are female: Désolée.', tags: ['polite', 'unit-1'], unit: 'unit-1' },
  { id: 'v-enchante', type: 'vocabulary', french: 'Enchanté(e)', english: 'Nice to meet you', hint: 'Add -e if you are female: Enchantée.', tags: ['greeting', 'unit-1'], unit: 'unit-1' },
  { id: 'v-oui', type: 'vocabulary', french: 'Oui', english: 'Yes', tags: ['basic', 'unit-1'], unit: 'unit-1' },
  { id: 'v-non', type: 'vocabulary', french: 'Non', english: 'No', tags: ['basic', 'unit-1'], unit: 'unit-1' },
  { id: 'v-je-ne-comprends-pas', type: 'vocabulary', french: 'Je ne comprends pas', english: "I don't understand", tags: ['survival', 'unit-1'], unit: 'unit-1' },
  { id: 'v-pouvez-vous-repeter', type: 'vocabulary', french: 'Pouvez-vous répéter ?', english: 'Can you repeat that?', hint: 'Essential phrase — use it without hesitation.', tags: ['survival', 'unit-1'], unit: 'unit-1' },
  { id: 'v-parlez-plus-lentement', type: 'vocabulary', french: 'Parlez plus lentement, s\'il vous plaît.', english: 'Please speak more slowly.', tags: ['survival', 'unit-1'], unit: 'unit-1' },
  { id: 'v-parlez-vous-anglais', type: 'vocabulary', french: 'Parlez-vous anglais ?', english: 'Do you speak English?', tags: ['survival', 'unit-1'], unit: 'unit-1' },
  { id: 'v-je-mappelle', type: 'vocabulary', french: 'Je m\'appelle...', english: 'My name is...', hint: 'Literally "I call myself..."', tags: ['introduction', 'unit-1'], unit: 'unit-1' },
  { id: 'v-cava-question', type: 'vocabulary', french: 'Ça va ?', english: "How are you? / How's it going?", hint: 'Informal. Literally "Does it go?"', tags: ['greeting', 'informal', 'unit-1'], unit: 'unit-1' },
  { id: 'v-cava-response', type: 'vocabulary', french: 'Ça va bien.', english: "I'm doing well.", tags: ['greeting', 'unit-1'], unit: 'unit-1' },
  { id: 'v-pas-mal', type: 'vocabulary', french: 'Pas mal.', english: 'Not bad.', tags: ['greeting', 'unit-1'], unit: 'unit-1' },
  { id: 'v-comme-ci-comme-ca', type: 'vocabulary', french: 'Comme ci, comme ça.', english: 'So-so.', tags: ['greeting', 'unit-1'], unit: 'unit-1' },
  { id: 'v-tres-bien', type: 'vocabulary', french: 'Très bien, merci.', english: 'Very well, thank you.', tags: ['greeting', 'unit-1'], unit: 'unit-1' },

  // ── Unit 2: Être & Describing People ────────────────────────────────────────

  // être conjugations
  { id: 'v-je-suis', type: 'vocabulary', french: 'je suis', english: 'I am', hint: 'être (to be)', tags: ['verb', 'etre', 'conjugation', 'unit-2'], unit: 'unit-2' },
  { id: 'v-tu-es', type: 'vocabulary', french: 'tu es', english: 'you are (informal)', hint: 'être (to be)', tags: ['verb', 'etre', 'conjugation', 'unit-2'], unit: 'unit-2' },
  { id: 'v-il-elle-est', type: 'vocabulary', french: 'il / elle est', english: 'he / she is', hint: 'être (to be)', tags: ['verb', 'etre', 'conjugation', 'unit-2'], unit: 'unit-2' },
  { id: 'v-nous-sommes', type: 'vocabulary', french: 'nous sommes', english: 'we are', hint: 'être (to be)', tags: ['verb', 'etre', 'conjugation', 'unit-2'], unit: 'unit-2' },
  { id: 'v-vous-etes', type: 'vocabulary', french: 'vous êtes', english: 'you are (formal / plural)', hint: 'être (to be)', tags: ['verb', 'etre', 'conjugation', 'unit-2'], unit: 'unit-2' },
  { id: 'v-ils-elles-sont', type: 'vocabulary', french: 'ils / elles sont', english: 'they are', hint: 'être (to be) — ils = mixed/male group, elles = all female group', tags: ['verb', 'etre', 'conjugation', 'unit-2'], unit: 'unit-2' },

  // Personality adjectives (verified from study-guide-identifying-describing.md)
  { id: 'v-timide', type: 'vocabulary', french: 'timide', english: 'shy', hint: 'Same form for masculine and feminine — already ends in -e.', tags: ['adjective', 'personality', 'unit-2'], unit: 'unit-2' },
  { id: 'v-extraverti', type: 'vocabulary', french: 'extraverti(e)', english: 'outgoing / extroverted', hint: 'Masculine: extraverti. Feminine: extravertie.', tags: ['adjective', 'personality', 'unit-2'], unit: 'unit-2' },
  { id: 'v-gentil', type: 'vocabulary', french: 'gentil(le)', english: 'nice / kind', hint: 'Doubles the l for feminine: gentille.', tags: ['adjective', 'personality', 'unit-2'], unit: 'unit-2' },
  { id: 'v-mechant', type: 'vocabulary', french: 'méchant(e)', english: 'mean / nasty', tags: ['adjective', 'personality', 'unit-2'], unit: 'unit-2' },
  { id: 'v-intelligent', type: 'vocabulary', french: 'intelligent(e)', english: 'smart / intelligent', tags: ['adjective', 'personality', 'unit-2'], unit: 'unit-2' },
  { id: 'v-bete', type: 'vocabulary', french: 'bête', english: 'dumb / stupid', hint: 'Same form for masculine and feminine.', tags: ['adjective', 'personality', 'unit-2'], unit: 'unit-2' },

  // Appearance adjectives
  { id: 'v-grand', type: 'vocabulary', french: 'grand(e)', english: 'tall / big', tags: ['adjective', 'appearance', 'unit-2'], unit: 'unit-2' },
  { id: 'v-petit', type: 'vocabulary', french: 'petit(e)', english: 'short / small', hint: 'Pronunciation: petit (peh-TEE), petite (peh-TEET) — the t is heard in feminine.', tags: ['adjective', 'appearance', 'unit-2'], unit: 'unit-2' },
  { id: 'v-gros', type: 'vocabulary', french: 'gros(se)', english: 'fat / large', hint: 'Doubles the s for feminine: grosse.', tags: ['adjective', 'appearance', 'unit-2'], unit: 'unit-2' },
  { id: 'v-mince', type: 'vocabulary', french: 'mince', english: 'thin / slim', hint: 'Same form for masculine and feminine.', tags: ['adjective', 'appearance', 'unit-2'], unit: 'unit-2' },
  { id: 'v-jeune', type: 'vocabulary', french: 'jeune', english: 'young', hint: 'Same form for masculine and feminine.', tags: ['adjective', 'appearance', 'unit-2'], unit: 'unit-2' },
  { id: 'v-blond', type: 'vocabulary', french: 'blond(e)', english: 'blond', tags: ['adjective', 'appearance', 'unit-2'], unit: 'unit-2' },
  { id: 'v-brun', type: 'vocabulary', french: 'brun(e)', english: 'brown-haired / brunette', tags: ['adjective', 'appearance', 'unit-2'], unit: 'unit-2' },
  { id: 'v-roux', type: 'vocabulary', french: 'roux / rousse', english: 'red-haired', hint: 'Masculine: roux. Feminine: rousse.', tags: ['adjective', 'appearance', 'unit-2'], unit: 'unit-2' },

  // Relationship status
  { id: 'v-marie', type: 'vocabulary', french: 'marié(e)', english: 'married', tags: ['adjective', 'status', 'unit-2'], unit: 'unit-2' },
  { id: 'v-celibataire', type: 'vocabulary', french: 'célibataire', english: 'single', hint: 'Same form for masculine and feminine.', tags: ['adjective', 'status', 'unit-2'], unit: 'unit-2' },
  { id: 'v-divorce', type: 'vocabulary', french: 'divorcé(e)', english: 'divorced', tags: ['adjective', 'status', 'unit-2'], unit: 'unit-2' },
  { id: 'v-veuf', type: 'vocabulary', french: 'veuf / veuve', english: 'widowed', hint: 'Masculine: veuf. Feminine: veuve.', tags: ['adjective', 'status', 'unit-2'], unit: 'unit-2' },

  // Other unit 2 vocabulary
  { id: 'v-ami', type: 'vocabulary', french: 'ami(e)', english: 'friend', hint: 'Masculine: ami. Feminine: amie.', tags: ['noun', 'unit-2'], unit: 'unit-2' },
  { id: 'v-etudiant', type: 'vocabulary', french: 'étudiant(e)', english: 'student', tags: ['noun', 'unit-2'], unit: 'unit-2' },
  { id: 'v-professeur', type: 'vocabulary', french: 'professeur', english: 'teacher / professor', hint: 'No article with professions: Elle est professeur (not une professeur).', tags: ['noun', 'profession', 'unit-2'], unit: 'unit-2' },
  { id: 'v-jumeaux', type: 'vocabulary', french: 'jumeaux / jumelles', english: 'twins', hint: 'jumeaux = male twins or mixed group. jumelles = female twins only.', tags: ['noun', 'unit-2'], unit: 'unit-2' },
  { id: 'v-meilleur-ami', type: 'vocabulary', french: 'mon meilleur ami / ma meilleure amie', english: 'my best friend', hint: 'mon meilleur ami (male friend), ma meilleure amie (female friend).', tags: ['phrase', 'unit-2'], unit: 'unit-2' },

  // ── Unit 3: Story Vocabulary ─────────────────────────────────────────────────
  // Source: study-guide-reading-strategies.md — "Qui est-ce?" story vocabulary

  { id: 'v-qui-est-ce', type: 'vocabulary', french: 'Qui est-ce ?', english: 'Who is it? / Who is this?', tags: ['phrase', 'question', 'unit-3'], unit: 'unit-3' },
  { id: 'v-je-regrette', type: 'vocabulary', french: 'Je regrette.', english: "I'm sorry. / I regret.", hint: 'Used to apologize or express regret.', tags: ['phrase', 'polite', 'unit-3'], unit: 'unit-3' },
  { id: 'v-ecoutez', type: 'vocabulary', french: 'Écoutez !', english: 'Listen!', hint: 'Formal plural command — écoutez (you all, listen!).', tags: ['phrase', 'unit-3'], unit: 'unit-3' },
  { id: 'v-comment', type: 'vocabulary', french: 'Comment ?', english: 'What? / Pardon?', hint: 'Used when you didn\'t understand. Also means "how."', tags: ['phrase', 'unit-3'], unit: 'unit-3' },
  { id: 'v-mais', type: 'vocabulary', french: 'Mais', english: 'But', tags: ['connector', 'unit-3'], unit: 'unit-3' },
  { id: 'v-voila', type: 'vocabulary', french: 'Voilà', english: 'There you go / Here is / Ta-da', hint: 'Very versatile: used to point things out or present something.', tags: ['phrase', 'unit-3'], unit: 'unit-3' },
  { id: 'v-je-vois-double', type: 'vocabulary', french: 'Je vois double !', english: "I'm seeing double!", tags: ['phrase', 'story', 'unit-3'], unit: 'unit-3' },
  { id: 'v-quelle-ressemblance', type: 'vocabulary', french: 'Quelle ressemblance !', english: 'What a resemblance!', tags: ['phrase', 'exclamation', 'unit-3'], unit: 'unit-3' },
  { id: 'v-soeur', type: 'vocabulary', french: 'la sœur', english: 'the sister', tags: ['noun', 'family', 'unit-3'], unit: 'unit-3' },
  { id: 'v-frere', type: 'vocabulary', french: 'le frère', english: 'the brother', tags: ['noun', 'family', 'unit-3'], unit: 'unit-3' },
  { id: 'v-pauvre', type: 'vocabulary', french: 'pauvre', english: 'poor (as in "poor you") / poor (not wealthy)', hint: 'Context: "Mon pauvre David!" = My poor David! (sympathetic)', tags: ['adjective', 'unit-3'], unit: 'unit-3' },
  { id: 'v-meme', type: 'vocabulary', french: 'même', english: 'same', hint: 'dans le même cours = in the same class', tags: ['adjective', 'unit-3'], unit: 'unit-3' },
  { id: 'v-surpris', type: 'vocabulary', french: 'surpris(e)', english: 'surprised', tags: ['adjective', 'unit-3'], unit: 'unit-3' },
  { id: 'v-comprendre', type: 'vocabulary', french: 'comprendre', english: 'to understand', hint: 'je comprends / vous comprenez / je ne comprends pas', tags: ['verb', 'unit-3'], unit: 'unit-3' },
  { id: 'v-je-ne-sais-pas', type: 'vocabulary', french: 'Je ne sais pas.', english: "I don't know.", tags: ['phrase', 'survival', 'unit-3'], unit: 'unit-3' },
  { id: 'v-maintenant', type: 'vocabulary', french: 'maintenant', english: 'now', tags: ['adverb', 'unit-3'], unit: 'unit-3' },
  { id: 'v-musee', type: 'vocabulary', french: 'le musée', english: 'the museum', tags: ['noun', 'place', 'unit-3'], unit: 'unit-3' },
  { id: 'v-cours', type: 'vocabulary', french: 'le cours', english: 'the class / course', tags: ['noun', 'school', 'unit-3'], unit: 'unit-3' },

  // ── Unit 4: Avoir & Aller ────────────────────────────────────────────────────

  // avoir conjugations (verified: standard French grammar)
  { id: 'v-jai', type: 'vocabulary', french: "j'ai", english: 'I have', hint: 'avoir (to have)', tags: ['verb', 'avoir', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-tu-as', type: 'vocabulary', french: 'tu as', english: 'you have', hint: 'avoir (to have)', tags: ['verb', 'avoir', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-il-a', type: 'vocabulary', french: 'il / elle a', english: 'he / she has', hint: 'avoir (to have)', tags: ['verb', 'avoir', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-nous-avons', type: 'vocabulary', french: 'nous avons', english: 'we have', hint: 'avoir (to have)', tags: ['verb', 'avoir', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-vous-avez', type: 'vocabulary', french: 'vous avez', english: 'you have', hint: 'avoir (to have)', tags: ['verb', 'avoir', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-ils-ont', type: 'vocabulary', french: 'ils / elles ont', english: 'they have', hint: 'avoir (to have)', tags: ['verb', 'avoir', 'conjugation', 'unit-4'], unit: 'unit-4' },

  // avoir expressions
  { id: 'v-jai-faim', type: 'vocabulary', french: "J'ai faim.", english: "I'm hungry.", hint: 'Literally "I have hunger." Age and hunger/thirst use avoir in French.', tags: ['phrase', 'avoir', 'unit-4'], unit: 'unit-4' },
  { id: 'v-jai-soif', type: 'vocabulary', french: "J'ai soif.", english: "I'm thirsty.", hint: 'Literally "I have thirst."', tags: ['phrase', 'avoir', 'unit-4'], unit: 'unit-4' },
  { id: 'v-jai-ans', type: 'vocabulary', french: "J'ai ___ ans.", english: 'I am ___ years old.', hint: 'Literally "I have ___ years." Age always uses avoir, never être.', tags: ['phrase', 'avoir', 'unit-4'], unit: 'unit-4' },
  { id: 'v-jai-raison', type: 'vocabulary', french: "J'ai raison.", english: "I'm right.", hint: 'Literally "I have reason."', tags: ['phrase', 'avoir', 'unit-4'], unit: 'unit-4' },

  // aller conjugations (verified: standard French grammar)
  { id: 'v-je-vais', type: 'vocabulary', french: 'je vais', english: 'I go / I am going', hint: 'aller (to go)', tags: ['verb', 'aller', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-tu-vas', type: 'vocabulary', french: 'tu vas', english: 'you go / you are going', hint: 'aller (to go)', tags: ['verb', 'aller', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-il-va', type: 'vocabulary', french: 'il / elle va', english: 'he / she goes', hint: 'aller (to go)', tags: ['verb', 'aller', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-nous-allons', type: 'vocabulary', french: 'nous allons', english: 'we go / we are going', hint: 'aller (to go)', tags: ['verb', 'aller', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-vous-allez', type: 'vocabulary', french: 'vous allez', english: 'you go / you are going', hint: 'aller (to go)', tags: ['verb', 'aller', 'conjugation', 'unit-4'], unit: 'unit-4' },
  { id: 'v-ils-vont', type: 'vocabulary', french: 'ils / elles vont', english: 'they go / they are going', hint: 'aller (to go)', tags: ['verb', 'aller', 'conjugation', 'unit-4'], unit: 'unit-4' },

  // aller expressions
  { id: 'v-je-vais-bien', type: 'vocabulary', french: 'Je vais bien.', english: "I'm doing well.", hint: 'Literally "I go well." This is how aller is used for "how are you."', tags: ['phrase', 'aller', 'unit-4'], unit: 'unit-4' },

  // ── Unit 5: Faire, Vouloir, Pouvoir, Prendre ─────────────────────────────────

  // faire conjugations (verified: standard French grammar)
  { id: 'v-je-fais', type: 'vocabulary', french: 'je fais', english: 'I do / I make', hint: 'faire (to do / to make)', tags: ['verb', 'faire', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-tu-fais', type: 'vocabulary', french: 'tu fais', english: 'you do / you make', hint: 'faire (to do / to make)', tags: ['verb', 'faire', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-il-fait', type: 'vocabulary', french: 'il / elle fait', english: 'he / she does / makes', hint: 'faire (to do / to make)', tags: ['verb', 'faire', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-nous-faisons', type: 'vocabulary', french: 'nous faisons', english: 'we do / we make', hint: 'faire (to do / to make)', tags: ['verb', 'faire', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-vous-faites', type: 'vocabulary', french: 'vous faites', english: 'you do / you make', hint: 'Irregular — NOT "vous faisez."', tags: ['verb', 'faire', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-ils-font', type: 'vocabulary', french: 'ils / elles font', english: 'they do / they make', hint: 'faire (to do / to make)', tags: ['verb', 'faire', 'conjugation', 'unit-5'], unit: 'unit-5' },

  // faire expressions
  { id: 'v-il-fait-beau', type: 'vocabulary', french: 'Il fait beau.', english: "It's nice weather.", hint: 'Weather always uses il fait: il fait chaud (hot), il fait froid (cold).', tags: ['phrase', 'faire', 'weather', 'unit-5'], unit: 'unit-5' },
  { id: 'v-il-fait-chaud', type: 'vocabulary', french: 'Il fait chaud.', english: "It's hot.", tags: ['phrase', 'faire', 'weather', 'unit-5'], unit: 'unit-5' },
  { id: 'v-il-fait-froid', type: 'vocabulary', french: 'Il fait froid.', english: "It's cold.", tags: ['phrase', 'faire', 'weather', 'unit-5'], unit: 'unit-5' },

  // vouloir conjugations (verified: standard French grammar)
  { id: 'v-je-veux', type: 'vocabulary', french: 'je veux', english: 'I want', hint: 'vouloir (to want) — use je voudrais (I would like) when ordering food, it is more polite.', tags: ['verb', 'vouloir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-tu-veux', type: 'vocabulary', french: 'tu veux', english: 'you want', hint: 'vouloir (to want)', tags: ['verb', 'vouloir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-il-veut', type: 'vocabulary', french: 'il / elle veut', english: 'he / she wants', hint: 'vouloir (to want)', tags: ['verb', 'vouloir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-nous-voulons', type: 'vocabulary', french: 'nous voulons', english: 'we want', hint: 'vouloir (to want)', tags: ['verb', 'vouloir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-vous-voulez', type: 'vocabulary', french: 'vous voulez', english: 'you want', hint: 'vouloir (to want)', tags: ['verb', 'vouloir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-ils-veulent', type: 'vocabulary', french: 'ils / elles veulent', english: 'they want', hint: 'vouloir (to want)', tags: ['verb', 'vouloir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-je-voudrais', type: 'vocabulary', french: 'Je voudrais...', english: 'I would like...', hint: 'Polite form of vouloir. Always use this when ordering — NOT "je veux."', tags: ['phrase', 'vouloir', 'cafe', 'unit-5'], unit: 'unit-5' },

  // pouvoir conjugations (verified: standard French grammar)
  { id: 'v-je-peux', type: 'vocabulary', french: 'je peux', english: 'I can', hint: 'pouvoir (can / to be able)', tags: ['verb', 'pouvoir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-tu-peux', type: 'vocabulary', french: 'tu peux', english: 'you can', hint: 'pouvoir (can / to be able)', tags: ['verb', 'pouvoir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-il-peut', type: 'vocabulary', french: 'il / elle peut', english: 'he / she can', hint: 'pouvoir (can / to be able)', tags: ['verb', 'pouvoir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-nous-pouvons', type: 'vocabulary', french: 'nous pouvons', english: 'we can', hint: 'pouvoir (can / to be able)', tags: ['verb', 'pouvoir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-vous-pouvez', type: 'vocabulary', french: 'vous pouvez', english: 'you can', hint: 'pouvoir (can / to be able)', tags: ['verb', 'pouvoir', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-ils-peuvent', type: 'vocabulary', french: 'ils / elles peuvent', english: 'they can', hint: 'pouvoir (can / to be able)', tags: ['verb', 'pouvoir', 'conjugation', 'unit-5'], unit: 'unit-5' },

  // prendre conjugations (verified: standard French grammar)
  { id: 'v-je-prends', type: 'vocabulary', french: 'je prends', english: 'I take', hint: 'prendre (to take)', tags: ['verb', 'prendre', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-tu-prends', type: 'vocabulary', french: 'tu prends', english: 'you take', hint: 'prendre (to take)', tags: ['verb', 'prendre', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-il-prend', type: 'vocabulary', french: 'il / elle prend', english: 'he / she takes', hint: 'prendre (to take)', tags: ['verb', 'prendre', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-nous-prenons', type: 'vocabulary', french: 'nous prenons', english: 'we take', hint: 'prendre (to take)', tags: ['verb', 'prendre', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-vous-prenez', type: 'vocabulary', french: 'vous prenez', english: 'you take', hint: 'prendre (to take)', tags: ['verb', 'prendre', 'conjugation', 'unit-5'], unit: 'unit-5' },
  { id: 'v-ils-prennent', type: 'vocabulary', french: 'ils / elles prennent', english: 'they take', hint: 'Irregular — double n: prennent.', tags: ['verb', 'prendre', 'conjugation', 'unit-5'], unit: 'unit-5' },

  // ── Unit 6: Numbers, Days & Months ──────────────────────────────────────────
  // Verified: Wikibooks French/Vocabulary/Dates, time, and numbers

  { id: 'v-zero', type: 'vocabulary', french: 'zéro', english: 'zero', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-un', type: 'vocabulary', french: 'un / une', english: 'one', hint: 'un (masculine), une (feminine).', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-deux', type: 'vocabulary', french: 'deux', english: 'two', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-trois', type: 'vocabulary', french: 'trois', english: 'three', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-quatre', type: 'vocabulary', french: 'quatre', english: 'four', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-cinq', type: 'vocabulary', french: 'cinq', english: 'five', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-six', type: 'vocabulary', french: 'six', english: 'six', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-sept', type: 'vocabulary', french: 'sept', english: 'seven', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-huit', type: 'vocabulary', french: 'huit', english: 'eight', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-neuf', type: 'vocabulary', french: 'neuf', english: 'nine', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-dix', type: 'vocabulary', french: 'dix', english: 'ten', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-onze', type: 'vocabulary', french: 'onze', english: 'eleven', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-douze', type: 'vocabulary', french: 'douze', english: 'twelve', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-treize', type: 'vocabulary', french: 'treize', english: 'thirteen', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-quatorze', type: 'vocabulary', french: 'quatorze', english: 'fourteen', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-quinze', type: 'vocabulary', french: 'quinze', english: 'fifteen', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-seize', type: 'vocabulary', french: 'seize', english: 'sixteen', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-dix-sept', type: 'vocabulary', french: 'dix-sept', english: 'seventeen', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-dix-huit', type: 'vocabulary', french: 'dix-huit', english: 'eighteen', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-dix-neuf', type: 'vocabulary', french: 'dix-neuf', english: 'nineteen', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-vingt', type: 'vocabulary', french: 'vingt', english: 'twenty', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-vingt-et-un', type: 'vocabulary', french: 'vingt et un', english: 'twenty-one', hint: 'Note "et un" — only 21, 31, 41, 51, 61, 71 use "et."', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-trente', type: 'vocabulary', french: 'trente', english: 'thirty', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-quarante', type: 'vocabulary', french: 'quarante', english: 'forty', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-cinquante', type: 'vocabulary', french: 'cinquante', english: 'fifty', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-soixante', type: 'vocabulary', french: 'soixante', english: 'sixty', tags: ['number', 'unit-6'], unit: 'unit-6' },
  { id: 'v-soixante-dix', type: 'vocabulary', french: 'soixante-dix', english: 'seventy', hint: 'Literally "sixty-ten." 71 = soixante-onze, 72 = soixante-douze, etc.', tags: ['number', 'tricky', 'unit-6'], unit: 'unit-6' },
  { id: 'v-quatre-vingts', type: 'vocabulary', french: 'quatre-vingts', english: 'eighty', hint: 'Literally "four-twenties." Drops the -s when followed by another number: quatre-vingt-un.', tags: ['number', 'tricky', 'unit-6'], unit: 'unit-6' },
  { id: 'v-quatre-vingt-dix', type: 'vocabulary', french: 'quatre-vingt-dix', english: 'ninety', hint: 'Literally "four-twenty-ten." 91 = quatre-vingt-onze, 92 = quatre-vingt-douze.', tags: ['number', 'tricky', 'unit-6'], unit: 'unit-6' },
  { id: 'v-cent', type: 'vocabulary', french: 'cent', english: 'one hundred', tags: ['number', 'unit-6'], unit: 'unit-6' },

  // Days of the week (not capitalized in French)
  { id: 'v-lundi', type: 'vocabulary', french: 'lundi', english: 'Monday', hint: 'Days are not capitalized in French.', tags: ['day', 'unit-6'], unit: 'unit-6' },
  { id: 'v-mardi', type: 'vocabulary', french: 'mardi', english: 'Tuesday', tags: ['day', 'unit-6'], unit: 'unit-6' },
  { id: 'v-mercredi', type: 'vocabulary', french: 'mercredi', english: 'Wednesday', tags: ['day', 'unit-6'], unit: 'unit-6' },
  { id: 'v-jeudi', type: 'vocabulary', french: 'jeudi', english: 'Thursday', tags: ['day', 'unit-6'], unit: 'unit-6' },
  { id: 'v-vendredi', type: 'vocabulary', french: 'vendredi', english: 'Friday', tags: ['day', 'unit-6'], unit: 'unit-6' },
  { id: 'v-samedi', type: 'vocabulary', french: 'samedi', english: 'Saturday', tags: ['day', 'unit-6'], unit: 'unit-6' },
  { id: 'v-dimanche', type: 'vocabulary', french: 'dimanche', english: 'Sunday', tags: ['day', 'unit-6'], unit: 'unit-6' },

  // Months (not capitalized in French)
  { id: 'v-janvier', type: 'vocabulary', french: 'janvier', english: 'January', hint: 'Months are not capitalized in French.', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-fevrier', type: 'vocabulary', french: 'février', english: 'February', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-mars', type: 'vocabulary', french: 'mars', english: 'March', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-avril', type: 'vocabulary', french: 'avril', english: 'April', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-mai', type: 'vocabulary', french: 'mai', english: 'May', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-juin', type: 'vocabulary', french: 'juin', english: 'June', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-juillet', type: 'vocabulary', french: 'juillet', english: 'July', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-aout', type: 'vocabulary', french: 'août', english: 'August', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-septembre', type: 'vocabulary', french: 'septembre', english: 'September', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-octobre', type: 'vocabulary', french: 'octobre', english: 'October', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-novembre', type: 'vocabulary', french: 'novembre', english: 'November', tags: ['month', 'unit-6'], unit: 'unit-6' },
  { id: 'v-decembre', type: 'vocabulary', french: 'décembre', english: 'December', tags: ['month', 'unit-6'], unit: 'unit-6' },

  // ── Unit 7: Questions & Directions ──────────────────────────────────────────
  // Verified: Wikibooks French/Grammar/Sentences + Preply/LingoCulture direction guides

  // Question words
  { id: 'v-ou', type: 'vocabulary', french: 'Où ?', english: 'Where?', tags: ['question-word', 'unit-7'], unit: 'unit-7' },
  { id: 'v-quand', type: 'vocabulary', french: 'Quand ?', english: 'When?', tags: ['question-word', 'unit-7'], unit: 'unit-7' },
  { id: 'v-pourquoi', type: 'vocabulary', french: 'Pourquoi ?', english: 'Why?', tags: ['question-word', 'unit-7'], unit: 'unit-7' },
  { id: 'v-comment2', type: 'vocabulary', french: 'Comment ?', english: 'How?', hint: 'Also used as "What? / Pardon?" when you didn\'t hear.', tags: ['question-word', 'unit-7'], unit: 'unit-7' },
  { id: 'v-qui', type: 'vocabulary', french: 'Qui ?', english: 'Who?', tags: ['question-word', 'unit-7'], unit: 'unit-7' },
  { id: 'v-combien', type: 'vocabulary', french: 'Combien ?', english: 'How much? / How many?', tags: ['question-word', 'unit-7'], unit: 'unit-7' },
  { id: 'v-quest-ce-que', type: 'vocabulary', french: "Qu'est-ce que c'est ?", english: 'What is it? / What is this?', hint: "The most common way to ask 'what is this' in French.", tags: ['question-word', 'unit-7'], unit: 'unit-7' },

  // Directions
  { id: 'v-a-droite', type: 'vocabulary', french: 'à droite', english: 'to the right', tags: ['direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-a-gauche', type: 'vocabulary', french: 'à gauche', english: 'to the left', tags: ['direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-tout-droit', type: 'vocabulary', french: 'tout droit', english: 'straight ahead', tags: ['direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-en-face-de', type: 'vocabulary', french: 'en face de', english: 'across from / opposite', tags: ['direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-a-cote-de', type: 'vocabulary', french: 'à côté de', english: 'next to / beside', tags: ['direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-derriere', type: 'vocabulary', french: 'derrière', english: 'behind', tags: ['direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-devant', type: 'vocabulary', french: 'devant', english: 'in front of', tags: ['direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-pres-de', type: 'vocabulary', french: 'près de', english: 'near / close to', tags: ['direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-loin-de', type: 'vocabulary', french: 'loin de', english: 'far from', tags: ['direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-entre', type: 'vocabulary', french: 'entre', english: 'between', tags: ['direction', 'unit-7'], unit: 'unit-7' },

  // Places
  { id: 'v-la-gare', type: 'vocabulary', french: 'la gare', english: 'the train station', tags: ['place', 'unit-7'], unit: 'unit-7' },
  { id: 'v-la-pharmacie', type: 'vocabulary', french: 'la pharmacie', english: 'the pharmacy', hint: 'Cognate with English "pharmacy."', tags: ['place', 'unit-7'], unit: 'unit-7' },
  { id: 'v-l-hopital', type: 'vocabulary', french: "l'hôpital", english: 'the hospital', hint: 'Cognate: hôpital → hospital (the ô replaces the s).', tags: ['place', 'unit-7'], unit: 'unit-7' },
  { id: 'v-la-boulangerie', type: 'vocabulary', french: 'la boulangerie', english: 'the bakery', hint: 'Where to buy baguettes and croissants.', tags: ['place', 'unit-7'], unit: 'unit-7' },
  { id: 'v-le-restaurant', type: 'vocabulary', french: 'le restaurant', english: 'the restaurant', hint: 'Cognate — same word.', tags: ['place', 'unit-7'], unit: 'unit-7' },
  { id: 'v-la-rue', type: 'vocabulary', french: 'la rue', english: 'the street', tags: ['place', 'unit-7'], unit: 'unit-7' },
  { id: 'v-le-marche', type: 'vocabulary', french: 'le marché', english: 'the market', tags: ['place', 'unit-7'], unit: 'unit-7' },

  // Direction phrases
  { id: 'v-ou-est', type: 'vocabulary', french: 'Où est... ?', english: 'Where is...?', hint: 'Use for one thing: Où est la gare?', tags: ['phrase', 'direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-ou-sont', type: 'vocabulary', french: 'Où sont... ?', english: 'Where are...?', hint: 'Use for multiple things: Où sont les toilettes?', tags: ['phrase', 'direction', 'unit-7'], unit: 'unit-7' },
  { id: 'v-ou-toilettes', type: 'vocabulary', french: 'Où sont les toilettes ?', english: 'Where is the bathroom?', hint: 'Essential survival phrase!', tags: ['phrase', 'survival', 'unit-7'], unit: 'unit-7' },

  // ── Unit 8: Café & Food ──────────────────────────────────────────────────────
  // Verified: Wikibooks French/Vocabulary/Food + standard French café vocabulary

  { id: 'v-le-cafe', type: 'vocabulary', french: 'le café', english: 'coffee / the café', hint: 'Both "coffee" and "the café." Masculine noun.', tags: ['food', 'drink', 'unit-8'], unit: 'unit-8' },
  { id: 'v-le-the', type: 'vocabulary', french: 'le thé', english: 'tea', tags: ['drink', 'unit-8'], unit: 'unit-8' },
  { id: 'v-l-eau', type: 'vocabulary', french: "l'eau", english: 'water', hint: 'Feminine: une bouteille d\'eau (a bottle of water).', tags: ['drink', 'unit-8'], unit: 'unit-8' },
  { id: 'v-le-lait', type: 'vocabulary', french: 'le lait', english: 'milk', tags: ['drink', 'unit-8'], unit: 'unit-8' },
  { id: 'v-le-jus-dorange', type: 'vocabulary', french: "le jus d'orange", english: 'orange juice', tags: ['drink', 'unit-8'], unit: 'unit-8' },
  { id: 'v-le-pain', type: 'vocabulary', french: 'le pain', english: 'bread', hint: 'la baguette is a type of pain.', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-la-baguette', type: 'vocabulary', french: 'la baguette', english: 'baguette (French bread)', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-le-croissant', type: 'vocabulary', french: 'le croissant', english: 'croissant', hint: 'Same word in English! Masculine noun.', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-le-fromage', type: 'vocabulary', french: 'le fromage', english: 'cheese', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-la-salade', type: 'vocabulary', french: 'la salade', english: 'salad', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-la-crepe', type: 'vocabulary', french: 'la crêpe', english: 'crêpe', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-l-oeuf', type: 'vocabulary', french: "l'œuf", english: 'egg', hint: 'Masculine. Plural: les œufs.', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-la-soupe', type: 'vocabulary', french: 'la soupe', english: 'soup', hint: 'Cognate with English.', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-le-dessert', type: 'vocabulary', french: 'le dessert', english: 'dessert', hint: 'Cognate — same word.', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-la-glace', type: 'vocabulary', french: 'la glace', english: 'ice cream / ice', tags: ['food', 'unit-8'], unit: 'unit-8' },
  { id: 'v-le-gateau', type: 'vocabulary', french: 'le gâteau', english: 'cake', tags: ['food', 'unit-8'], unit: 'unit-8' },

  // Café phrases
  { id: 'v-l-addition', type: 'vocabulary', french: "L'addition, s'il vous plaît.", english: 'The check / bill, please.', hint: 'Essential when leaving a restaurant.', tags: ['phrase', 'cafe', 'unit-8'], unit: 'unit-8' },
  { id: 'v-une-table', type: 'vocabulary', french: 'Une table pour deux, s\'il vous plaît.', english: 'A table for two, please.', tags: ['phrase', 'cafe', 'unit-8'], unit: 'unit-8' },
  { id: 'v-avez-vous', type: 'vocabulary', french: 'Avez-vous... ?', english: 'Do you have...?', tags: ['phrase', 'question', 'unit-8'], unit: 'unit-8' },
  { id: 'v-combien-coute', type: 'vocabulary', french: 'Combien ça coûte ?', english: 'How much does it cost?', tags: ['phrase', 'shopping', 'unit-8'], unit: 'unit-8' },
  { id: 'v-c-est-combien', type: 'vocabulary', french: "C'est combien ?", english: 'How much is it?', hint: 'Shorter, more casual version of "Combien ça coûte?"', tags: ['phrase', 'shopping', 'unit-8'], unit: 'unit-8' },
  { id: 'v-le-menu', type: 'vocabulary', french: 'le menu', english: 'the menu', hint: 'Cognate. Ask for it: "Le menu, s\'il vous plaît."', tags: ['noun', 'cafe', 'unit-8'], unit: 'unit-8' },

  // ── Unit 9: Family ───────────────────────────────────────────────────────────
  // Verified: Wikibooks French/Vocabulary/Family + Larousse

  { id: 'v-la-famille', type: 'vocabulary', french: 'la famille', english: 'the family', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-le-pere', type: 'vocabulary', french: 'le père', english: 'the father', hint: 'Informal: papa', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-la-mere', type: 'vocabulary', french: 'la mère', english: 'the mother', hint: 'Informal: maman', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-le-frere2', type: 'vocabulary', french: 'le frère', english: 'the brother', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-la-soeur2', type: 'vocabulary', french: 'la sœur', english: 'the sister', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-les-parents', type: 'vocabulary', french: 'les parents', english: 'the parents', hint: 'Can also mean "relatives" in broader context.', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-les-enfants', type: 'vocabulary', french: 'les enfants', english: 'the children', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-le-fils', type: 'vocabulary', french: 'le fils', english: 'the son', hint: 'Pronounced like "feese."', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-la-fille', type: 'vocabulary', french: 'la fille', english: 'the daughter / the girl', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-le-mari', type: 'vocabulary', french: 'le mari', english: 'the husband', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-la-femme', type: 'vocabulary', french: 'la femme', english: 'the wife / the woman', hint: 'Context: ma femme = my wife. une femme = a woman.', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-le-grand-pere', type: 'vocabulary', french: 'le grand-père', english: 'the grandfather', hint: 'Informal: papi or papy', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-la-grand-mere', type: 'vocabulary', french: 'la grand-mère', english: 'the grandmother', hint: 'Informal: mamie', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-l-oncle', type: 'vocabulary', french: "l'oncle", english: 'the uncle', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-la-tante', type: 'vocabulary', french: 'la tante', english: 'the aunt', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-le-cousin', type: 'vocabulary', french: 'le cousin / la cousine', english: 'the cousin (male / female)', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-le-neveu', type: 'vocabulary', french: 'le neveu', english: 'the nephew', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-la-niece', type: 'vocabulary', french: 'la nièce', english: 'the niece', tags: ['family', 'unit-9'], unit: 'unit-9' },
  { id: 'v-les-grands-parents', type: 'vocabulary', french: 'les grands-parents', english: 'the grandparents', tags: ['family', 'unit-9'], unit: 'unit-9' },

]
