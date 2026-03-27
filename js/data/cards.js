/**
 * Pre-loaded Spanish grammar flashcards
 * Each card: { id, deckId, front, back, notes, tags }
 */

var SEED_CARDS = [
  // ─── SER vs ESTAR ───────────────────────────────────────────────────────────
  {
    id: 'c001', deckId: 'ser-estar',
    front: 'When do you use <em>ser</em>?',
    back: 'Use <strong>ser</strong> for permanent/inherent qualities:<br>• Identity (name, nationality, profession)<br>• Origin: <em>Soy de España</em><br>• Characteristics: <em>Es alta</em><br>• Time/dates: <em>Son las tres</em><br>• Possession: <em>Es mío</em><br>• Passive voice with <em>por</em>',
    notes: 'Mnemonic: DOCTOR P (Description, Origin, Characteristics, Time, Occupation, Relation, Possession)',
    tags: ['ser-estar', 'beginner']
  },
  {
    id: 'c002', deckId: 'ser-estar',
    front: 'When do you use <em>estar</em>?',
    back: 'Use <strong>estar</strong> for temporary states/conditions:<br>• Location: <em>Estoy en casa</em><br>• Emotions: <em>Está triste</em><br>• Health: <em>Estamos enfermos</em><br>• Progressive tenses: <em>Está comiendo</em><br>• Results of actions: <em>La puerta está abierta</em>',
    notes: 'Mnemonic: PLACE (Position, Location, Action, Condition, Emotion)',
    tags: ['ser-estar', 'beginner']
  },
  {
    id: 'c003', deckId: 'ser-estar',
    front: '<em>Es aburrido</em> vs <em>Está aburrido</em> — what\'s the difference?',
    back: '<strong>Es aburrido</strong> = He is boring (permanent trait, personality)<br><strong>Está aburrido</strong> = He is bored (temporary state, how he feels right now)',
    notes: 'Many adjectives change meaning with ser/estar: listo (clever / ready), malo (evil / ill), rico (rich / delicious)',
    tags: ['ser-estar', 'intermediate']
  },
  {
    id: 'c004', deckId: 'ser-estar',
    front: 'Adjectives that change meaning with ser/estar: <em>listo, malo, rico, seguro, vivo</em>',
    back: '<table><tr><th>Adjective</th><th>ser (trait)</th><th>estar (state)</th></tr><tr><td>listo</td><td>clever</td><td>ready</td></tr><tr><td>malo</td><td>evil/bad (person)</td><td>ill/bad (feeling)</td></tr><tr><td>rico</td><td>rich (wealthy)</td><td>delicious</td></tr><tr><td>seguro</td><td>safe (thing)</td><td>sure/certain</td></tr><tr><td>vivo</td><td>lively</td><td>alive</td></tr></table>',
    tags: ['ser-estar', 'intermediate']
  },

  // ─── PRESENT TENSE ──────────────────────────────────────────────────────────
  {
    id: 'c010', deckId: 'present',
    front: 'Regular <strong>-ar</strong> verb endings (present tense)',
    back: '<table><tr><th>Person</th><th>Ending</th><th>hablar</th></tr><tr><td>yo</td><td>-o</td><td>hablo</td></tr><tr><td>tú</td><td>-as</td><td>hablas</td></tr><tr><td>él/ella</td><td>-a</td><td>habla</td></tr><tr><td>nosotros</td><td>-amos</td><td>hablamos</td></tr><tr><td>vosotros</td><td>-áis</td><td>habláis</td></tr><tr><td>ellos</td><td>-an</td><td>hablan</td></tr></table>',
    tags: ['present', 'verbs', 'beginner']
  },
  {
    id: 'c011', deckId: 'present',
    front: 'Regular <strong>-er</strong> verb endings (present tense)',
    back: '<table><tr><th>Person</th><th>Ending</th><th>comer</th></tr><tr><td>yo</td><td>-o</td><td>como</td></tr><tr><td>tú</td><td>-es</td><td>comes</td></tr><tr><td>él/ella</td><td>-e</td><td>come</td></tr><tr><td>nosotros</td><td>-emos</td><td>comemos</td></tr><tr><td>vosotros</td><td>-éis</td><td>coméis</td></tr><tr><td>ellos</td><td>-en</td><td>comen</td></tr></table>',
    tags: ['present', 'verbs', 'beginner']
  },
  {
    id: 'c012', deckId: 'present',
    front: 'Regular <strong>-ir</strong> verb endings (present tense)',
    back: '<table><tr><th>Person</th><th>Ending</th><th>vivir</th></tr><tr><td>yo</td><td>-o</td><td>vivo</td></tr><tr><td>tú</td><td>-es</td><td>vives</td></tr><tr><td>él/ella</td><td>-e</td><td>vive</td></tr><tr><td>nosotros</td><td>-imos</td><td>vivimos</td></tr><tr><td>vosotros</td><td>-ís</td><td>vivís</td></tr><tr><td>ellos</td><td>-en</td><td>viven</td></tr></table>',
    tags: ['present', 'verbs', 'beginner']
  },
  {
    id: 'c013', deckId: 'present',
    front: 'Stem-changing verbs: e→ie (present tense)',
    back: 'The vowel <strong>e</strong> in the stem changes to <strong>ie</strong> in all forms except nosotros/vosotros.<br><br><em>querer</em>: quiero, quieres, quiere, queremos, queréis, quieren<br><em>pensar</em>: pienso, piensas, piensa, pensamos, pensáis, piensan<br><em>empezar</em>: empiezo, empiezas, empieza, empezamos, empezáis, empiezan',
    tags: ['present', 'verbs', 'stem-changing', 'intermediate']
  },
  {
    id: 'c014', deckId: 'present',
    front: 'Stem-changing verbs: o→ue (present tense)',
    back: 'The vowel <strong>o</strong> in the stem changes to <strong>ue</strong> in all forms except nosotros/vosotros.<br><br><em>poder</em>: puedo, puedes, puede, podemos, podéis, pueden<br><em>dormir</em>: duermo, duermes, duerme, dormimos, dormís, duermen<br><em>volver</em>: vuelvo, vuelves, vuelve, volvemos, volvéis, vuelven',
    tags: ['present', 'verbs', 'stem-changing', 'intermediate']
  },
  {
    id: 'c015', deckId: 'present',
    front: 'Irregular yo forms in the present tense',
    back: 'Several common verbs have irregular <em>yo</em> forms only:<br><br>hacer → <strong>hago</strong><br>poner → <strong>pongo</strong><br>salir → <strong>salgo</strong><br>traer → <strong>traigo</strong><br>caer → <strong>caigo</strong><br>ver → <strong>veo</strong><br>saber → <strong>sé</strong><br>conocer → <strong>conozco</strong>',
    tags: ['present', 'verbs', 'irregular', 'intermediate']
  },

  // ─── PRETERITE ──────────────────────────────────────────────────────────────
  {
    id: 'c020', deckId: 'preterite',
    front: 'Regular preterite endings for <strong>-ar</strong> verbs',
    back: '<table><tr><th>Person</th><th>Ending</th><th>hablar</th></tr><tr><td>yo</td><td>-é</td><td>hablé</td></tr><tr><td>tú</td><td>-aste</td><td>hablaste</td></tr><tr><td>él/ella</td><td>-ó</td><td>habló</td></tr><tr><td>nosotros</td><td>-amos</td><td>hablamos</td></tr><tr><td>vosotros</td><td>-asteis</td><td>hablasteis</td></tr><tr><td>ellos</td><td>-aron</td><td>hablaron</td></tr></table>',
    tags: ['preterite', 'verbs', 'beginner']
  },
  {
    id: 'c021', deckId: 'preterite',
    front: 'Regular preterite endings for <strong>-er/-ir</strong> verbs',
    back: '<table><tr><th>Person</th><th>Ending</th><th>comer</th></tr><tr><td>yo</td><td>-í</td><td>comí</td></tr><tr><td>tú</td><td>-iste</td><td>comiste</td></tr><tr><td>él/ella</td><td>-ió</td><td>comió</td></tr><tr><td>nosotros</td><td>-imos</td><td>comimos</td></tr><tr><td>vosotros</td><td>-isteis</td><td>comisteis</td></tr><tr><td>ellos</td><td>-ieron</td><td>comieron</td></tr></table>',
    tags: ['preterite', 'verbs', 'beginner']
  },
  {
    id: 'c022', deckId: 'preterite',
    front: 'Irregular preterite: <em>ser, ir, dar, ver</em>',
    back: '<strong>ser/ir</strong> (same forms!): fui, fuiste, fue, fuimos, fuisteis, fueron<br><br><strong>dar</strong>: di, diste, dio, dimos, disteis, dieron<br><br><strong>ver</strong>: vi, viste, vio, vimos, visteis, vieron<br><br><em>Tip: ser and ir are identical in the preterite — context tells them apart.</em>',
    tags: ['preterite', 'verbs', 'irregular', 'intermediate']
  },
  {
    id: 'c023', deckId: 'preterite',
    front: 'Preterite "U-stem" irregulars',
    back: 'These verbs use a special stem + endings (-e, -iste, -o, -imos, -isteis, -ieron):<br><br>tener → tuv- → <em>tuve, tuviste…</em><br>estar → estuv- → <em>estuve…</em><br>poder → pud- → <em>pude…</em><br>poner → pus- → <em>puse…</em><br>saber → sup- → <em>supe…</em><br>querer → quis- → <em>quise…</em><br>venir → vin- → <em>vine…</em>',
    tags: ['preterite', 'verbs', 'irregular', 'intermediate']
  },
  {
    id: 'c024', deckId: 'preterite',
    front: 'When to use the preterite (pretérito indefinido)?',
    back: 'Use the preterite for:<br>• Completed actions at a specific time<br>• Actions with a clear beginning/end<br>• A series of sequential events<br>• Actions that interrupted ongoing events<br><br>Key words: <em>ayer, anoche, el lunes pasado, hace [time], en 1990, de repente, entonces, por fin</em>',
    tags: ['preterite', 'usage', 'intermediate']
  },

  // ─── IMPERFECT ──────────────────────────────────────────────────────────────
  {
    id: 'c030', deckId: 'imperfect',
    front: 'Imperfect endings for <strong>-ar</strong> verbs',
    back: '<table><tr><th>Person</th><th>Ending</th><th>hablar</th></tr><tr><td>yo</td><td>-aba</td><td>hablaba</td></tr><tr><td>tú</td><td>-abas</td><td>hablabas</td></tr><tr><td>él/ella</td><td>-aba</td><td>hablaba</td></tr><tr><td>nosotros</td><td>-ábamos</td><td>hablábamos</td></tr><tr><td>vosotros</td><td>-abais</td><td>hablabais</td></tr><tr><td>ellos</td><td>-aban</td><td>hablaban</td></tr></table>',
    tags: ['imperfect', 'verbs', 'beginner']
  },
  {
    id: 'c031', deckId: 'imperfect',
    front: 'Imperfect endings for <strong>-er/-ir</strong> verbs',
    back: '<table><tr><th>Person</th><th>Ending</th><th>comer</th></tr><tr><td>yo</td><td>-ía</td><td>comía</td></tr><tr><td>tú</td><td>-ías</td><td>comías</td></tr><tr><td>él/ella</td><td>-ía</td><td>comía</td></tr><tr><td>nosotros</td><td>-íamos</td><td>comíamos</td></tr><tr><td>vosotros</td><td>-íais</td><td>comíais</td></tr><tr><td>ellos</td><td>-ían</td><td>comían</td></tr></table>',
    tags: ['imperfect', 'verbs', 'beginner']
  },
  {
    id: 'c032', deckId: 'imperfect',
    front: 'Irregular imperfect verbs (only 3!)',
    back: '<strong>ser</strong>: era, eras, era, éramos, erais, eran<br><br><strong>ir</strong>: iba, ibas, iba, íbamos, ibais, iban<br><br><strong>ver</strong>: veía, veías, veía, veíamos, veíais, veían<br><br><em>Good news: only 3 irregular verbs in the imperfect!</em>',
    tags: ['imperfect', 'verbs', 'irregular', 'beginner']
  },
  {
    id: 'c033', deckId: 'imperfect',
    front: 'When to use the imperfect vs the preterite?',
    back: '<strong>Imperfect</strong> — ongoing/habitual past:<br>• Background description<br>• Habitual/repeated actions (<em>siempre, todos los días, a menudo</em>)<br>• Age/time/weather in the past<br>• Interrupted actions (<em>mientras</em>)<br><br><strong>Preterite</strong> — completed events:<br>• Specific completed actions<br>• Interrupting events<br>• Sequential narrative',
    notes: 'Classic combo: Imperfect (scene) + Preterite (event): "Llovía cuando llegó"',
    tags: ['imperfect', 'preterite', 'usage', 'intermediate']
  },

  // ─── FUTURE TENSE ───────────────────────────────────────────────────────────
  {
    id: 'c040', deckId: 'future',
    front: 'Simple future endings (same for all verbs)',
    back: 'Add these endings to the <strong>infinitive</strong>:<br><br><table><tr><th>Person</th><th>Ending</th></tr><tr><td>yo</td><td>-é</td></tr><tr><td>tú</td><td>-ás</td></tr><tr><td>él/ella</td><td>-á</td></tr><tr><td>nosotros</td><td>-emos</td></tr><tr><td>vosotros</td><td>-éis</td></tr><tr><td>ellos</td><td>-án</td></tr></table><br><em>hablar → hablaré, comer → comeré, vivir → viviré</em>',
    tags: ['future', 'verbs', 'beginner']
  },
  {
    id: 'c041', deckId: 'future',
    front: 'Irregular future stems',
    back: 'These verbs use irregular stems but normal endings:<br><br>tener → tendr-<br>venir → vendr-<br>poner → pondr-<br>salir → saldr-<br>poder → podr-<br>saber → sabr-<br>haber → habr-<br>querer → querr-<br>hacer → har-<br>decir → dir-',
    tags: ['future', 'verbs', 'irregular', 'intermediate']
  },
  {
    id: 'c042', deckId: 'future',
    front: 'ir + a + infinitive (near future)',
    back: 'Use <strong>ir + a + infinitive</strong> for plans/intentions in the near future:<br><br><em>Voy a estudiar esta noche.</em> (I\'m going to study tonight.)<br><em>Vamos a comer en un restaurante.</em> (We\'re going to eat at a restaurant.)<br><br>More common in speech than the simple future tense.',
    tags: ['future', 'verbs', 'beginner']
  },

  // ─── CONDITIONAL ────────────────────────────────────────────────────────────
  {
    id: 'c050', deckId: 'conditional',
    front: 'Conditional tense endings',
    back: 'Add to the <strong>infinitive</strong> (same stems as future):<br><br><table><tr><th>Person</th><th>Ending</th></tr><tr><td>yo</td><td>-ía</td></tr><tr><td>tú</td><td>-ías</td></tr><tr><td>él/ella</td><td>-ía</td></tr><tr><td>nosotros</td><td>-íamos</td></tr><tr><td>vosotros</td><td>-íais</td></tr><tr><td>ellos</td><td>-ían</td></tr></table><br><em>hablaría, comería, viviría</em>',
    tags: ['conditional', 'verbs', 'intermediate']
  },
  {
    id: 'c051', deckId: 'conditional',
    front: 'Uses of the conditional tense',
    back: '1. <strong>Hypothetical situations</strong>: <em>Iría si pudiera.</em> (I would go if I could.)<br>2. <strong>Polite requests</strong>: <em>¿Podría ayudarme?</em> (Could you help me?)<br>3. <strong>Future in the past</strong>: <em>Dijo que llegaría tarde.</em><br>4. <strong>Probability in the past</strong>: <em>Serían las tres cuando llegó.</em>',
    tags: ['conditional', 'usage', 'intermediate']
  },

  // ─── SUBJUNCTIVE ────────────────────────────────────────────────────────────
  {
    id: 'c060', deckId: 'subjunctive',
    front: 'Present subjunctive endings',
    back: '<strong>-ar verbs</strong> use -er endings, <strong>-er/-ir verbs</strong> use -ar endings (opposite!):<br><br><table><tr><th>Person</th><th>-ar (hablar)</th><th>-er/-ir (comer)</th></tr><tr><td>yo</td><td>hable</td><td>coma</td></tr><tr><td>tú</td><td>hables</td><td>comas</td></tr><tr><td>él/ella</td><td>hable</td><td>coma</td></tr><tr><td>nosotros</td><td>hablemos</td><td>comamos</td></tr><tr><td>vosotros</td><td>habléis</td><td>comáis</td></tr><tr><td>ellos</td><td>hablen</td><td>coman</td></tr></table>',
    tags: ['subjunctive', 'verbs', 'intermediate']
  },
  {
    id: 'c061', deckId: 'subjunctive',
    front: 'When to use the subjunctive: WEIRDO',
    back: '<strong>W</strong>ishes: <em>Quiero que vengas.</em><br><strong>E</strong>motion: <em>Me alegra que estés aquí.</em><br><strong>I</strong>mpersonal expressions: <em>Es importante que estudies.</em><br><strong>R</strong>ecommendations/Requests: <em>Te recomiendo que vayas.</em><br><strong>D</strong>oubt/Denial: <em>Dudo que sea verdad.</em><br><strong>O</strong>jalá: <em>Ojalá que llueva café.</em>',
    notes: 'Key trigger: two different subjects connected by "que"',
    tags: ['subjunctive', 'usage', 'intermediate']
  },
  {
    id: 'c062', deckId: 'subjunctive',
    front: 'Irregular present subjunctive (DISHES)',
    back: '<strong>D</strong>ar: dé, des, dé, demos, deis, den<br><strong>I</strong>r: vaya, vayas, vaya, vayamos, vayáis, vayan<br><strong>S</strong>er: sea, seas, sea, seamos, seáis, sean<br><strong>H</strong>aber: haya, hayas, haya, hayamos, hayáis, hayan<br><strong>E</strong>star: esté, estés, esté, estemos, estéis, estén<br><strong>S</strong>aber: sepa, sepas, sepa, sepamos, sepáis, sepan',
    tags: ['subjunctive', 'verbs', 'irregular', 'advanced']
  },
  {
    id: 'c063', deckId: 'subjunctive',
    front: 'Subjunctive vs Indicative after "que"',
    back: '<strong>Indicative</strong> (certainty/fact):<br><em>Sé que hablas español.</em> (I know you speak Spanish.)<br><em>Es verdad que tiene razón.</em><br><br><strong>Subjunctive</strong> (doubt/desire/emotion):<br><em>Espero que hables español.</em> (I hope you speak Spanish.)<br><em>No es verdad que tenga razón.</em>',
    tags: ['subjunctive', 'usage', 'advanced']
  },

  // ─── PRONOUNS ───────────────────────────────────────────────────────────────
  {
    id: 'c070', deckId: 'pronouns',
    front: 'Direct object pronouns',
    back: '<table><tr><th>Person</th><th>Pronoun</th><th>Example</th></tr><tr><td>me</td><td>me</td><td><em>me</em> llama</td></tr><tr><td>you (inf)</td><td>te</td><td><em>te</em> veo</td></tr><tr><td>him/it(m)</td><td>lo</td><td><em>lo</em> tengo</td></tr><tr><td>her/it(f)</td><td>la</td><td><em>la</em> quiero</td></tr><tr><td>us</td><td>nos</td><td><em>nos</em> llaman</td></tr><tr><td>you(pl)</td><td>os</td><td><em>os</em> veo</td></tr><tr><td>them(m)</td><td>los</td><td><em>los</em> necesito</td></tr><tr><td>them(f)</td><td>las</td><td><em>las</em> compro</td></tr></table>',
    tags: ['pronouns', 'beginner']
  },
  {
    id: 'c071', deckId: 'pronouns',
    front: 'Indirect object pronouns',
    back: '<table><tr><th>Person</th><th>Pronoun</th><th>Example</th></tr><tr><td>me</td><td>me</td><td><em>me</em> da dinero</td></tr><tr><td>you (inf)</td><td>te</td><td><em>te</em> mando un email</td></tr><tr><td>him/her/you(f)</td><td>le</td><td><em>le</em> digo la verdad</td></tr><tr><td>us</td><td>nos</td><td><em>nos</em> trae comida</td></tr><tr><td>you(pl)</td><td>os</td><td><em>os</em> escribe</td></tr><tr><td>them/you(pl f)</td><td>les</td><td><em>les</em> cuento todo</td></tr></table>',
    notes: 'le/les → se before lo/la/los/las: "se lo doy" (I give it to him)',
    tags: ['pronouns', 'intermediate']
  },
  {
    id: 'c072', deckId: 'pronouns',
    front: 'Reflexive pronouns',
    back: '<table><tr><th>Subject</th><th>Reflexive</th></tr><tr><td>yo</td><td>me</td></tr><tr><td>tú</td><td>te</td></tr><tr><td>él/ella/Ud.</td><td>se</td></tr><tr><td>nosotros</td><td>nos</td></tr><tr><td>vosotros</td><td>os</td></tr><tr><td>ellos/Uds.</td><td>se</td></tr></table><br>Used with reflexive verbs: <em>levantarse, llamarse, ducharse, acostarse</em>',
    tags: ['pronouns', 'reflexive', 'beginner']
  },
  {
    id: 'c073', deckId: 'pronouns',
    front: 'Pronoun placement rules',
    back: '<strong>Before</strong> conjugated verbs: <em>Lo como.</em><br><strong>Attached to</strong> infinitives: <em>Quiero comerlo.</em><br><strong>Attached to</strong> gerunds: <em>Estoy comiéndolo.</em><br><strong>Attached to</strong> positive commands: <em>¡Cómelo!</em><br><strong>Before</strong> negative commands: <em>¡No lo comas!</em><br><br>Order when two pronouns: IO + DO (but le/les → se)',
    tags: ['pronouns', 'intermediate']
  },

  // ─── ARTICLES ───────────────────────────────────────────────────────────────
  {
    id: 'c080', deckId: 'articles',
    front: 'Definite and indefinite articles',
    back: '<table><tr><th></th><th>Definite</th><th>Indefinite</th></tr><tr><td>Masc. sing.</td><td>el</td><td>un</td></tr><tr><td>Fem. sing.</td><td>la</td><td>una</td></tr><tr><td>Masc. pl.</td><td>los</td><td>unos</td></tr><tr><td>Fem. pl.</td><td>las</td><td>unas</td></tr><tr><td>Neuter</td><td>lo</td><td>—</td></tr></table>',
    notes: 'el + a/ha: el agua (f), el hacha (f) — fem nouns starting with stressed a/ha use el',
    tags: ['articles', 'beginner']
  },
  {
    id: 'c081', deckId: 'articles',
    front: 'When to omit the article in Spanish',
    back: 'Omit the article with:<br>• Professions after ser: <em>Soy médico.</em><br>• Nationalities after ser: <em>Es francesa.</em><br>• Unmodified nouns of religion/ideology: <em>Es católico.</em><br>• After sin/con/de in many phrases: <em>sin trabajo, con cuidado</em><br>• Days of the week after ser: <em>Hoy es lunes.</em>',
    tags: ['articles', 'intermediate']
  },

  // ─── ADJECTIVES ─────────────────────────────────────────────────────────────
  {
    id: 'c090', deckId: 'adjectives',
    front: 'Adjective agreement in Spanish',
    back: 'Adjectives must agree in <strong>gender</strong> and <strong>number</strong> with the noun:<br><br>un libro rojo → unos libros <em>rojos</em><br>una casa roja → unas casas <em>rojas</em><br><br>Most adjectives ending in -e or consonant: add -s/-es (no gender change):<br>un coche <em>grande</em> → unos coches <em>grandes</em>',
    tags: ['adjectives', 'beginner']
  },
  {
    id: 'c091', deckId: 'adjectives',
    front: 'Adjective position: before or after the noun?',
    back: '<strong>After the noun</strong> (most common): <em>un hombre inteligente</em><br>• Nationality, religion, type/category<br>• Technical/scientific descriptions<br><br><strong>Before the noun</strong> (subjective/emphasis): <em>un gran hombre</em><br>• bueno/malo, grande, pequeño, joven, viejo, nuevo, antiguo<br><br>Some change meaning by position:<br><em>un gran hombre</em> (a great man) vs <em>un hombre grande</em> (a big man)',
    tags: ['adjectives', 'intermediate']
  },

  // ─── PREPOSITIONS ───────────────────────────────────────────────────────────
  {
    id: 'c100', deckId: 'prepositions',
    front: 'Por vs Para — key uses',
    back: '<strong>POR</strong> (cause/means/exchange/duration):<br>• Reason/cause: <em>Gracias por tu ayuda.</em><br>• Exchange: <em>Lo compré por diez euros.</em><br>• Duration: <em>Estudié por tres horas.</em><br>• Agent (passive): <em>fue escrito por Cervantes</em><br><br><strong>PARA</strong> (purpose/destination/deadline/opinion):<br>• Purpose: <em>Estudio para aprender.</em><br>• Destination: <em>Salgo para Madrid.</em><br>• Deadline: <em>para el viernes</em><br>• Opinion: <em>Para mí, es difícil.</em>',
    tags: ['prepositions', 'intermediate']
  },
  {
    id: 'c101', deckId: 'prepositions',
    front: 'Verbs that require a specific preposition',
    back: '<strong>a</strong>: ir a, aprender a, empezar a, volver a, acercarse a<br><strong>de</strong>: hablar de, acordarse de, salir de, depender de, tratarse de<br><strong>en</strong>: pensar en, confiar en, insistir en, tardar en<br><strong>con</strong>: contar con, casarse con, soñar con, hablar con<br><strong>por</strong>: preocuparse por, luchar por, interesarse por',
    tags: ['prepositions', 'verbs', 'intermediate']
  },

  // ─── PERFECT TENSES ─────────────────────────────────────────────────────────
  {
    id: 'c110', deckId: 'perfect',
    front: 'Present perfect (pretérito perfecto) — formation',
    back: '<strong>haber</strong> (present) + past participle<br><br>he / has / ha / hemos / habéis / han + participio<br><br>Regular past participles:<br>• -ar → -ado: <em>hablado, comido... </em>wait<br>• -er/-ir → -ido: <em>comido, vivido</em><br><br>Example: <em>He comido, has hablado, ha vivido</em>',
    tags: ['perfect', 'verbs', 'intermediate']
  },
  {
    id: 'c111', deckId: 'perfect',
    front: 'Irregular past participles',
    back: 'abrir → <strong>abierto</strong><br>cubrir → <strong>cubierto</strong><br>decir → <strong>dicho</strong><br>escribir → <strong>escrito</strong><br>hacer → <strong>hecho</strong><br>morir → <strong>muerto</strong><br>poner → <strong>puesto</strong><br>romper → <strong>roto</strong><br>ver → <strong>visto</strong><br>volver → <strong>vuelto</strong>',
    tags: ['perfect', 'verbs', 'irregular', 'intermediate']
  },

  // ─── COMMANDS (IMPERATIVE) ──────────────────────────────────────────────────
  {
    id: 'c120', deckId: 'commands',
    front: 'Affirmative tú commands',
    back: 'For regular verbs: use the 3rd person singular (él/ella) of the present tense:<br><br>hablar → <strong>habla</strong><br>comer → <strong>come</strong><br>vivir → <strong>vive</strong><br><br>Irregular tú commands: di, haz, ve, pon, sal, sé, ten, ven',
    notes: 'Mnemonic for irregulars: DiHaVePonSalSéTenVen',
    tags: ['commands', 'verbs', 'intermediate']
  },
  {
    id: 'c121', deckId: 'commands',
    front: 'Negative tú commands',
    back: 'Use the present subjunctive (tú form):<br><br>hablar → <strong>no hables</strong><br>comer → <strong>no comas</strong><br>vivir → <strong>no vivas</strong><br><br>These are the opposite vowel from the present:<br>-ar → -es, -er/-ir → -as',
    tags: ['commands', 'verbs', 'intermediate']
  },

  // ─── GUSTAR-TYPE VERBS ──────────────────────────────────────────────────────
  {
    id: 'c130', deckId: 'gustar',
    front: 'How does <em>gustar</em> work?',
    back: '<em>Gustar</em> works "backwards" — the subject is what\'s liked:<br><br><em>Me <strong>gusta</strong> el libro.</em> (The book pleases me.)<br><em>Me <strong>gustan</strong> los libros.</em> (The books please me.)<br><br>Structure: [IO pronoun] + [gusta/gustan] + [subject]<br><br>IO pronouns: me, te, le, nos, os, les',
    tags: ['gustar', 'verbs', 'beginner']
  },
  {
    id: 'c131', deckId: 'gustar',
    front: 'Other verbs that work like <em>gustar</em>',
    back: 'encantar — to love (thing)<br>molestar — to bother<br>doler — to hurt<br>interesar — to interest<br>fascinar — to fascinate<br>aburrir — to bore<br>faltar — to lack/need<br>quedar — to have remaining<br>parecer — to seem<br><br><em>Me duele la cabeza.</em> (My head hurts.)<br><em>Nos faltan tres euros.</em> (We need three euros.)',
    tags: ['gustar', 'verbs', 'intermediate']
  }
];
