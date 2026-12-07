export type ConfidenceLevel = 'sure' | 'unsure' | 'unknown' | null;

export type ConceptCategory = 'metrik' | 'form' | 'bildsprache' | 'analyse';

export interface CompetencyItem {
  id: string;
  label: string;
  shortTitle: string;
  category: ConceptCategory;
  summary: string;
  keyRule: string;
}

export const COMPETENCIES: CompetencyItem[] = [
  {
    id: 'versmass',
    label: 'das Versmaß bestimmen (Jambus, Trochäus, Daktylus, Anapäst)',
    shortTitle: 'Versmaß (Metrum)',
    category: 'metrik',
    summary: 'Regelmäßige Abfolge betonter (X) und unbetonter (x) Silben in einem Vers.',
    keyRule: 'Erste Silbe unbetont → steigend (Jambus / Anapäst). Erste Silbe betont → fallend (Trochäus / Daktylus).'
  },
  {
    id: 'kadenz',
    label: 'die Kadenz bestimmen (männlich/weiblich)',
    shortTitle: 'Kadenz',
    category: 'metrik',
    summary: 'Bezeichnet den Versausgang anhand der letzten Silbe: betont oder unbetont.',
    keyRule: 'Endet auf betonter Silbe (X) = männlich/stumpf. Endet auf unbetonter Silbe (X x) = weiblich/klingend.'
  },
  {
    id: 'enjambement',
    label: 'ein Enjambement erkennen',
    shortTitle: 'Enjambement',
    category: 'form',
    summary: 'Zeilensprung: Ein Satz oder eine Sinneinheit läuft ohne Pause über das Versende in die nächste Zeile weiter.',
    keyRule: 'Gegenteil vom Zeilenstil. Erzeugt Fluss, Unruhe, Drang oder Tempo.'
  },
  {
    id: 'reim',
    label: 'Reimschema und Reimarten benennen',
    shortTitle: 'Reimschema & Reimarten',
    category: 'form',
    summary: 'Anordnung der Endreime über Strophen hinweg (abab, aabb, abba, abcb) sowie Klangreinheit.',
    keyRule: 'Kreuzreim (abab) verbindet Verse schwingend; reiner Reim = identischer Klang ab betontem Vokal.'
  },
  {
    id: 'metapher',
    label: 'Metapher und Vergleich unterscheiden',
    shortTitle: 'Metapher vs. Vergleich',
    category: 'bildsprache',
    summary: 'Beide verknüpfen Bildspender und Bildempfänger – der Vergleich explizit mit Signalwort, die Metapher direkt.',
    keyRule: 'Mit „wie“ oder „als“ → Vergleich. Ohne Vergleichspartikel (Verschmelzung) → Metapher.'
  },
  {
    id: 'personifikation',
    label: 'eine Personifikation erkennen',
    shortTitle: 'Personifikation',
    category: 'bildsprache',
    summary: 'Vermenschlichung von Naturphänomenen, Gegenständen oder abstrakten Begriffen.',
    keyRule: 'Unbelebtes erhält menschliche Handlungen, Gefühle oder Körpermerkmale (z. B. „Brunnen verschlafen rauschen“).'
  },
  {
    id: 'synaesthesie',
    label: 'eine Synästhesie erkennen',
    shortTitle: 'Synästhesie',
    category: 'bildsprache',
    summary: 'Verschmelzung zweier unterschiedlicher Sinneswahrnehmungen in einem sprachlichen Ausdruck.',
    keyRule: 'Mindestens zwei Sinne treffen direkt aufeinander (z. B. Sehen + Hören: „goldene Töne“, „silberner Klang“).'
  },
  {
    id: 'chiffre',
    label: 'erklären, was eine Chiffre ist',
    shortTitle: 'Chiffre (Romantik)',
    category: 'bildsprache',
    summary: 'Ein wiederkehrendes Schlüsselwort mit verdichteter, epochentypischer Bedeutungsaufladung.',
    keyRule: 'Geht über eine einzelne Metapher hinaus: „Posthorn“ = Ferne/Aufbruch, „Fenster“ = Schwelle, „Nacht“ = Sehnsucht.'
  },
  {
    id: 'lyrisches-ich',
    label: 'lyrisches Ich und Sprechsituation beschreiben',
    shortTitle: 'Lyrisches Ich & Sprechsituation',
    category: 'analyse',
    summary: 'Die fiktive Sprechinstanz im Gedicht, ihr Standort, ihre Zeit und ihre innere Haltung.',
    keyRule: 'Niemals mit dem Autor gleichsetzen! Immer Ort, Zeit, Haltung (z. B. einsam am Fenster in der Sommernacht) prüfen.'
  },
  {
    id: 'volksliedstrophe',
    label: 'eine Volksliedstrophe erkennen',
    shortTitle: 'Volksliedstrophe',
    category: 'form',
    summary: 'Schlichte, sangbare Strophenform mit vier Versen, meist drei bis vier Hebungen und einfacher Reimbindung.',
    keyRule: '4 Verse, 3–4 Hebungen, Kreuzreim (abab) oder abcb, oft freie Senkungsfüllung. In „Sehnsucht“: je 2 gekoppelt (8 Verse).'
  },
  {
    id: 'sonett',
    label: 'ein Sonett erkennen',
    shortTitle: 'Sonett',
    category: 'form',
    summary: 'Streng gebaute Gedichtform aus genau 14 Versen, gegliedert in zwei Quartette und zwei Terzette.',
    keyRule: '4 + 4 + 3 + 3 Verse, meist 5-hebiger Jambus, umarmender Reim (abba abba) + Terzettreim, häufig mit Volta (Umschwung).'
  },
  {
    id: 'funktion',
    label: 'die Funktion eines Stilmittels deuten, nicht nur benennen',
    shortTitle: 'Funktion deuten (B-B-W)',
    category: 'analyse',
    summary: 'Verknüpfung von sprachlichem Befund und konkreter inhaltlicher Wirkung im Gedichtzusammenhang.',
    keyRule: 'Dreischritt: 1. Benennen (Beleg) → 2. Beschreiben (Was passiert?) → 3. Wirkung deuten (Was drückt es für die Stimmung aus?).'
  }
];

export interface ScansionExercise {
  id: string;
  sourceLabel: string;
  verse: string;
  syllables: string[];
  /** true = betont (X), false = unbetont (x) */
  stresses: boolean[];
  meterType: 'Jambus' | 'Trochäus' | 'Daktylus' | 'Anapäst' | 'Freie Füllung (Volksliedton)';
  hebungen: number;
  cadence: 'männlich' | 'weiblich';
  explanation: string;
}

export const SCANSION_EXERCISES: ScansionExercise[] = [
  {
    id: 'kurzaufgabe-1',
    sourceLabel: 'Diagnosebogen · Teil 2, Aufgabe 1',
    verse: 'Am Abend schweigt der kühle Wald',
    syllables: ['Am', 'A-', 'bend', 'schweigt', 'der', 'küh-', 'le', 'Wald'],
    stresses: [false, true, false, true, false, true, false, true],
    meterType: 'Jambus',
    hebungen: 4,
    cadence: 'männlich',
    explanation: 'Auf jede unbetonte Silbe folgt eine betonte Silbe (x X | x X | x X | x X). Das ergibt einen 4-hebigen Jambus. Weil die letzte Silbe „Wald“ betont ist, liegt eine männliche (stumpfe) Kadenz vor.'
  },
  {
    id: 'kurzaufgabe-2',
    sourceLabel: 'Diagnosebogen · Teil 2, Aufgabe 2',
    verse: 'Die Nacht ist still und leise',
    syllables: ['Die', 'Nacht', 'ist', 'still', 'und', 'lei-', 'se'],
    stresses: [false, true, false, true, false, true, false],
    meterType: 'Jambus',
    hebungen: 3,
    cadence: 'weiblich',
    explanation: 'Das Muster lautet x X | x X | x X | x (3-hebiger Jambus). Das Schlusswort „lei-se“ endet auf der unbetonten Silbe „-se“ – deshalb ist die Kadenz weiblich (klingend).'
  },
  {
    id: 'trochaeus-uebung',
    sourceLabel: 'Übungsbeispiel · Trochäus',
    verse: 'Dunkle Wälder rauschen leise',
    syllables: ['Dunk-', 'le', 'Wäl-', 'der', 'rau-', 'schen', 'lei-', 'se'],
    stresses: [true, false, true, false, true, false, true, false],
    meterType: 'Trochäus',
    hebungen: 4,
    cadence: 'weiblich',
    explanation: 'Der Vers beginnt direkt mit einer betonten Silbe: X x | X x | X x | X x. Das ist ein 4-hebiger Trochäus mit weiblicher Kadenz („-se“ unbetont).'
  },
  {
    id: 'daktylus-uebung',
    sourceLabel: 'Übungsbeispiel · Daktylus',
    verse: 'Wandern durch schattige Täler',
    syllables: ['Wan-', 'dern', 'durch', 'schat-', 'ti-', 'ge', 'Tä-', 'ler'],
    stresses: [true, false, false, true, false, false, true, false],
    meterType: 'Daktylus',
    hebungen: 3,
    cadence: 'weiblich',
    explanation: 'Auf eine betonte Silbe folgen zwei unbetonte Silben (X x x | X x x | X x). Dieser Dreiertakt mit betonter Anfangssilbe heißt Daktylus.'
  },
  {
    id: 'anapaest-uebung',
    sourceLabel: 'Übungsbeispiel · Anapäst',
    verse: 'In der präch-tigen Sommernacht',
    syllables: ['In', 'der', 'präch-', 'ti-', 'gen', 'Som-', 'mer-', 'nacht'],
    stresses: [false, false, true, false, false, true, false, true],
    meterType: 'Anapäst',
    hebungen: 3,
    cadence: 'männlich',
    explanation: 'Zwei unbetonte Silben führen zu einer betonten Silbe hin (x x X | x x X | x X). Dieser drängende Auftakt prägt auch den Refrainvers in Eichendorffs „Sehnsucht“.'
  }
];

export interface MeterBlueprint {
  name: 'Jambus' | 'Trochäus' | 'Daktylus' | 'Anapäst';
  pattern: ('X' | 'x')[];
  patternLabel: string;
  direction: 'steigend' | 'fallend';
  feel: string;
  example: string;
  exampleMarked: { syl: string; stressed: boolean }[];
}

export const METER_BLUEPRINTS: MeterBlueprint[] = [
  {
    name: 'Jambus',
    pattern: ['x', 'X'],
    patternLabel: 'x X (unbetont – betont)',
    direction: 'steigend',
    feel: 'Natürlich sprechend, fließend, vorwärtsschreitend (häufigstes deutsches Versmaß).',
    example: 'Am Abend schweigt der kühle Wald',
    exampleMarked: [
      { syl: 'Am', stressed: false },
      { syl: 'A-', stressed: true },
      { syl: 'bend', stressed: false },
      { syl: 'schweigt', stressed: true },
      { syl: 'der', stressed: false },
      { syl: 'küh-', stressed: true },
      { syl: 'le', stressed: false },
      { syl: 'Wald', stressed: true }
    ]
  },
  {
    name: 'Trochäus',
    pattern: ['X', 'x'],
    patternLabel: 'X x (betont – unbetont)',
    direction: 'fallend',
    feel: 'Bestimmt, ruhig, oft nachdenklich oder feierlich abfallend.',
    example: 'Stille Nacht im tiefen Tal',
    exampleMarked: [
      { syl: 'Stil-', stressed: true },
      { syl: 'le', stressed: false },
      { syl: 'Nacht', stressed: true },
      { syl: 'im', stressed: false },
      { syl: 'tie-', stressed: true },
      { syl: 'fen', stressed: false },
      { syl: 'Tal', stressed: true }
    ]
  },
  {
    name: 'Daktylus',
    pattern: ['X', 'x', 'x'],
    patternLabel: 'X x x (betont – unbetont – unbetont)',
    direction: 'fallend',
    feel: 'Beschwingt, tänzerisch, rollend – wie ein Walzertakt.',
    example: 'Rauschende Wälder am Hang',
    exampleMarked: [
      { syl: 'Rau-', stressed: true },
      { syl: 'schen-', stressed: false },
      { syl: 'de', stressed: false },
      { syl: 'Wäl-', stressed: true },
      { syl: 'der', stressed: false },
      { syl: 'am', stressed: false },
      { syl: 'Hang', stressed: true }
    ]
  },
  {
    name: 'Anapäst',
    pattern: ['x', 'x', 'X'],
    patternLabel: 'x x X (unbetont – unbetont – betont)',
    direction: 'steigend',
    feel: 'Drängend, stürmisch, sehnsüchtig vorwärts drängend.',
    example: 'Und es rauscht in der Nacht',
    exampleMarked: [
      { syl: 'Und', stressed: false },
      { syl: 'es', stressed: false },
      { syl: 'rauscht', stressed: true },
      { syl: 'in', stressed: false },
      { syl: 'der', stressed: false },
      { syl: 'Nacht', stressed: true }
    ]
  }
];

export interface PoemLine {
  number: number;
  stanza: 1 | 2 | 3;
  text: string;
  scansion: string;
  hebungen: number;
  cadence: 'männlich' | 'weiblich';
  rhymeLetter: string;
  enjambementWithNext?: boolean;
  worksheetHighlighted?: boolean;
  highlightPhrase?: string;
  annotationId?: string;
}

export interface PoemAnnotation {
  id: string;
  verseRef: string;
  quote: string;
  category: string;
  devices: string[];
  chiffreMeaning?: string;
  bbw: {
    benennen: string;
    beschreiben: string;
    wirkung: string;
  };
}

export const SEHNSUCHT_LINES: PoemLine[] = [
  // Strophe 1
  { number: 1, stanza: 1, text: 'Es schienen so golden die Sterne,', scansion: 'x X x x X x x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'a', highlightPhrase: 'golden die Sterne', annotationId: 'sterne' },
  { number: 2, stanza: 1, text: 'Am Fenster ich einsam stand', scansion: 'x X x x X x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'b', highlightPhrase: 'Am Fenster ich einsam stand', annotationId: 'fenster' },
  { number: 3, stanza: 1, text: 'Und hörte aus weiter Ferne', scansion: 'x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'a' },
  { number: 4, stanza: 1, text: 'Ein Posthorn im stillen Land.', scansion: 'x X x x X x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'b', highlightPhrase: 'Ein Posthorn', annotationId: 'posthorn' },
  { number: 5, stanza: 1, text: 'Das Herz mir im Leib entbrennte,', scansion: 'x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'c', worksheetHighlighted: true, highlightPhrase: 'Das Herz mir im Leib entbrennte,', annotationId: 'herz-entbrennte' },
  { number: 6, stanza: 1, text: "Da hab' ich mir heimlich gedacht:", scansion: 'x X x x X x x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'd' },
  { number: 7, stanza: 1, text: 'Ach wer da mitreisen könnte', scansion: 'x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'c', highlightPhrase: 'Ach wer da mitreisen könnte', annotationId: 'mitreisen' },
  { number: 8, stanza: 1, text: 'In der prächtigen Sommernacht!', scansion: 'x x X x x X x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'd', highlightPhrase: 'prächtigen Sommernacht', annotationId: 'sommernacht' },
  // Strophe 2
  { number: 9, stanza: 2, text: 'Zwei junge Gesellen gingen', scansion: 'x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'e', enjambementWithNext: true, highlightPhrase: 'Zwei junge Gesellen gingen / Vorüber', annotationId: 'gesellen' },
  { number: 10, stanza: 2, text: 'Vorüber am Bergeshang,', scansion: 'x X x x X x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'f' },
  { number: 11, stanza: 2, text: 'Ich hörte im Wandern sie singen', scansion: 'x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'e', enjambementWithNext: true },
  { number: 12, stanza: 2, text: 'Die stille Gegend entlang:', scansion: 'x X x X x x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'f' },
  { number: 13, stanza: 2, text: 'Von schwindelnden Felsenschlüften,', scansion: 'x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'g', highlightPhrase: 'schwindelnden Felsenschlüften', annotationId: 'felsenschluefte' },
  { number: 14, stanza: 2, text: 'Wo die Wälder rauschen so sacht,', scansion: 'x x X x X x x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'h' },
  { number: 15, stanza: 2, text: 'Von Quellen, die von den Klüften', scansion: 'x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'g', enjambementWithNext: true, highlightPhrase: 'Sich stürzen in die Waldesnacht', annotationId: 'quellen' },
  { number: 16, stanza: 2, text: 'Sich stürzen in die Waldesnacht.', scansion: 'x X x x x X x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'h' },
  // Strophe 3
  { number: 17, stanza: 3, text: 'Sie sangen von Marmorbildern,', scansion: 'x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'i', highlightPhrase: 'Marmorbildern', annotationId: 'marmorbilder' },
  { number: 18, stanza: 3, text: "Von Gärten, die über'm Gestein", scansion: 'x X x x X x x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'j', enjambementWithNext: true },
  { number: 19, stanza: 3, text: 'In dämmernden Lauben verwildern,', scansion: 'x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'i' },
  { number: 20, stanza: 3, text: 'Palästen im Mondenschein,', scansion: 'x X x x X x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'j', highlightPhrase: 'Palästen im Mondenschein', annotationId: 'mondenschein' },
  { number: 21, stanza: 3, text: 'Wo die Mädchen am Fenster lauschen,', scansion: 'x x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'k' },
  { number: 22, stanza: 3, text: 'Wann der Lauten Klang erwacht', scansion: 'x x X x X x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'l', highlightPhrase: 'der Lauten Klang erwacht', annotationId: 'lauten' },
  { number: 23, stanza: 3, text: 'Und die Brunnen verschlafen rauschen', scansion: 'x x X x x X x X x', hebungen: 3, cadence: 'weiblich', rhymeLetter: 'k', highlightPhrase: 'Brunnen verschlafen rauschen', annotationId: 'brunnen' },
  { number: 24, stanza: 3, text: 'In der prächtigen Sommernacht. –', scansion: 'x x X x x X x X', hebungen: 3, cadence: 'männlich', rhymeLetter: 'l' }
];

export const POEM_ANNOTATIONS: Record<string, PoemAnnotation> = {
  sterne: {
    id: 'sterne',
    verseRef: 'V. 1',
    quote: 'Es schienen so golden die Sterne,',
    category: 'Stimmung & Naturbild',
    devices: ['Inversion / Epitheton „golden“', 'Chiffre: Nacht/Sterne'],
    chiffreMeaning: 'Sterne und Nacht stehen in der Romantik für Unendlichkeit, Verheißung und Weite.',
    bbw: {
      benennen: 'Romantisches Naturmotiv / schmückendes Beiwort („golden“, V. 1).',
      beschreiben: 'Bereits der erste Vers eröffnet eine verzauberte, friedliche Nachtkulisse, bevor das lyrische Ich selbst sichtbar wird.',
      wirkung: 'Erzeugt eine harmonische, sehnsuchtsvolle Grundstimmung und weckt den Wunsch nach Entgrenzung.'
    }
  },
  fenster: {
    id: 'fenster',
    verseRef: 'V. 2',
    quote: 'Am Fenster ich einsam stand',
    category: 'Sprechsituation & Chiffre',
    devices: ['Chiffre: Fenster', 'Inversion („ich einsam stand“)'],
    chiffreMeaning: 'Das Fenster ist eine zentrale romantische Schwelle: Es trennt den engen, bürgerlichen Innenraum (Alltag/Einsamkeit) von der weiten, freien Außenwelt.',
    bbw: {
      benennen: 'Chiffre „Fenster“ (V. 2) in Verbindung mit dem lyrischen Ich.',
      beschreiben: 'Das Ich steht reglos und allein im geschlossenen Raum und blickt hinaus in die nächtliche Landschaft.',
      wirkung: 'Macht den inneren Konflikt zwischen Enge/Einsamkeit und Freiheitsdrang räumlich sichtbar.'
    }
  },
  posthorn: {
    id: 'posthorn',
    verseRef: 'V. 4',
    quote: 'Ein Posthorn im stillen Land.',
    category: 'Schlüsselchiffre',
    devices: ['Chiffre: Posthorn', 'Akustisches Motiv'],
    chiffreMeaning: 'Das Posthorn ist in der Romantik das Signal für Reise, Aufbruch, Ferne und Abenteuer – es ruft den Menschen aus der Sesshaftigkeit hinaus.',
    bbw: {
      benennen: 'Romantische Chiffre „Posthorn“ (V. 4) im Kontrast zum „stillen Land“.',
      beschreiben: 'Ein ferner Klang durchbricht die nächtliche Stille und trifft unmittelbar auf die Wahrnehmung des einsamen Ichs.',
      wirkung: 'Der Klang wirkt als akustischer Auslöser der Sehnsucht: Die Ferne lockt und setzt die innere Bewegung in Gang.'
    }
  },
  'herz-entbrennte': {
    id: 'herz-entbrennte',
    verseRef: 'V. 5 (auf dem Arbeitsblatt markiert)',
    quote: 'Das Herz mir im Leib entbrennte,',
    category: 'Metapher & Wendepunkt',
    devices: ['Metapher („Herz entbrennte“)', 'Alliteration („Leib“ / archaische Form)'],
    bbw: {
      benennen: 'Feuer-Metapher („Das Herz mir im Leib entbrennte“, V. 5).',
      beschreiben: 'Die innere Gefühlsregung wird ohne Vergleichswort („wie“) als plötzliches Entflammen im eigenen Körper beschrieben.',
      wirkung: 'Verdeutlicht die überwältigende, fast körperlich spürbare Intensität der erwachten Sehnsucht nach dem Posthornklang – es handelt sich nicht um bloße Neugier, sondern um leidenschaftliches inneres Brennen.'
    }
  },
  mitreisen: {
    id: 'mitreisen',
    verseRef: 'V. 7',
    quote: 'Ach wer da mitreisen könnte',
    category: 'Sprechsituation & Ausruf',
    devices: ['Interjektion („Ach“)', 'Konjunktiv II („könnte“)'],
    bbw: {
      benennen: 'Klage-Ausruf („Ach“) mit Konjunktiv II („könnte“, V. 7).',
      beschreiben: 'Das Ich formuliert seinen Wunsch als unerfüllt bzw. bloß erträumt („heimlich gedacht“, V. 6).',
      wirkung: 'Unterstreicht die passive Sehnsucht des Ichs: Es bleibt am Fenster zurück, während andere aufbrechen.'
    }
  },
  sommernacht: {
    id: 'sommernacht',
    verseRef: 'V. 8 & V. 24',
    quote: 'In der prächtigen Sommernacht!',
    category: 'Klammer & Refrain',
    devices: ['Refrainartige Wiederholung (V. 8 / V. 24)', 'Wechsel von Ausrufezeichen zu Punkt'],
    bbw: {
      benennen: 'Rahmende Wiederholung des Schlussverses (V. 8 und V. 24).',
      beschreiben: 'Strophe 1 endet mit einem sehnsüchtigen Ausruf (!), Strophe 3 schließt mit demselben Vers – nun aber ruhig mit Punkt und Gedankenstrich (–).',
      wirkung: 'Verwandelt das Gedicht in einen Traum-Kreislauf: Die akute Unruhe geht am Ende in ein verträumtes Nachklingen über.'
    }
  },
  gesellen: {
    id: 'gesellen',
    verseRef: 'V. 9–12',
    quote: 'Zwei junge Gesellen gingen / Vorüber am Bergeshang,',
    category: 'Motivik & Enjambement',
    devices: ['Enjambement (V. 9/10 & V. 11/12)', 'Romantische Figur: wandernde Gesellen'],
    bbw: {
      benennen: 'Enjambements in V. 9/10 und V. 11/12 beim Auftritt der „jungen Gesellen“.',
      beschreiben: 'Der Satzfluss überspringt jeweils das Versende ohne Punkt oder Komma.',
      wirkung: 'Ahmt die fließende Vorwärtsbewegung der Wanderer nach und hebt sie dynamisch vom stillstehenden lyrischen Ich am Fenster ab.'
    }
  },
  felsenschluefte: {
    id: 'felsenschluefte',
    verseRef: 'V. 13–14',
    quote: 'Von schwindelnden Felsenschlüften, / Wo die Wälder rauschen so sacht,',
    category: 'Naturmotivik',
    devices: ['Epitheton („schwindelnden“)', 'Lautmalerei / Onomatopoesie („rauschen so sacht“)'],
    chiffreMeaning: 'Schwindelnde Höhen, tiefe Schluchten und rauschende Wälder verkörpern die erhabene, ungezähmte deutsche Natur.',
    bbw: {
      benennen: 'Kontrast aus schroffer Natur („Felsenschlüften“) und Lautmalerei („rauschen so sacht“, V. 13 f.).',
      beschreiben: 'Die weichen sch-/s-Laute im „Rauschen“ beruhigen das bedrohlich Tiefe der „schwindelnden“ Schluchten.',
      wirkung: 'Die Natur erscheint gleichzeitig geheimnisvoll-wild und tröstlich-musikalisch.'
    }
  },
  quellen: {
    id: 'quellen',
    verseRef: 'V. 15–16',
    quote: 'Von Quellen, die von den Klüften / Sich stürzen in die Waldesnacht.',
    category: 'Enjambement & Dynamik',
    devices: ['Enjambement (V. 15/16)', 'Dynamisches Verb („sich stürzen“)'],
    bbw: {
      benennen: 'Enjambement über V. 15–16 mit dem reflexiven Bewegungsverb „sich stürzen“.',
      beschreiben: 'Durch den Zeilensprung „stürzt“ der Satz syntaktisch selbst von V. 15 in V. 16 hinab.',
      wirkung: 'Bildet die ungestüme Kraft der Wasserfälle formal nach und intensiviert das Bild romantischer Lebendigkeit.'
    }
  },
  marmorbilder: {
    id: 'marmorbilder',
    verseRef: 'V. 17–19',
    quote: 'Sie sangen von Marmorbildern, / Von Gärten, die über’m Gestein / In dämmernden Lauben verwildern,',
    category: 'Italien-Motiv & Chiffre',
    devices: ['Chiffre: Marmorbilder / verwilderte Gärten', 'Enjambement (V. 18/19)'],
    chiffreMeaning: 'Marmorstatuen und überwucherte Gärten verweisen bei Eichendorff auf eine erträumte südliche/italienische Traumwelt voller Schönheit, Vergangenheit und leiser Verlockung.',
    bbw: {
      benennen: 'Chiffren „Marmorbilder“ und „verwildernde Gärten“ (V. 17–19).',
      beschreiben: 'Der Blick schwenkt in der dritten Strophe von der rauen Bergwelt in eine antikisch-mediterrane Kulturlandschaft im Dämmerlicht.',
      wirkung: 'Steigert die Fernsehnsucht ins Traumhafte und Geheimnisvolle – Kunst und Natur verschmelzen.'
    }
  },
  mondenschein: {
    id: 'mondenschein',
    verseRef: 'V. 20',
    quote: 'Palästen im Mondenschein,',
    category: 'Romantische Lichtchiffre',
    devices: ['Chiffre: Mondenschein'],
    chiffreMeaning: 'Mondlicht löst scharfe Alltags-Konturen auf und taucht die Welt in einen märchenhaften Zauber.',
    bbw: {
      benennen: 'Licht-Chiffre „Mondenschein“ (V. 20).',
      beschreiben: 'Prachtvolle Paläste werden nicht im nüchternen Tageslicht, sondern im silbrig-diffusen Nachtlicht imaginiert.',
      wirkung: 'Entrückt das Ziel der Sehnsucht aus der Realität in eine poetische Gegenwelt.'
    }
  },
  lauten: {
    id: 'lauten',
    verseRef: 'V. 22',
    quote: 'Wann der Lauten Klang erwacht',
    category: 'Personifikation & Musik',
    devices: ['Personifikation („Klang erwacht“)', 'Musikmotiv („Lauten“)'],
    bbw: {
      benennen: 'Personifikation („der Lauten Klang erwacht“, V. 22).',
      beschreiben: 'Dem Klang eines Instruments wird ein menschliches Aufwachen zugeschrieben.',
      wirkung: 'Lässt die nächtliche Traumlandschaft lebendig werden: Erst nachts „erwacht“ die eigentliche Poesie.'
    }
  },
  brunnen: {
    id: 'brunnen',
    verseRef: 'V. 23',
    quote: 'Und die Brunnen verschlafen rauschen',
    category: 'Personifikation & Klang',
    devices: ['Personifikation („Brunnen verschlafen rauschen“)', 'Lautmalerei („rauschen“)'],
    bbw: {
      benennen: 'Personifikation („die Brunnen verschlafen rauschen“, V. 23).',
      beschreiben: 'Den rauschenden Brunnen wird der menschliche Zustand der Verschlafenheit beigelegt.',
      wirkung: 'Erzeugt eine beruhigende, halbträumerische Atmosphäre am Gedichtende und führt die innere Unruhe des Anfangs in friedliche Hingabe.'
    }
  }
};

export interface QuizQuestion {
  id: string;
  competencyId: string;
  competencyLabel: string;
  type: 'choice' | 'scansion';
  prompt: string;
  contextQuote?: string;
  options?: {
    id: string;
    label: string;
    detail?: string;
  }[];
  correctOptionId?: string;
  scansionTarget?: {
    syllables: string[];
    stresses: boolean[];
  };
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-versmass-1',
    competencyId: 'versmass',
    competencyLabel: 'Versmaß bestimmen',
    type: 'scansion',
    prompt: 'Markiere alle betonten Silben (X) in dieser Zeile aus Teil 2 des Diagnosebogens:',
    contextQuote: 'Am Abend schweigt der kühle Wald',
    scansionTarget: {
      syllables: ['Am', 'A-', 'bend', 'schweigt', 'der', 'küh-', 'le', 'Wald'],
      stresses: [false, true, false, true, false, true, false, true]
    },
    explanation: 'x X | x X | x X | x X → 4-hebiger Jambus mit männlicher Kadenz („Wald“).'
  },
  {
    id: 'q-versmass-2',
    competencyId: 'versmass',
    competencyLabel: 'Versmaß bestimmen',
    type: 'choice',
    prompt: 'Welches Versmaß beginnt betont und hat danach zwei unbetonte Silben (X x x)?',
    options: [
      { id: 'jambus', label: 'Jambus (x X)' },
      { id: 'trochaeus', label: 'Trochäus (X x)' },
      { id: 'daktylus', label: 'Daktylus (X x x)' },
      { id: 'anapaest', label: 'Anapäst (x x X)' }
    ],
    correctOptionId: 'daktylus',
    explanation: 'Der Daktylus (griech. „Finger“: ein langes Glied, zwei kurze) folgt dem Muster X x x.'
  },
  {
    id: 'q-kadenz-1',
    competencyId: 'kadenz',
    competencyLabel: 'Kadenz bestimmen',
    type: 'choice',
    prompt: 'Welche Kadenz liegt im Vers „Die Nacht ist still und leise“ vor?',
    contextQuote: 'Die Nacht ist still und lei-se',
    options: [
      { id: 'maennlich', label: 'Männliche (stumpfe) Kadenz' },
      { id: 'weiblich', label: 'Weibliche (klingende) Kadenz' }
    ],
    correctOptionId: 'weiblich',
    explanation: 'Die letzte Silbe „-se“ in „lei-se“ ist unbetont (X x). Ein unbetonter Versausgang heißt weibliche/klingende Kadenz.'
  },
  {
    id: 'q-kadenz-2',
    competencyId: 'kadenz',
    competencyLabel: 'Kadenz bestimmen',
    type: 'choice',
    prompt: 'Betrachte V. 1 und V. 2 in Eichendorffs „Sehnsucht“. Welche Abfolge der Kadenzen liegt vor?',
    contextQuote: '1: Es schienen so golden die Sterne,\n2: Am Fenster ich einsam stand',
    options: [
      { id: 'w-m', label: 'V. 1 weiblich, V. 2 männlich' },
      { id: 'm-w', label: 'V. 1 männlich, V. 2 weiblich' },
      { id: 'w-w', label: 'Beide Verse weiblich' },
      { id: 'm-m', label: 'Beide Verse männlich' }
    ],
    correctOptionId: 'w-m',
    explanation: '„Ster-ne“ endet unbetont (weiblich), „stand“ ist einsilbig betont (männlich). Dieser Wechsel zieht sich durch das gesamte Gedicht!'
  },
  {
    id: 'q-enjambement-1',
    competencyId: 'enjambement',
    competencyLabel: 'Enjambement erkennen',
    type: 'choice',
    prompt: 'Welches Verspaar aus „Sehnsucht“ enthält ein klares Enjambement (Zeilensprung)?',
    options: [
      { id: 'v15-16', label: '„Von Quellen, die von den Klüften / Sich stürzen in die Waldesnacht.“ (V. 15–16)' },
      { id: 'v7-8', label: '„Ach wer da mitreisen könnte / In der prächtigen Sommernacht!“ (V. 7–8)' },
      { id: 'v5-6', label: '„Das Herz mir im Leib entbrennte, / Da hab’ ich mir heimlich gedacht:“ (V. 5–6)' }
    ],
    correctOptionId: 'v15-16',
    explanation: 'In V. 15–16 wird der Relativsatz zwischen Subjekt („Quellen, die…“) und Prädikat („Sich stürzen“) über das Versende hinweg unterbrochen – das erzeugt die stürzende Bewegung.'
  },
  {
    id: 'q-synaesthesie-1',
    competencyId: 'synaesthesie',
    competencyLabel: 'Synästhesie erkennen',
    type: 'choice',
    prompt: 'Welches Beispiel zeigt eine echte Synästhesie (und nicht nur eine einfache Metapher oder Personifikation)?',
    options: [
      { id: 'goldene-toene', label: '„Ein goldener Klang schwebte durch die Nacht“' },
      { id: 'brunnen', label: '„Und die Brunnen verschlafen rauschen“' },
      { id: 'herz', label: '„Das Herz mir im Leib entbrennte“' },
      { id: 'schnee', label: '„Der Schnee glänzte wie weiße Seide“' }
    ],
    correctOptionId: 'goldene-toene',
    explanation: 'Bei „goldener Klang“ verschmelzen zwei unterschiedliche Sinneskanäle: Sehen („golden“) und Hören („Klang“). „Brunnen verschlafen“ ist eine Personifikation, „Herz entbrennte“ eine Metapher.'
  },
  {
    id: 'q-chiffre-1',
    competencyId: 'chiffre',
    competencyLabel: 'Chiffre erklären',
    type: 'choice',
    prompt: 'Was unterscheidet eine romantische „Chiffre“ (wie „Posthorn“ oder „Fenster“ bei Eichendorff) von einer beliebigen Metapher?',
    options: [
      { id: 'epochal', label: 'Sie trägt eine wiederkehrende, überindividuelle Epochenbedeutung (z. B. Posthorn = Aufbruch/Ferne).' },
      { id: 'vergleich', label: 'Sie enthält immer das Wort „wie“ oder „als“.' },
      { id: 'reim', label: 'Sie darf nur am Ende einer Strophe im Reim stehen.' },
      { id: 'mensch', label: 'Sie vermenschlicht ausschließlich Naturgegenstände.' }
    ],
    correctOptionId: 'epochal',
    explanation: 'Chiffren sind epochentypische Schlüsselwörter. In der Romantik signalisiert das Posthorn sofort Fernweh, das Fenster die Grenze zwischen Alltag und Freiheit.'
  },
  {
    id: 'q-volkslied-1',
    competencyId: 'volksliedstrophe',
    competencyLabel: 'Volksliedstrophe erkennen',
    type: 'choice',
    prompt: 'Warum ordnet man Eichendorffs „Sehnsucht“ der Tradition der Volksliedstrophe zu, obwohl jede Strophe 8 Verse hat?',
    options: [
      { id: 'doppel', label: 'Jede 8-zeilige Strophe besteht aus zwei gekoppelten 4-zeiligen Volksliedstrophen (abab + cdcd, je 3 Hebungen).' },
      { id: 'sonett', label: 'Weil 8 + 8 + 8 Verse fast genauso lang sind wie ein Sonett.' },
      { id: 'reimlos', label: 'Weil das Gedicht auf Endreime komplett verzichtet.' }
    ],
    correctOptionId: 'doppel',
    explanation: 'Genau! 3–4 Hebungen, schlichter Kreuzreim (abab), freie Senkungsfüllung und sangbarer Ton sind typisch für die Volksliedstrophe – Eichendorff verdoppelt sie hier zur 8-zeiligen Strophe.'
  },
  {
    id: 'q-sonett-1',
    competencyId: 'sonett',
    competencyLabel: 'Sonett erkennen',
    type: 'choice',
    prompt: 'Woran erkennst du ein klassisches Sonett auf den ersten Blick?',
    options: [
      { id: '14-verse', label: '14 Verse: zwei Quartette (4+4) und zwei Terzette (3+3), meist mit gedanklichem Umschwung (Volta).' },
      { id: '3-strophen', label: 'Drei achtzeilige Strophen mit Kreuzreim.' },
      { id: 'paarreim', label: 'Beliebig viele vierzeilige Strophen im Paarreim (aabb).' }
    ],
    correctOptionId: '14-verse',
    explanation: 'Das Sonett ist streng architektonisch: 14 Verse (2 × 4 + 2 × 3), in der Regel im 5-hebigen Jambus oder Alexandriner, oft mit umarmendem Reim (abba abba) in den Quartetten.'
  },
  {
    id: 'q-metapher-1',
    competencyId: 'metapher',
    competencyLabel: 'Metapher vs. Vergleich',
    type: 'choice',
    prompt: 'Bestimme das Stilmittel in V. 5: „Das Herz mir im Leib entbrennte“',
    options: [
      { id: 'metapher', label: 'Metapher (direkte Übertragung ohne „wie“)' },
      { id: 'vergleich', label: 'Vergleich (explizite Verknüpfung)' },
      { id: 'synaesthesie', label: 'Synästhesie (Sinnesverschmelzung)' }
    ],
    correctOptionId: 'metapher',
    explanation: 'Das Gefühl der Sehnsucht wird direkt mit Feuer/Entbrennen gleichgesetzt – ohne Vergleichspartikel („wie“).'
  },
  {
    id: 'q-funktion-1',
    competencyId: 'funktion',
    competencyLabel: 'Funktion deuten (B-B-W)',
    type: 'choice',
    prompt: 'Welche Aussage zu V. 23 („Und die Brunnen verschlafen rauschen“) deutet die FUNKTION am besten (statt nur zu benennen)?',
    options: [
      { id: 'deutung', label: 'Die Personifikation „verschlafen“ überträgt menschliche Müdigkeit auf das Wasser und verwandelt das anfängliche Fernweh in eine traumhafte, beruhigte Abendstimmung.' },
      { id: 'nur-name', label: 'In Vers 23 verwendet Eichendorff eine Personifikation bei „Brunnen verschlafen rauschen“.' },
      { id: 'nur-reim', label: '„Rauschen“ reimt sich in Vers 23 auf „lauschen“ in Vers 21 (Kreuzreim).' }
    ],
    correctOptionId: 'deutung',
    explanation: 'Im LK Deutsch 12 reicht reines Benennen nicht! Erst wenn du zeigst, welche Atmosphäre oder innere Haltung das Bild im Kontext erzeugt, hast du die Funktion gedeutet.'
  }
];

export interface ShortTaskExample {
  id: string;
  label: string;
  isOriginalSheet: boolean;
  prompt: string;
  quote?: string;
  kind: 'scansion' | 'choice' | 'open-guided';
  // For scansion tasks
  syllables?: string[];
  stresses?: boolean[];
  meterAnswer?: 'Jambus' | 'Trochäus' | 'Daktylus' | 'Anapäst';
  hebungenAnswer?: number;
  // For choice & open-guided tasks
  options?: { id: string; label: string }[];
  correctOptionId?: string;
  openPlaceholder?: string;
  modelAnswer?: string;
  explanation: string;
}

export interface ShortTaskGroup {
  number: number;
  competencyId: string;
  secondaryCompetencyId?: string;
  title: string;
  examples: ShortTaskExample[];
}

export const SHORT_TASKS: ShortTaskGroup[] = [
  {
    number: 1,
    competencyId: 'versmass',
    title: 'Bestimme das Versmaß',
    examples: [
      {
        id: 't1-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Markiere alle betonten Silben (X), bestimme das Versmaß und die Zahl der Hebungen:',
        quote: '„Am Abend schweigt der kühle Wald“',
        kind: 'scansion',
        syllables: ['Am', 'A-', 'bend', 'schweigt', 'der', 'küh-', 'le', 'Wald'],
        stresses: [false, true, false, true, false, true, false, true],
        meterAnswer: 'Jambus',
        hebungenAnswer: 4,
        explanation: 'x X | x X | x X | x X → 4-hebiger Jambus (Auftakt unbetont, regelmäßiger Wechsel).'
      },
      {
        id: 't1-ex2',
        label: 'Beispiel 2',
        isOriginalSheet: false,
        prompt: 'Markiere alle betonten Silben (X), bestimme das Versmaß und die Zahl der Hebungen:',
        quote: '„Dunkle Wälder rauschen leise“',
        kind: 'scansion',
        syllables: ['Dunk-', 'le', 'Wäl-', 'der', 'rau-', 'schen', 'lei-', 'se'],
        stresses: [true, false, true, false, true, false, true, false],
        meterAnswer: 'Trochäus',
        hebungenAnswer: 4,
        explanation: 'X x | X x | X x | X x → 4-hebiger Trochäus (Beginnt direkt betont!).'
      },
      {
        id: 't1-ex3',
        label: 'Beispiel 3',
        isOriginalSheet: false,
        prompt: 'Markiere alle betonten Silben (X), bestimme das Versmaß und die Zahl der Hebungen:',
        quote: '„Wandern durch schattige Täler“',
        kind: 'scansion',
        syllables: ['Wan-', 'dern', 'durch', 'schat-', 'ti-', 'ge', 'Tä-', 'ler'],
        stresses: [true, false, false, true, false, false, true, false],
        meterAnswer: 'Daktylus',
        hebungenAnswer: 3,
        explanation: 'X x x | X x x | X x → 3-hebiger Daktylus (eine betonte, zwei unbetonte Silben).'
      },
      {
        id: 't1-ex4',
        label: 'Beispiel 4',
        isOriginalSheet: false,
        prompt: 'Markiere alle betonten Silben (X), bestimme das Versmaß und die Zahl der Hebungen:',
        quote: '„Und es rauscht in der Nacht“',
        kind: 'scansion',
        syllables: ['Und', 'es', 'rauscht', 'in', 'der', 'Nacht'],
        stresses: [false, false, true, false, false, true],
        meterAnswer: 'Anapäst',
        hebungenAnswer: 2,
        explanation: 'x x X | x x X → 2-hebiger Anapäst (zwei unbetonte Silben führen auf die Hebung zu).'
      }
    ]
  },
  {
    number: 2,
    competencyId: 'kadenz',
    title: 'Männliche oder weibliche Kadenz?',
    examples: [
      {
        id: 't2-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Bestimme die Kadenz des Verses:',
        quote: '„Die Nacht ist still und leise“',
        kind: 'choice',
        options: [
          { id: 'maennlich', label: 'Männliche (stumpfe) Kadenz – letzte Silbe betont' },
          { id: 'weiblich', label: 'Weibliche (klingende) Kadenz – letzte Silbe unbetont' }
        ],
        correctOptionId: 'weiblich',
        explanation: '„lei-se“ endet auf der unbetonten Silbe „-se“ (X x) → weibliche Kadenz.'
      },
      {
        id: 't2-ex2',
        label: 'Beispiel 2 („Sehnsucht“ V. 2)',
        isOriginalSheet: false,
        prompt: 'Welche Kadenz liegt am Versende vor?',
        quote: '„Am Fenster ich einsam stand“',
        kind: 'choice',
        options: [
          { id: 'maennlich', label: 'Männliche (stumpfe) Kadenz – letzte Silbe betont' },
          { id: 'weiblich', label: 'Weibliche (klingende) Kadenz – letzte Silbe unbetont' }
        ],
        correctOptionId: 'maennlich',
        explanation: 'Das einsilbige Schlusswort „stand“ trägt die letzte Hebung (X) → männliche Kadenz.'
      },
      {
        id: 't2-ex3',
        label: 'Beispiel 3 („Sehnsucht“ V. 5)',
        isOriginalSheet: false,
        prompt: 'Welche Kadenz hat deine auf dem Blatt markierte Zeile?',
        quote: '„Das Herz mir im Leib entbrennte,“',
        kind: 'choice',
        options: [
          { id: 'maennlich', label: 'Männliche (stumpfe) Kadenz' },
          { id: 'weiblich', label: 'Weibliche (klingende) Kadenz' }
        ],
        correctOptionId: 'weiblich',
        explanation: 'In „ent-brenn-te“ folgt nach der betonten Silbe „-brenn-“ eine unbetonte Endsilbe „-te“ → weibliche Kadenz.'
      },
      {
        id: 't2-ex4',
        label: 'Beispiel 4 („Sehnsucht“ V. 8)',
        isOriginalSheet: false,
        prompt: 'Prüfe dieses dreisilbige Schlusswort:',
        quote: '„In der prächtigen Sommernacht!“',
        kind: 'choice',
        options: [
          { id: 'maennlich', label: 'Männliche (stumpfe) Kadenz' },
          { id: 'weiblich', label: 'Weibliche (klingende) Kadenz' }
        ],
        correctOptionId: 'maennlich',
        explanation: '„Som-mer-nacht“ endet auf der betonten Silbe „-nacht“ (X x X) → männliche Kadenz.'
      }
    ]
  },
  {
    number: 3,
    competencyId: 'metapher',
    title: 'Benenne das Stilmittel',
    examples: [
      {
        id: 't3-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Benenne das Stilmittel:',
        quote: '„Der Mond ist ein silberner Kahn.“',
        kind: 'choice',
        options: [
          { id: 'metapher', label: 'Metapher' },
          { id: 'vergleich', label: 'Vergleich' },
          { id: 'personifikation', label: 'Personifikation' },
          { id: 'synaesthesie', label: 'Synästhesie' }
        ],
        correctOptionId: 'metapher',
        explanation: 'Der Mond wird ohne Vergleichswort („wie“) direkt mit einem silbernen Kahn gleichgesetzt → Metapher.'
      },
      {
        id: 't3-ex2',
        label: 'Beispiel 2 (Abgrenzung)',
        isOriginalSheet: false,
        prompt: 'Und welches Stilmittel liegt in dieser abgewandelten Form vor?',
        quote: '„Der Mond gleitet wie ein silberner Kahn über den Himmel.“',
        kind: 'choice',
        options: [
          { id: 'metapher', label: 'Metapher' },
          { id: 'vergleich', label: 'Vergleich' },
          { id: 'chiffre', label: 'Chiffre' }
        ],
        correctOptionId: 'vergleich',
        explanation: 'Durch das Signalwort „wie“ werden Bildempfänger (Mond) und Bildspender (Kahn) explizit verknüpft → Vergleich.'
      },
      {
        id: 't3-ex3',
        label: 'Beispiel 3 („Sehnsucht“ V. 5)',
        isOriginalSheet: false,
        prompt: 'Bestimme das Stilmittel in V. 5:',
        quote: '„Das Herz mir im Leib entbrennte,“',
        kind: 'choice',
        options: [
          { id: 'metapher', label: 'Metapher (Feuermetaphorik für Sehnsucht)' },
          { id: 'vergleich', label: 'Vergleich' },
          { id: 'synaesthesie', label: 'Synästhesie' }
        ],
        correctOptionId: 'metapher',
        explanation: 'Das innere Gefühl wird direkt als Entflammen/Brennen dargestellt, ohne „wie“ → Metapher.'
      }
    ]
  },
  {
    number: 4,
    competencyId: 'synaesthesie',
    title: 'Benenne das Stilmittel',
    examples: [
      {
        id: 't4-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Benenne das Stilmittel:',
        quote: '„Das Licht der Glocken klingt so hell.“',
        kind: 'choice',
        options: [
          { id: 'synaesthesie', label: 'Synästhesie' },
          { id: 'personifikation', label: 'Personifikation' },
          { id: 'vergleich', label: 'Vergleich' },
          { id: 'anapher', label: 'Anapher' }
        ],
        correctOptionId: 'synaesthesie',
        explanation: 'Optische Wahrnehmung („Licht“, „hell“) und akustische Wahrnehmung („Glocken klingt“) verschmelzen in einem Bild → Synästhesie.'
      },
      {
        id: 't4-ex2',
        label: 'Beispiel 2',
        isOriginalSheet: false,
        prompt: 'Welches Stilmittel verbindet hier zwei verschiedene Sinne?',
        quote: '„Aus dem Wald wehte ein süßer, goldener Klang.“',
        kind: 'choice',
        options: [
          { id: 'synaesthesie', label: 'Synästhesie (Geschmack + Farbe + Gehör)' },
          { id: 'personifikation', label: 'Personifikation' },
          { id: 'enjambement', label: 'Enjambement' }
        ],
        correctOptionId: 'synaesthesie',
        explanation: '„süß“ (Schmecken), „golden“ (Sehen) und „Klang“ (Hören) werden zu einer typisch romantischen Synästhesie verschmolzen.'
      },
      {
        id: 't4-ex3',
        label: 'Beispiel 3 (Falle erkennen)',
        isOriginalSheet: false,
        prompt: 'Achtung, Prüfungsfalle: Ist das eine Synästhesie?',
        quote: '„Die Sterne schienen golden über dem stillen Land.“',
        kind: 'choice',
        options: [
          { id: 'nein', label: 'Nein – „golden“ und „Sterne“ gehören beide zum Sehsinn.' },
          { id: 'ja', label: 'Ja – jedes Farbadjektiv erzeugt automatisch eine Synästhesie.' }
        ],
        correctOptionId: 'nein',
        explanation: 'Eine Synästhesie entsteht erst, wenn mindestens ZWEI unterschiedliche Sinnesbereiche (z. B. Sehen + Hören) direkt kombiniert werden.'
      }
    ]
  },
  {
    number: 5,
    competencyId: 'personifikation',
    title: 'Benenne das Stilmittel',
    examples: [
      {
        id: 't5-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Benenne das Stilmittel:',
        quote: '„Der Wind erzählt den Bäumen Märchen.“',
        kind: 'choice',
        options: [
          { id: 'personifikation', label: 'Personifikation' },
          { id: 'synaesthesie', label: 'Synästhesie' },
          { id: 'vergleich', label: 'Vergleich' },
          { id: 'chiffre', label: 'Chiffre' }
        ],
        correctOptionId: 'personifikation',
        explanation: 'Dem Naturphänomen „Wind“ wird die menschliche Tätigkeit des Erzählens zugeschrieben (und die Bäume erscheinen als Zuhörer) → Personifikation.'
      },
      {
        id: 't5-ex2',
        label: 'Beispiel 2 („Sehnsucht“ V. 23)',
        isOriginalSheet: false,
        prompt: 'Welches Stilmittel nutzt Eichendorff in der letzten Strophe?',
        quote: '„Und die Brunnen verschlafen rauschen“',
        kind: 'choice',
        options: [
          { id: 'personifikation', label: 'Personifikation' },
          { id: 'vergleich', label: 'Vergleich' },
          { id: 'anapher', label: 'Anapher' }
        ],
        correctOptionId: 'personifikation',
        explanation: 'Brunnen können nicht menschlich „verschlafen“ sein – diese Vermenschlichung schafft eine verträumte Abendstimmung.'
      },
      {
        id: 't5-ex3',
        label: 'Beispiel 3 („Sehnsucht“ V. 22)',
        isOriginalSheet: false,
        prompt: 'Erkenne das Stilmittel in V. 22:',
        quote: '„Wann der Lauten Klang erwacht“',
        kind: 'choice',
        options: [
          { id: 'personifikation', label: 'Personifikation' },
          { id: 'synaesthesie', label: 'Synästhesie' },
          { id: 'reim', label: 'Unreiner Reim' }
        ],
        correctOptionId: 'personifikation',
        explanation: 'Ein Klang „erwacht“ wie ein lebendiges Wesen – damit wird die nächtliche Musik als lebendige Kraft inszeniert.'
      }
    ]
  },
  {
    number: 6,
    competencyId: 'enjambement',
    title: 'Was ist ein Enjambement? Gib ein eigenes Beispiel.',
    examples: [
      {
        id: 't6-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Erkläre den Begriff Enjambement und formuliere oder prüfe ein eigenes Beispiel:',
        kind: 'open-guided',
        openPlaceholder: 'Definition + dein eigenes Zweizeiler-Beispiel (z. B. Der Wind weht kalt durch / die stillen Gassen.)...',
        modelAnswer: 'Definition: Ein Zeilensprung, bei dem ein Satz oder eine enge Sinneinheit ohne Pause über das Versende hinweg in den nächsten Vers weiterläuft.\nEigenes Beispiel: „Ich blicke träumend durch das offne Fenster / hinaus in die verschneite Winternacht.“',
        options: [
          { id: 'opt-a', label: '„Die dunklen Wolken ziehen schnell / hinweg über das weite Tal.“' },
          { id: 'opt-b', label: '„Die dunklen Wolken ziehen schnell. / Im Tal wird es nun wieder hell.“' }
        ],
        correctOptionId: 'opt-a',
        explanation: 'Bei Option A läuft der Satz ohne Satzzeichen über den Zeilenumbruch weiter (zwischen Adverb „schnell“ und „hinweg über…“). Bei Option B endet der Satz genau am Versende (Zeilenstil).'
      },
      {
        id: 't6-ex2',
        label: 'Beispiel 2 („Sehnsucht“ V. 9–10)',
        isOriginalSheet: false,
        prompt: 'Warum liegt in V. 9–10 von „Sehnsucht“ ein Enjambement vor?',
        quote: '„Zwei junge Gesellen gingen / Vorüber am Bergeshang,“',
        kind: 'choice',
        options: [
          { id: 'verb-part', label: 'Das trennbare Verb „vorübergehen“ („gingen / Vorüber“) wird durch den Zeilenumbruch getrennt.' },
          { id: 'reim', label: 'Weil sich „gingen“ und „Bergeshang“ nicht reimen.' }
        ],
        correctOptionId: 'verb-part',
        explanation: 'Genau! Der Satz wird zwischen „gingen“ und „Vorüber“ in den nächsten Vers gezogen und ahmt so das Vorüberziehen der Wanderer nach.'
      },
      {
        id: 't6-ex3',
        label: 'Beispiel 3 („Sehnsucht“ V. 18–19)',
        isOriginalSheet: false,
        prompt: 'Enthält dieses Verspaar ein Enjambement oder Zeilenstil?',
        quote: '„Von Gärten, die über’m Gestein / In dämmernden Lauben verwildern,“',
        kind: 'choice',
        options: [
          { id: 'enj', label: 'Enjambement – der Relativsatz geht über das Versende weiter bis zum Verb „verwildern“.' },
          { id: 'zeile', label: 'Zeilenstil – jeder Vers ist ein abgeschlossener Satz.' }
        ],
        correctOptionId: 'enj',
        explanation: 'Ohne V. 19 bleibt der Nebensatz aus V. 18 unvollständig – erst in V. 19 folgt das Prädikat „verwildern“.'
      }
    ]
  },
  {
    number: 7,
    competencyId: 'reim',
    title: 'Reimschema bestimmen',
    examples: [
      {
        id: 't7-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Welches Reimschema hat diese Wortfolge?',
        quote: '„Herz – Nacht – Schmerz – Macht“',
        kind: 'choice',
        options: [
          { id: 'abab', label: 'Kreuzreim (a b a b)' },
          { id: 'aabb', label: 'Paarreim (a a b b)' },
          { id: 'abba', label: 'Umarmender Reim (a b b a)' },
          { id: 'abcb', label: 'Einfacher Reim (a b c b)' }
        ],
        correctOptionId: 'abab',
        explanation: 'Herz (a) – Nacht (b) – Schmerz (a) – Macht (b) reimen sich jeweils überkreuz → Kreuzreim (abab).'
      },
      {
        id: 't7-ex2',
        label: 'Beispiel 2',
        isOriginalSheet: false,
        prompt: 'Welches Reimschema hat folgende Reihe?',
        quote: '„Traum – See – Schnee – Baum“',
        kind: 'choice',
        options: [
          { id: 'abba', label: 'Umarmender Reim (a b b a)' },
          { id: 'abab', label: 'Kreuzreim (a b a b)' },
          { id: 'aabb', label: 'Paarreim (a a b b)' }
        ],
        correctOptionId: 'abba',
        explanation: 'Traum (a) und Baum (a) umarmen See (b) und Schnee (b) → umarmender Reim (typisch für Sonett-Quartette).'
      },
      {
        id: 't7-ex3',
        label: 'Beispiel 3',
        isOriginalSheet: false,
        prompt: 'Welches Reimschema liegt hier vor?',
        quote: '„Wald – kalt – Licht – spricht“',
        kind: 'choice',
        options: [
          { id: 'aabb', label: 'Paarreim (a a b b)' },
          { id: 'abab', label: 'Kreuzreim (a b a b)' },
          { id: 'abba', label: 'Umarmender Reim (a b b a)' }
        ],
        correctOptionId: 'aabb',
        explanation: 'Jeweils zwei aufeinanderfolgende Verse reimen sich (Wald/kalt = a, Licht/spricht = b) → Paarreim.'
      },
      {
        id: 't7-ex4',
        label: 'Beispiel 4',
        isOriginalSheet: false,
        prompt: 'Prüfe diese Folge genau:',
        quote: '„Sterne – Wind – Tal – Kind“',
        kind: 'choice',
        options: [
          { id: 'abcb', label: 'Einfacher / unterbrochener Reim (a b c b)' },
          { id: 'abab', label: 'Kreuzreim (a b a b)' },
          { id: 'aabb', label: 'Paarreim (a a b b)' }
        ],
        correctOptionId: 'abcb',
        explanation: 'Nur Wind (b) und Kind (b) reimen sich; „Sterne“ (a) und „Tal“ (c) bleiben ohne Reimpartner → abcb (häufig in Volksliedern!).'
      }
    ]
  },
  {
    number: 8,
    competencyId: 'volksliedstrophe',
    secondaryCompetencyId: 'sonett',
    title: 'Volksliedstrophe & Sonett erkennen',
    examples: [
      {
        id: 't8-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Woran erkennst du eine Volksliedstrophe? Nenne zwei Merkmale:',
        kind: 'open-guided',
        openPlaceholder: 'Notiere mindestens zwei Merkmale (z. B. Verszahl, Hebungen, Reimschema, Sprache)...',
        modelAnswer: '1. Meist 4 Verse pro Strophe (bei Eichendorff oft zwei gekoppelt zu 8 Versen).\n2. Schlichter Kreuzreim (abab) oder abcb, 3–4 Hebungen, freie Senkungsfüllung und einfache, sangbare Sprache.',
        options: [
          { id: 'vl', label: '4 Verse, 3–4 Hebungen, Kreuzreim (abab) oder abcb, schlichte/sangbare Sprache' },
          { id: 'son', label: '14 Verse (2 Quartette + 2 Terzette), 5-hebiger Jambus, strenger umarmender Reim' }
        ],
        correctOptionId: 'vl',
        explanation: 'Typisch für die Volksliedstrophe sind 4 Verse, 3–4 Hebungen, schlichte Reime (abab/abcb), freie Senkungsfüllung und Liedhaftigkeit.'
      },
      {
        id: 't8-ex2',
        label: 'Beispiel 2 (Transfer „Sehnsucht“)',
        isOriginalSheet: false,
        prompt: 'Warum gilt Eichendorffs „Sehnsucht“ als Weiterführung der Volksliedstrophe?',
        kind: 'choice',
        options: [
          { id: 'doppelt', label: 'Jede 8er-Strophe verbindet zwei 4-zeilige Volksliedstrophen (je 3 Hebungen, Kreuzreim, freie Senkungen).' },
          { id: 'alex', label: 'Weil sie im strengen 6-hebigen Alexandriner geschrieben ist.' }
        ],
        correctOptionId: 'doppelt',
        explanation: 'Die 8-zeilige Strophe zerfällt genau in abab + cdcd mit jeweils 3 Hebungen und volksliedhafter Musikalität.'
      },
      {
        id: 't8-ex3',
        label: 'Beispiel 3',
        isOriginalSheet: false,
        prompt: 'Welcher Bauplan gehört zu einem Sonett (nicht zur Volksliedstrophe)?',
        kind: 'choice',
        options: [
          { id: 'sonett', label: 'Genau 14 Verse: 2 Quartette (4+4) + 2 Terzette (3+3) mit gedanklichem Umschwung (Volta).' },
          { id: 'volk', label: 'Beliebig viele vierzeilige Strophen mit 3 Hebungen und einfachem Reim.' }
        ],
        correctOptionId: 'sonett',
        explanation: 'Das Sonett erkennst du sofort an seinen 14 Versen in der Gliederung 4 + 4 + 3 + 3 und meist umarmendem Reim in den Quartetten.'
      }
    ]
  },
  {
    number: 9,
    competencyId: 'lyrisches-ich',
    title: 'Lyrisches Ich vs. Autor & Sprechsituation',
    examples: [
      {
        id: 't9-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Was unterscheidet das lyrische Ich vom Autor?',
        kind: 'open-guided',
        openPlaceholder: 'Erkläre den Unterschied in 1–2 präzisen Sätzen...',
        modelAnswer: 'Der Autor (z. B. Joseph von Eichendorff) ist die reale, historische Person, die das Gedicht verfasst hat. Das lyrische Ich ist dagegen eine fiktive Sprechinstanz (Kunstfigur) innerhalb des Gedichts und darf niemals mit dem Autor gleichgesetzt werden.',
        options: [
          { id: 'fiktiv', label: 'Das lyrische Ich ist die fiktive Sprechinstanz im Text – der Autor ist die reale Person außerhalb des Texts.' },
          { id: 'gleich', label: 'Es gibt keinen Unterschied: Was im Gedicht steht, hat der Autor genau so selbst erlebt.' }
        ],
        correctOptionId: 'fiktiv',
        explanation: 'Grundregel jeder Gedichtanalyse: Autor ≠ lyrisches Ich! Im Aufsatz immer vom „lyrischen Ich“ (oder „Sprecher“) sprechen.'
      },
      {
        id: 't9-ex2',
        label: 'Beispiel 2 („Sehnsucht“)',
        isOriginalSheet: false,
        prompt: 'Wie lässt sich die Sprechsituation des lyrischen Ichs in Strophe 1 von „Sehnsucht“ beschreiben?',
        kind: 'choice',
        options: [
          { id: 'sit', label: 'Es steht nachts einsam im Innenraum am Fenster, hört das Posthorn und sehnt sich nach dem Mitreisen.' },
          { id: 'wander', label: 'Es wandert selbst fröhlich mit den zwei Gesellen über den Bergeshang.' }
        ],
        correctOptionId: 'sit',
        explanation: 'Das lyrische Ich verharrt allein am Fenster („Am Fenster ich einsam stand“) und träumt nur passiv vom Aufbruch.'
      },
      {
        id: 't9-ex3',
        label: 'Beispiel 3 (Rollengedicht)',
        isOriginalSheet: false,
        prompt: 'In einem Gedicht spricht eine verlassene Königin im Mittelalter, obwohl ein Dichter des 19. Jh. es schrieb. Warum beweist das die Trennung?',
        kind: 'choice',
        options: [
          { id: 'rolle', label: 'Weil der Autor bewusst eine literarische Rolle/Sprechinstanz erfindet, statt über sich selbst zu berichten.' },
          { id: 'zufall', label: 'Weil der Dichter seinen eigenen Namen vergessen hat.' }
        ],
        correctOptionId: 'rolle',
        explanation: 'Besonders beim Rollengedicht wird klar, dass der Dichter eine fiktive Perspektive konstruiert.'
      }
    ]
  },
  {
    number: 10,
    competencyId: 'funktion',
    secondaryCompetencyId: 'chiffre',
    title: 'Funktion eines Stilmittels deuten (statt nur benennen)',
    examples: [
      {
        id: 't10-ex1',
        label: 'Original-Aufgabe',
        isOriginalSheet: true,
        prompt: 'Ergänze den Satz sinnvoll nach dem B-B-W-Prinzip:',
        quote: '„Die Anapher in V. 1–3 … und bewirkt …“',
        kind: 'open-guided',
        openPlaceholder: 'Ergänze den Satz (z. B. wiederholt jeweils … und bewirkt eine …)...',
        modelAnswer: '„Die Anapher in V. 1–3 wiederholt dreimal dasselbe Anfangswort am Versbeginn und bewirkt dadurch eine eindringliche rhythmische Steigerung sowie eine besondere Betonung des zentralen Gefühls.“',
        options: [
          { id: 'gut', label: '„… wiederholt denselben Versanfang dreimal und bewirkt eine eindringliche Steigerung sowie emotionale Dringlichkeit.“' },
          { id: 'floskel', label: '„… ist ein schönes Stilmittel und bewirkt, dass der Leser weiterlesen möchte.“' }
        ],
        correctOptionId: 'gut',
        explanation: 'Vermeide leere Floskeln („macht es anschaulich / fesselt den Leser“)! Beschreibe konkret, was wiederholt wird, und deute die erzeugte Dringlichkeit/Steigerung.'
      },
      {
        id: 't10-ex2',
        label: 'Beispiel 2',
        isOriginalSheet: false,
        prompt: 'Welche Deutung erklärt die Funktion der Chiffre „Posthorn“ (V. 4) am besten?',
        kind: 'choice',
        options: [
          { id: 'deut', label: 'Das Posthorn durchbricht die nächtliche Stille als romantische Aufbruchschiffre und weckt das plötzliche Fernweh des einsamen Ichs.' },
          { id: 'name', label: 'In Vers 4 kommt ein Posthorn vor, das im stillen Land zu hören ist.' }
        ],
        correctOptionId: 'deut',
        explanation: 'Hier werden Motiv, Kontrast („stilles Land“) und Auslösefunktion für die innere Sehnsucht präzise verknüpft.'
      },
      {
        id: 't10-ex3',
        label: 'Beispiel 3',
        isOriginalSheet: false,
        prompt: 'Vervollständige sinnvoll: „Die Feuermetapher ‚Das Herz mir im Leib entbrennte‘ (V. 5) …“',
        kind: 'choice',
        options: [
          { id: 'gut', label: '„… setzt die erwachende Sehnsucht mit einem plötzlichen Feuer gleich und verdeutlicht die körperlich spürbare Leidenschaft des Aufbruchwunschs.“' },
          { id: 'schwach', label: '„… ist eine Metapher ohne ‚wie‘, weil ein Herz nicht wirklich brennen kann.“' }
        ],
        correctOptionId: 'gut',
        explanation: 'Die zweite Antwort erklärt nur wörtlich, warum es eine Metapher ist – erst die erste deutet ihre inhaltliche Funktion für die Gefühlsintensität.'
      }
    ]
  }
];

