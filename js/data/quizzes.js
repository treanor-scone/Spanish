/**
 * Pre-loaded quiz questions
 * Each question: { id, type, prompt, options, answer, explanation, tags }
 * Types: multiple-choice, fill-blank, translation, conjugation
 */

var QUIZ_QUESTIONS = [
  // ─── SER vs ESTAR ───────────────────────────────────────────────────────────
  {
    id: 'q001', type: 'multiple-choice',
    prompt: 'Choose the correct verb: Mi hermana ___ médica.',
    options: ['es', 'está', 'son', 'están'],
    answer: 'es',
    explanation: 'Use <em>ser</em> for professions. "Mi hermana es médica."',
    tags: ['ser-estar', 'beginner']
  },
  {
    id: 'q002', type: 'multiple-choice',
    prompt: 'Choose the correct verb: ¿Dónde ___ el banco?',
    options: ['es', 'está', 'son', 'están'],
    answer: 'está',
    explanation: 'Use <em>estar</em> for location. "¿Dónde está el banco?"',
    tags: ['ser-estar', 'beginner']
  },
  {
    id: 'q003', type: 'multiple-choice',
    prompt: 'Which sentence means "He is boring" (as a personality trait)?',
    options: ['Está aburrido.', 'Es aburrido.', 'Está aburrida.', 'Es aburrida.'],
    answer: 'Es aburrido.',
    explanation: '<em>Es aburrido</em> = He is boring (permanent trait). <em>Está aburrido</em> = He is bored (temporary state).',
    tags: ['ser-estar', 'intermediate']
  },
  {
    id: 'q004', type: 'fill-blank',
    prompt: 'Complete: La reunión ___ a las tres de la tarde. (The meeting is at 3pm.)',
    answer: 'es',
    explanation: 'Use <em>ser</em> for time/events. "La reunión es a las tres."',
    tags: ['ser-estar', 'beginner']
  },
  {
    id: 'q005', type: 'multiple-choice',
    prompt: '"El café ___ rico" means the coffee is delicious. Which verb belongs?',
    options: ['es', 'está', 'era', 'estaba'],
    answer: 'está',
    explanation: '<em>Estar + rico</em> = delicious (temporary quality/state). <em>Ser + rico</em> = wealthy.',
    tags: ['ser-estar', 'intermediate']
  },
  {
    id: 'q006', type: 'translation',
    prompt: 'Translate: "She is ready to leave."',
    answer: 'Está lista para salir.',
    explanation: '<em>estar + listo/a</em> = to be ready. <em>ser + listo/a</em> = to be clever.',
    tags: ['ser-estar', 'intermediate']
  },

  // ─── PRESENT TENSE ──────────────────────────────────────────────────────────
  {
    id: 'q010', type: 'conjugation',
    prompt: 'Conjugate <strong>hablar</strong> in the present tense',
    answer: {
      yo: 'hablo', tú: 'hablas', 'él/ella': 'habla',
      nosotros: 'hablamos', vosotros: 'habláis', 'ellos/ellas': 'hablan'
    },
    explanation: 'Regular -ar verb: drop -ar, add -o, -as, -a, -amos, -áis, -an',
    tags: ['present', 'verbs', 'beginner']
  },
  {
    id: 'q011', type: 'fill-blank',
    prompt: 'Yo ___ (tener) mucho trabajo hoy.',
    answer: 'tengo',
    explanation: '<em>tener</em> has an irregular yo form: tengo. Other forms are regular.',
    tags: ['present', 'verbs', 'irregular', 'intermediate']
  },
  {
    id: 'q012', type: 'multiple-choice',
    prompt: 'Which is the correct present tense form of "poder" for tú?',
    options: ['podes', 'puedes', 'podas', 'puede'],
    answer: 'puedes',
    explanation: '<em>poder</em> is an o→ue stem-changing verb: puedo, puedes, puede, podemos, podéis, pueden.',
    tags: ['present', 'verbs', 'stem-changing', 'intermediate']
  },
  {
    id: 'q013', type: 'fill-blank',
    prompt: 'Nosotros ___ (querer) ir al cine.',
    answer: 'queremos',
    explanation: '<em>querer</em> (e→ie) is regular in nosotros: queremos (no stem change for nosotros/vosotros).',
    tags: ['present', 'verbs', 'stem-changing', 'intermediate']
  },
  {
    id: 'q014', type: 'multiple-choice',
    prompt: 'What is the yo form of "salir" in the present tense?',
    options: ['salo', 'salio', 'salgo', 'salí'],
    answer: 'salgo',
    explanation: '<em>salir</em> has an irregular yo form: salgo. All other present forms are regular.',
    tags: ['present', 'verbs', 'irregular', 'intermediate']
  },

  // ─── PRETERITE ──────────────────────────────────────────────────────────────
  {
    id: 'q020', type: 'fill-blank',
    prompt: 'Ella ___ (comer) en el restaurante ayer.',
    answer: 'comió',
    explanation: 'Regular -er verb preterite: comí, comiste, <strong>comió</strong>, comimos, comisteis, comieron.',
    tags: ['preterite', 'verbs', 'beginner']
  },
  {
    id: 'q021', type: 'multiple-choice',
    prompt: 'Which is the correct preterite of "ir" for nosotros?',
    options: ['ibamos', 'íbamos', 'fuimos', 'fuyimos'],
    answer: 'fuimos',
    explanation: '<em>ir</em> and <em>ser</em> share the same preterite forms: fui, fuiste, fue, fuimos, fuisteis, fueron.',
    tags: ['preterite', 'verbs', 'irregular', 'intermediate']
  },
  {
    id: 'q022', type: 'conjugation',
    prompt: 'Conjugate <strong>hablar</strong> in the preterite tense',
    answer: {
      yo: 'hablé', tú: 'hablaste', 'él/ella': 'habló',
      nosotros: 'hablamos', vosotros: 'hablasteis', 'ellos/ellas': 'hablaron'
    },
    explanation: 'Regular -ar preterite: -é, -aste, -ó, -amos, -asteis, -aron',
    tags: ['preterite', 'verbs', 'beginner']
  },
  {
    id: 'q023', type: 'fill-blank',
    prompt: 'Yo ___ (tener) un accidente la semana pasada.',
    answer: 'tuve',
    explanation: '<em>tener</em> in preterite uses the "tuv-" stem: tuve, tuviste, tuvo...',
    tags: ['preterite', 'verbs', 'irregular', 'intermediate']
  },
  {
    id: 'q024', type: 'multiple-choice',
    prompt: 'Choose the correct sentence about a COMPLETED past action:',
    options: [
      'Cuando era niño, vivía en Madrid.',
      'Ayer, comí una pizza deliciosa.',
      'Siempre llegaba tarde al trabajo.',
      'Mientras estudiaba, escuchaba música.'
    ],
    answer: 'Ayer, comí una pizza deliciosa.',
    explanation: 'The preterite is used for completed actions at a specific time. <em>Ayer</em> (yesterday) signals a completed event.',
    tags: ['preterite', 'usage', 'intermediate']
  },

  // ─── IMPERFECT ──────────────────────────────────────────────────────────────
  {
    id: 'q030', type: 'fill-blank',
    prompt: 'De niño, yo siempre ___ (jugar) en el parque.',
    answer: 'jugaba',
    explanation: 'Habitual past action → imperfect. <em>jugar</em> -ar: jugaba, jugabas, jugaba...',
    tags: ['imperfect', 'verbs', 'beginner']
  },
  {
    id: 'q031', type: 'multiple-choice',
    prompt: 'Which is the only irregular verb in the imperfect?',
    options: ['tener', 'ser', 'poder', 'hacer'],
    answer: 'ser',
    explanation: 'Only <em>ser</em>, <em>ir</em>, and <em>ver</em> are irregular in the imperfect. The question asks for one: ser (era, eras, era...).',
    tags: ['imperfect', 'verbs', 'irregular', 'intermediate']
  },
  {
    id: 'q032', type: 'multiple-choice',
    prompt: 'When describing the "background scene" of a story, you use:',
    options: ['Preterite', 'Imperfect', 'Future', 'Conditional'],
    answer: 'Imperfect',
    explanation: 'The imperfect sets the scene (background, description, ongoing states) while the preterite narrates the events that happened.',
    tags: ['imperfect', 'usage', 'intermediate']
  },

  // ─── FUTURE ─────────────────────────────────────────────────────────────────
  {
    id: 'q040', type: 'fill-blank',
    prompt: 'Mañana yo ___ (hablar) con mi jefe.',
    answer: 'hablaré',
    explanation: 'Future tense: add -é to the infinitive. hablar + é = hablaré.',
    tags: ['future', 'verbs', 'beginner']
  },
  {
    id: 'q041', type: 'multiple-choice',
    prompt: 'What is the future tense of "hacer" for ellos?',
    options: ['hacerán', 'harán', 'hacirán', 'harion'],
    answer: 'harán',
    explanation: '<em>hacer</em> has an irregular future stem: har-. So: haré, harás, hará, haremos, haréis, harán.',
    tags: ['future', 'verbs', 'irregular', 'intermediate']
  },
  {
    id: 'q042', type: 'translation',
    prompt: 'Translate: "We are going to travel to Spain next summer."',
    answer: 'Vamos a viajar a España el próximo verano.',
    explanation: 'Use <em>ir + a + infinitive</em> for near future plans. vamos a + viajar.',
    tags: ['future', 'beginner']
  },

  // ─── SUBJUNCTIVE ────────────────────────────────────────────────────────────
  {
    id: 'q050', type: 'multiple-choice',
    prompt: 'Which sentence correctly uses the subjunctive?',
    options: [
      'Sé que ella viene mañana.',
      'Espero que ella venga mañana.',
      'Es verdad que ella viene mañana.',
      'Creo que ella viene mañana.'
    ],
    answer: 'Espero que ella venga mañana.',
    explanation: '<em>Esperar que</em> expresses a wish/hope → requires subjunctive. The other options express certainty/belief (indicative).',
    tags: ['subjunctive', 'usage', 'intermediate']
  },
  {
    id: 'q051', type: 'fill-blank',
    prompt: 'Es importante que tú ___ (estudiar) cada día.',
    answer: 'estudies',
    explanation: 'Impersonal expression + que → subjunctive. estudiar → estudi- + es = estudies.',
    tags: ['subjunctive', 'verbs', 'intermediate']
  },
  {
    id: 'q052', type: 'multiple-choice',
    prompt: 'What is the present subjunctive of "ser" for nosotros?',
    options: ['seamos', 'somos', 'semos', 'seemos'],
    answer: 'seamos',
    explanation: '<em>ser</em> is irregular in the subjunctive (DISHES): sea, seas, sea, seamos, seáis, sean.',
    tags: ['subjunctive', 'verbs', 'irregular', 'advanced']
  },
  {
    id: 'q053', type: 'translation',
    prompt: 'Translate: "I hope you feel better soon."',
    answer: 'Espero que te sientas mejor pronto.',
    explanation: '<em>Esperar que</em> + subjunctive. sentirse → te sientas (e→ie stem change applies in subjunctive too).',
    tags: ['subjunctive', 'advanced']
  },

  // ─── PRONOUNS ───────────────────────────────────────────────────────────────
  {
    id: 'q060', type: 'multiple-choice',
    prompt: 'Replace the underlined noun with a pronoun: "Compré <u>el libro</u>." → Compré ___.',
    options: ['lo', 'la', 'le', 'lo'],
    answer: 'lo',
    explanation: '<em>el libro</em> is masculine singular → direct object pronoun: <strong>lo</strong>.',
    tags: ['pronouns', 'beginner']
  },
  {
    id: 'q061', type: 'fill-blank',
    prompt: '___ duele la cabeza. (My head hurts.)',
    answer: 'Me',
    explanation: '<em>doler</em> works like gustar. The subject is "la cabeza" → duele. IO pronoun "me" = to me.',
    tags: ['gustar', 'pronouns', 'intermediate']
  },
  {
    id: 'q062', type: 'multiple-choice',
    prompt: 'Where does the pronoun go in: "I want to see it (the film)"?',
    options: ['Lo quiero ver.', 'Quiero lo ver.', 'Quiero verlo.', 'Both A and C are correct.'],
    answer: 'Both A and C are correct.',
    explanation: 'With infinitives, you can place the pronoun before the conjugated verb OR attach it to the infinitive: "Lo quiero ver" = "Quiero verlo".',
    tags: ['pronouns', 'intermediate']
  },

  // ─── GUSTAR ─────────────────────────────────────────────────────────────────
  {
    id: 'q070', type: 'multiple-choice',
    prompt: 'Choose the correct form: Me ___ los gatos.',
    options: ['gusta', 'gustan', 'gustas', 'gusto'],
    answer: 'gustan',
    explanation: '<em>los gatos</em> is plural → use <strong>gustan</strong>. The subject of gustar is what\'s liked, not the person.',
    tags: ['gustar', 'beginner']
  },
  {
    id: 'q071', type: 'translation',
    prompt: 'Translate: "She loves dancing."',
    answer: 'Le encanta bailar.',
    explanation: '<em>encantar</em> works like gustar. Subject = bailar (infinitive, singular) → encanta. IO = le (to her).',
    tags: ['gustar', 'beginner']
  },
  {
    id: 'q072', type: 'fill-blank',
    prompt: 'A ellos no ___ (molestar) el ruido.',
    answer: 'les molesta',
    explanation: '<em>molestar</em> works like gustar. el ruido = singular → molesta. les = IO for ellos.',
    tags: ['gustar', 'intermediate']
  },

  // ─── ARTICLES ───────────────────────────────────────────────────────────────
  {
    id: 'q080', type: 'multiple-choice',
    prompt: 'Which article is correct: "___ agua está fría."',
    options: ['La', 'El', 'Un', 'Una'],
    answer: 'El',
    explanation: 'Feminine nouns beginning with stressed a/ha use <em>el</em> (not la): <strong>el agua</strong>. But agua IS feminine: el agua fría.',
    tags: ['articles', 'intermediate']
  },
  {
    id: 'q081', type: 'fill-blank',
    prompt: 'Complete: Ella es ___ profesora. (She is a teacher — profession after ser)',
    answer: '',
    explanation: 'After <em>ser</em>, omit the article with unmodified professions: "Ella es profesora." No article needed.',
    tags: ['articles', 'intermediate']
  },

  // ─── COMMANDS ───────────────────────────────────────────────────────────────
  {
    id: 'q090', type: 'multiple-choice',
    prompt: 'What is the affirmative tú command for "venir"?',
    options: ['vene', 'viene', 'ven', 'vengas'],
    answer: 'ven',
    explanation: '<em>venir</em> has an irregular tú command: <strong>ven</strong>. The 8 irregular tú commands: di, haz, ve, pon, sal, sé, ten, ven.',
    tags: ['commands', 'intermediate']
  },
  {
    id: 'q091', type: 'fill-blank',
    prompt: 'Give the negative tú command: No ___ (hablar) en clase.',
    answer: 'hables',
    explanation: 'Negative tú commands use the present subjunctive: hablar → no <strong>hables</strong>.',
    tags: ['commands', 'intermediate']
  },

  // ─── POR vs PARA ────────────────────────────────────────────────────────────
  {
    id: 'q100', type: 'multiple-choice',
    prompt: 'Choose: Compré flores ___ mi madre.',
    options: ['por', 'para', 'de', 'a'],
    answer: 'para',
    explanation: 'Use <em>para</em> for destination/recipient. "Compré flores para mi madre." (I bought flowers for my mother.)',
    tags: ['prepositions', 'intermediate']
  },
  {
    id: 'q101', type: 'multiple-choice',
    prompt: 'Choose: Gracias ___ tu ayuda.',
    options: ['por', 'para', 'de', 'con'],
    answer: 'por',
    explanation: 'Use <em>por</em> to express reason/cause. "Gracias por tu ayuda." (Thanks for/because of your help.)',
    tags: ['prepositions', 'beginner']
  },
  {
    id: 'q102', type: 'fill-blank',
    prompt: 'Estudié ___ tres horas. (I studied for three hours.)',
    answer: 'por',
    explanation: 'Use <em>por</em> for duration of time. "Estudié por tres horas."',
    tags: ['prepositions', 'intermediate']
  },

  // ─── CONDITIONAL ────────────────────────────────────────────────────────────
  {
    id: 'q110', type: 'fill-blank',
    prompt: 'Si tuviera dinero, ___ (viajar) por todo el mundo.',
    answer: 'viajaría',
    explanation: 'Hypothetical conditional: si + imperfect subjunctive → conditional. viajar + ía = viajaría.',
    tags: ['conditional', 'intermediate']
  },
  {
    id: 'q111', type: 'translation',
    prompt: 'Translate politely: "Could you help me, please?"',
    answer: '¿Podría ayudarme, por favor?',
    explanation: 'Use the conditional for polite requests: <em>poder</em> → podría.',
    tags: ['conditional', 'intermediate']
  },

  // ─── PERFECT TENSES ─────────────────────────────────────────────────────────
  {
    id: 'q120', type: 'fill-blank',
    prompt: 'Yo nunca ___ (ver) esa película.',
    answer: 'he visto',
    explanation: 'Present perfect with <em>nunca</em>: haber (he) + past participle (visto — irregular).',
    tags: ['perfect', 'verbs', 'intermediate']
  },
  {
    id: 'q121', type: 'multiple-choice',
    prompt: 'What is the past participle of "escribir"?',
    options: ['escribido', 'escrito', 'escribto', 'escribado'],
    answer: 'escrito',
    explanation: '<em>escribir</em> has an irregular past participle: <strong>escrito</strong>.',
    tags: ['perfect', 'verbs', 'irregular', 'intermediate']
  }
];
