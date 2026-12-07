import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Volume2
} from 'lucide-react';
import {
  COMPETENCIES,
  ConfidenceLevel,
  METER_BLUEPRINTS,
  SCANSION_EXERCISES
} from '../data/lyrikData';

interface BegriffsLaborViewProps {
  activeConceptId: string;
  onSelectConcept: (id: string) => void;
  ratings: Record<string, ConfidenceLevel>;
  onUpdateRating: (id: string, level: ConfidenceLevel) => void;
}

const KADENZ_EXAMPLES = [
  { word: 'Wald', verse: 'Am Abend schweigt der kühle Wald', syllables: [{ t: 'Wald', s: true }], cadence: 'männlich' as const, note: 'Einsilbig, betont → stumpf/männlich.' },
  { word: 'lei-se', verse: 'Die Nacht ist still und leise', syllables: [{ t: 'lei-', s: true }, { t: 'se', s: false }], cadence: 'weiblich' as const, note: 'Endet auf unbetontem „-se“ → klingend/weiblich.' },
  { word: 'Ster-ne', verse: 'Es schienen so golden die Sterne,', syllables: [{ t: 'Ster-', s: true }, { t: 'ne', s: false }], cadence: 'weiblich' as const, note: 'Zweisilbig, Endung „-ne“ unbetont → weiblich.' },
  { word: 'stand', verse: 'Am Fenster ich einsam stand', syllables: [{ t: 'stand', s: true }], cadence: 'männlich' as const, note: 'Letzte Silbe betont → männlich.' },
  { word: 'ent-brenn-te', verse: 'Das Herz mir im Leib entbrennte,', syllables: [{ t: 'ent-', s: false }, { t: 'brenn-', s: true }, { t: 'te', s: false }], cadence: 'weiblich' as const, note: 'Nach der Hebung „-brenn-“ folgt unbetontes „-te“ → weiblich.' },
  { word: 'Som-mer-nacht', verse: 'In der prächtigen Sommernacht!', syllables: [{ t: 'Som-', s: true }, { t: 'mer-', s: false }, { t: 'nacht', s: true }], cadence: 'männlich' as const, note: '„-nacht“ trägt hier die letzte Hebung → männlich.' }
];

const CHIFFREN_LIST = [
  {
    word: 'Posthorn',
    stelle: 'V. 4',
    meaning: 'Aufbruch, Ferne, Reiselust, Ruf aus der weiten Welt',
    contrast: 'Durchbricht die Stille und weckt im lyrischen Ich das akute Fernweh.'
  },
  {
    word: 'Fenster',
    stelle: 'V. 2 & V. 21',
    meaning: 'Schwellenmotiv zwischen engem Innenraum (Alltag/Einsamkeit) und offener Welt',
    contrast: 'Das Ich steht drinnen passiv – die Sehnsucht richtet sich nach draußen.'
  },
  {
    word: 'Nacht / Mondschein / Sterne',
    stelle: 'V. 1, 8, 20, 24',
    meaning: 'Raum des Traums, der Poesie, der Unendlichkeit und Entgrenzung',
    contrast: 'Anders als der nüchterne Tag hebt die Nacht die Grenzen der Vernunft auf.'
  },
  {
    word: 'Wald / Quellen / Schluchten',
    stelle: 'V. 13–16',
    meaning: 'Lebendige, geheimnisvolle, ursprüngliche Natur',
    contrast: 'Symbolisiert ungezähmte Lebenskraft und göttliche Schöpfung.'
  },
  {
    word: 'Marmorbilder / verwilderte Gärten',
    stelle: 'V. 17–20',
    meaning: 'Südliche/italienische Sehnsuchtslandschaft, Antike, geheimnisvolle Verlockung',
    contrast: 'Steigert die Reise der Fantasie in eine märchenhafte Ferne.'
  }
];

export const BegriffsLaborView: React.FC<BegriffsLaborViewProps> = ({
  activeConceptId,
  onSelectConcept,
  ratings,
  onUpdateRating
}) => {
  const activeCompetency =
    COMPETENCIES.find((c) => c.id === activeConceptId) ?? COMPETENCIES[0];
  const currentRating = ratings[activeCompetency.id];

  // Versmaß sandbox state
  const [selectedBlueprintIdx, setSelectedBlueprintIdx] = useState(0);
  const [isPlayingBeat, setIsPlayingBeat] = useState(false);
  const [beatStep, setBeatStep] = useState<number>(-1);
  const [tempoMs, setTempoMs] = useState(480);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [scansionIdx, setScansionIdx] = useState(0);
  const [userStresses, setUserStresses] = useState<boolean[]>(
    new Array(SCANSION_EXERCISES[0].syllables.length).fill(false)
  );
  const [scansionChecked, setScansionChecked] = useState(false);

  // Kadenz state
  const [kadenzIdx, setKadenzIdx] = useState(0);

  // Enjambement state
  const [showSentenceBridge, setShowSentenceBridge] = useState(true);

  // Reim state
  const [reimPattern, setReimPattern] = useState<'abab' | 'aabb' | 'abba' | 'abcb'>('abab');

  // Strophenform state
  const [formTab, setFormTab] = useState<'volkslied' | 'sonett'>('volkslied');
  const [highlightVolta, setHighlightVolta] = useState(true);

  // Bildsprache state
  const [bildTab, setBildTab] = useState<
    'vergleich' | 'metapher' | 'personifikation' | 'synaesthesie' | 'chiffre'
  >(
    activeConceptId === 'synaesthesie'
      ? 'synaesthesie'
      : activeConceptId === 'chiffre'
      ? 'chiffre'
      : activeConceptId === 'personifikation'
      ? 'personifikation'
      : 'metapher'
  );

  // B-B-W Trainer state
  const [bbwChoice, setBbwChoice] = useState<'weak' | 'medium' | 'strong' | null>(null);

  useEffect(() => {
    if (activeConceptId === 'synaesthesie') setBildTab('synaesthesie');
    if (activeConceptId === 'chiffre') setBildTab('chiffre');
    if (activeConceptId === 'personifikation') setBildTab('personifikation');
    if (activeConceptId === 'metapher') setBildTab('metapher');
    if (activeConceptId === 'volksliedstrophe') setFormTab('volkslied');
    if (activeConceptId === 'sonett') setFormTab('sonett');
  }, [activeConceptId]);

  // Stop beat timer when leaving versmass or changing blueprint
  useEffect(() => {
    setIsPlayingBeat(false);
    setBeatStep(-1);
  }, [activeConceptId, selectedBlueprintIdx]);

  useEffect(() => {
    if (!isPlayingBeat) return;
    const bp = METER_BLUEPRINTS[selectedBlueprintIdx];
    const playTone = (stressed: boolean) => {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = stressed ? 520 : 320;
        gain.gain.setValueAtTime(stressed ? 0.14 : 0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.13);
      } catch {
        // Ignore audio errors when autoplay/audio blocked
      }
    };

    let step = 0;
    setBeatStep(0);
    playTone(bp.exampleMarked[0].stressed);

    const timer = window.setInterval(() => {
      step = (step + 1) % bp.exampleMarked.length;
      setBeatStep(step);
      playTone(bp.exampleMarked[step].stressed);
    }, tempoMs);

    return () => window.clearInterval(timer);
  }, [isPlayingBeat, selectedBlueprintIdx, tempoMs]);

  const selectScansionExercise = (idx: number) => {
    setScansionIdx(idx);
    setUserStresses(new Array(SCANSION_EXERCISES[idx].syllables.length).fill(false));
    setScansionChecked(false);
  };

  const renderStatusLabel = (lvl: ConfidenceLevel) => {
    if (lvl === 'sure') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>sicher</span>
        </span>
      );
    }
    if (lvl === 'unsure') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>unsicher</span>
        </span>
      );
    }
    if (lvl === 'unknown') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-700">
          <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Lücke</span>
        </span>
      );
    }
    return <span className="text-xs font-medium text-slate-400">offen</span>;
  };

  const currentEx = SCANSION_EXERCISES[scansionIdx];
  const scansionAllRight = userStresses.every((v, i) => v === currentEx.stresses[i]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Sidebar: All 12 Competencies */}
      <aside className="lg:col-span-4 xl:col-span-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="px-2 pb-2 pt-1">
            <h2 className="text-base font-semibold text-slate-900">12 Fachbegriffe</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Wähle ein Thema – deine Lücken stehen im Fokus.
            </p>
          </div>
          <nav aria-label="Fachbegriffe" className="mt-2 space-y-1">
            {COMPETENCIES.map((item) => {
              const active = item.id === activeCompetency.id;
              const status = ratings[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectConcept(item.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    active
                      ? 'bg-blue-900 text-white'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="truncate text-sm font-medium">{item.shortTitle}</span>
                  <span className={active ? 'text-blue-100 shrink-0' : 'shrink-0'}>
                    {active ? (
                      <span className="text-xs font-medium">Aktiv</span>
                    ) : (
                      renderStatusLabel(status)
                    )}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Right Interactive Stage */}
      <div className="space-y-6 lg:col-span-8 xl:col-span-9">
        {/* Concept Header + Self-Update Toggle */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>Begriffs-Labor</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{activeCompetency.category}</span>
              </div>
              <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
                {activeCompetency.shortTitle}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                {activeCompetency.summary}
              </p>
            </div>

            {/* Quick self-rating update */}
            <div className="shrink-0 space-y-1.5">
              <p className="text-xs font-medium text-slate-500">Dein aktueller Stand:</p>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                {(
                  [
                    { k: 'unknown', label: 'weiß ich nicht' },
                    { k: 'unsure', label: 'unsicher' },
                    { k: 'sure', label: 'sicher' }
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.k}
                    type="button"
                    onClick={() => onUpdateRating(activeCompetency.id, opt.k)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      currentRating === opt.k
                        ? opt.k === 'sure'
                          ? 'bg-emerald-700 text-white'
                          : opt.k === 'unsure'
                          ? 'bg-amber-600 text-white'
                          : 'bg-rose-700 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-800">
            <span className="font-semibold text-blue-900">Merkregel: </span>
            {activeCompetency.keyRule}
          </div>
        </div>

        {/* === MODULE 1: VERSMASS === */}
        {activeCompetency.id === 'versmass' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Die 4 Grundversmaße im Takt-Vergleich
                  </h2>
                  <p className="text-sm text-slate-500">
                    Klicke auf einen Versfuß und starte den Rhythmus-Takt, um das Betonungsmuster zu hören und zu sehen.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPlayingBeat((p) => !p)}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                  >
                    {isPlayingBeat ? (
                      <>
                        <Pause className="h-4 w-4" aria-hidden="true" />
                        <span>Takt stoppen</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>Takt abspielen</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 4 Meter Selector Tabs */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {METER_BLUEPRINTS.map((bp, idx) => (
                  <button
                    key={bp.name}
                    type="button"
                    onClick={() => setSelectedBlueprintIdx(idx)}
                    className={`rounded-lg border p-3 text-left transition-colors ${
                      selectedBlueprintIdx === idx
                        ? 'border-blue-900 bg-blue-50/70 text-blue-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-sm font-semibold">{bp.name}</div>
                    <div className="mt-1 font-mono text-xs text-slate-500">
                      {bp.pattern.join(' ')} · {bp.direction}
                    </div>
                  </button>
                ))}
              </div>

              {/* Active Blueprint Stage */}
              {(() => {
                const bp = METER_BLUEPRINTS[selectedBlueprintIdx];
                return (
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <span className="font-mono text-xs font-semibold text-blue-900">
                          {bp.patternLabel}
                        </span>
                        <p className="mt-1 text-sm text-slate-700">{bp.feel}</p>
                      </div>
                      <label className="flex items-center gap-2 text-xs font-medium text-slate-600 shrink-0">
                        <Volume2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        <span>Tempo: {Math.round(60000 / tempoMs)} BPM</span>
                        <input
                          type="range"
                          min={300}
                          max={800}
                          step={40}
                          value={tempoMs}
                          onChange={(e) => setTempoMs(Number(e.target.value))}
                          className="w-24 accent-blue-900"
                        />
                      </label>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {bp.exampleMarked.map((item, idx) => {
                        const isBeat = beatStep === idx;
                        return (
                          <div
                            key={idx}
                            className={`flex min-w-[3.4rem] flex-col items-center rounded-lg border px-3 py-2.5 transition-transform ${
                              isBeat
                                ? 'scale-105 border-blue-700 bg-blue-900 text-white shadow-sm'
                                : item.stressed
                                ? 'border-slate-300 bg-white text-slate-900'
                                : 'border-slate-200 bg-slate-100/70 text-slate-500'
                            }`}
                          >
                            <span className="font-mono text-xs font-bold">
                              {item.stressed ? 'X (betont)' : 'x'}
                            </span>
                            <span
                              className={`mt-1 text-base ${
                                item.stressed ? 'font-semibold' : 'font-normal'
                              }`}
                            >
                              {item.syl}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Interactive Scansion Trainer */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Selbst scannieren: Versmaß-Trainer
                  </h2>
                  <p className="text-sm text-slate-500">
                    Klicke auf alle betonten Silben und prüfe dein Ergebnis.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SCANSION_EXERCISES.map((ex, idx) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => selectScansionExercise(idx)}
                      className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        scansionIdx === idx
                          ? 'border-blue-900 bg-blue-900 text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Vers {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-500">{currentEx.sourceLabel}</p>
                <div className="flex flex-wrap gap-2">
                  {currentEx.syllables.map((syl, idx) => {
                    const marked = userStresses[idx];
                    const right = scansionChecked && marked === currentEx.stresses[idx];
                    const wrong = scansionChecked && marked !== currentEx.stresses[idx];
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setScansionChecked(false);
                          setUserStresses((prev) => prev.map((v, i) => (i === idx ? !v : v)));
                        }}
                        className={`flex min-w-[3.4rem] flex-col items-center rounded-lg border px-3 py-2 transition-colors ${
                          wrong
                            ? 'border-rose-500 bg-rose-50 text-rose-900'
                            : right && marked
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                            : marked
                            ? 'border-blue-900 bg-blue-900 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <span className="font-mono text-xs">{marked ? 'X' : 'x'}</span>
                        <span className="mt-0.5 text-sm font-medium">{syl}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setScansionChecked(true)}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  Betonung prüfen
                </button>
                <button
                  type="button"
                  onClick={() => selectScansionExercise(scansionIdx)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zurücksetzen</span>
                </button>
              </div>

              {scansionChecked && (
                <div
                  className={`rounded-lg border p-4 text-sm ${
                    scansionAllRight
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-amber-200 bg-amber-50 text-amber-950'
                  }`}
                >
                  <div className="font-semibold">
                    {scansionAllRight
                      ? `Perfekt! ${currentEx.hebungen}-hebiger ${currentEx.meterType} (${currentEx.cadence}e Kadenz)`
                      : `Lösung: ${currentEx.hebungen}-hebiger ${currentEx.meterType} (${currentEx.cadence}e Kadenz)`}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed">{currentEx.explanation}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* === MODULE 2: KADENZ === */}
        {activeCompetency.id === 'kadenz' && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Kadenz-Inspektor: Das letzte Wort entscheidet
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Wähle ein Versende aus dem Diagnosebogen oder aus „Sehnsucht“ und sieh sofort, ob nach der letzten Hebung noch eine unbetonte Silbe nachklingt.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {KADENZ_EXAMPLES.map((ex, idx) => (
                <button
                  key={ex.word}
                  type="button"
                  onClick={() => setKadenzIdx(idx)}
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    kadenzIdx === idx
                      ? 'border-blue-900 bg-blue-50 text-blue-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-editorial text-base font-medium">„{ex.word}“</div>
                  <div className="mt-0.5 text-xs text-slate-500">{ex.cadence}</div>
                </button>
              ))}
            </div>

            {(() => {
              const ex = KADENZ_EXAMPLES[kadenzIdx];
              return (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 space-y-5">
                  <p className="font-editorial text-xl italic text-slate-900">„{ex.verse}“</p>
                  <div className="flex flex-wrap items-center gap-3">
                    {ex.syllables.map((item, i) => (
                      <div
                        key={i}
                        className={`flex flex-col items-center rounded-lg border px-4 py-3 ${
                          item.s
                            ? 'border-blue-900 bg-blue-900 text-white'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <span className="font-mono text-xs font-semibold">
                          {item.s ? 'X (betont)' : 'x (unbetont)'}
                        </span>
                        <span className="mt-1 text-lg font-semibold">{item.t}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-4">
                    <div className="text-sm font-semibold text-slate-900">
                      Ergebnis:{' '}
                      {ex.cadence === 'männlich'
                        ? 'Männliche (stumpfe) Kadenz'
                        : 'Weibliche (klingende) Kadenz'}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{ex.note}</p>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* === MODULE 3: ENJAMBEMENT === */}
        {activeCompetency.id === 'enjambement' && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Zeilensprung (Enjambement) vs. Zeilenstil
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Schalte die Satzbrücken ein, um zu sehen, wo der Satz in „Sehnsucht“ über das Versende hinwegfließt.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSentenceBridge((v) => !v)}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showSentenceBridge
                    ? 'border-blue-900 bg-blue-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {showSentenceBridge ? 'Satzbrücken ausblenden' : 'Satzbrücken einblenden'}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-4">
                <div className="text-xs font-semibold text-blue-900">
                  Enjambement · Satz läuft weiter (V. 15–16)
                </div>
                <div className="space-y-1 font-editorial text-lg text-slate-900">
                  <p>
                    15 Von Quellen, die von den Klüften{' '}
                    {showSentenceBridge && (
                      <span className="ml-1 inline-block rounded bg-blue-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-900">
                        ↘ Satz geht weiter!
                      </span>
                    )}
                  </p>
                  <p>16 Sich stürzen in die Waldesnacht.</p>
                </div>
                {showSentenceBridge && (
                  <p className="text-xs leading-relaxed text-slate-600">
                    Subjekt („Quellen, die…“) steht in V. 15, das Verb („Sich stürzen“) erst in V. 16.
                    Die Form ahmt das Hinabstürzen des Wassers rhythmisch nach!
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-4">
                <div className="text-xs font-semibold text-slate-600">
                  Zeilenstil · Versende = Sinneinschnitt (V. 1–2)
                </div>
                <div className="space-y-1 font-editorial text-lg text-slate-900">
                  <p>
                    1 Es schienen so golden die Sterne,{' '}
                    {showSentenceBridge && (
                      <span className="ml-1 inline-block rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-700">
                        | Komma / Pause
                      </span>
                    )}
                  </p>
                  <p>2 Am Fenster ich einsam stand</p>
                </div>
                {showSentenceBridge && (
                  <p className="text-xs leading-relaxed text-slate-600">
                    Jeder Vers bildet hier einen eigenen ruhigen Bild- und Satzbaustein – passend zum stillen Stehen am Fenster.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* === MODULE 4: REIMSCHEMA & REIMARTEN === */}
        {activeCompetency.id === 'reim' && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Reimschema-Baukasten</h2>
              <p className="mt-1 text-sm text-slate-500">
                Vergleiche die vier wichtigsten Reimschemata – und erkenne, welches Eichendorff verwendet.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'abab', label: 'Kreuzreim (abab)' },
                  { id: 'aabb', label: 'Paarreim (aabb)' },
                  { id: 'abba', label: 'Umarmender Reim (abba)' },
                  { id: 'abcb', label: 'Einfacher Reim (abcb)' }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReimPattern(tab.id)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    reimPattern === tab.id
                      ? 'border-blue-900 bg-blue-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {reimPattern === 'abab' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
                <div className="text-sm font-semibold text-slate-900">
                  Kreuzreim (abab) – Standard in Eichendorffs „Sehnsucht“
                </div>
                <div className="space-y-1.5 font-editorial text-base text-slate-800">
                  <div className="flex justify-between border-b border-slate-200/70 pb-1">
                    <span>Es schienen so golden die <strong className="text-blue-900">Sterne</strong>,</span>
                    <span className="font-mono font-semibold text-blue-900">a</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-1">
                    <span>Am Fenster ich einsam <strong className="text-emerald-800">stand</strong></span>
                    <span className="font-mono font-semibold text-emerald-800">b</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-1">
                    <span>Und hörte aus weiter <strong className="text-blue-900">Ferne</strong></span>
                    <span className="font-mono font-semibold text-blue-900">a</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ein Posthorn im stillen <strong className="text-emerald-800">Land</strong>.</span>
                    <span className="font-mono font-semibold text-emerald-800">b</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600">
                  Wirkung: Schwingend, harmonisch, vorwärtsweisend – typisch für sangbare Volkslieder.
                </p>
              </div>
            )}

            {reimPattern === 'aabb' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
                <div className="text-sm font-semibold text-slate-900">Paarreim (aabb)</div>
                <p className="font-mono text-sm text-slate-700">Vers 1 (a) + Vers 2 (a) / Vers 3 (b) + Vers 4 (b)</p>
                <p className="text-xs text-slate-600">
                  Wirkung: Einprägsam, rhythmisch geschlossen, häufig in Epigrammen, Knittelversen oder Kinderreimen.
                </p>
              </div>
            )}

            {reimPattern === 'abba' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
                <div className="text-sm font-semibold text-slate-900">Umarmender / umschließender Reim (abba)</div>
                <p className="font-mono text-sm text-slate-700">Vers 1 (a) umschließt Vers 2 (b) &amp; Vers 3 (b) bis Vers 4 (a)</p>
                <p className="text-xs text-slate-600">
                  Wirkung: Konzentriert, in sich ruhend, kunstvoll – das Standardschema der Quartette im Sonett!
                </p>
              </div>
            )}

            {reimPattern === 'abcb' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
                <div className="text-sm font-semibold text-slate-900">Einfacher / unterbrochener Reim (abcb)</div>
                <p className="font-mono text-sm text-slate-700">Nur Vers 2 und Vers 4 reimen sich (b–b); a und c bleiben Waise.</p>
                <p className="text-xs text-slate-600">
                  Wirkung: Sehr schlicht, volksliedhaft, offen und ungekünstelt.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 p-4">
                <div className="text-sm font-semibold text-slate-900">Reiner Reim</div>
                <p className="mt-1 text-xs text-slate-600">
                  Gleichklang ab dem letzten betonten Vokal: <em>Gestein / Mondenschein</em>, <em>Klüften / Felsenschlüften</em>.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-4">
                <div className="text-sm font-semibold text-slate-900">Unreiner Reim</div>
                <p className="mt-1 text-xs text-slate-600">
                  Leichte Abweichung bei Vokal oder Konsonant: z. B. <em>denken / tränken</em> oder <em>entbrennte / könnte</em> (Rundung e/ö!).
                </p>
              </div>
            </div>
          </div>
        )}

        {/* === MODULE 5: VOLKSLIEDSTROPHE & SONETT === */}
        {(activeCompetency.id === 'volksliedstrophe' || activeCompetency.id === 'sonett') && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Strophen- &amp; Gedichtformen im direkten Strukturvergleich
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Beide Formen musst du sicher erkennen können – schalte zwischen beiden Bauplänen um.
                </p>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setFormTab('volkslied')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    formTab === 'volkslied' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Volksliedstrophe
                </button>
                <button
                  type="button"
                  onClick={() => setFormTab('sonett')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    formTab === 'sonett' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Sonett (14 Verse)
                </button>
              </div>
            </div>

            {formTab === 'volkslied' ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                  <div className="text-sm font-semibold text-slate-900">
                    Bauplan der Volksliedstrophe
                  </div>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li>• <strong>4 Verse</strong> pro Grundstrophe (bei Eichendorff oft zu 8er-Strophen verdoppelt: 4 + 4)</li>
                    <li>• <strong>3 bis 4 Hebungen</strong> je Vers (kurz, einprägsam)</li>
                    <li>• <strong>Freie Senkungsfüllung</strong> (Wechsel von 1 oder 2 unbetonten Silben für natürlichen Liedklang)</li>
                    <li>• <strong>Kreuzreim (abab)</strong> oder einfacher Reim (abcb)</li>
                    <li>• <strong>Schlichte Sprache</strong>, Naturbilder, Parallelismen, Refrains</li>
                  </ul>
                </div>

                <div className="space-y-3 rounded-xl border border-slate-200 p-5">
                  <div className="text-xs font-semibold text-blue-900">
                    Transfer auf „Sehnsucht“ (Strophe 1)
                  </div>
                  <div className="space-y-2 text-sm text-slate-700">
                    <div className="rounded-lg bg-slate-50 p-3">
                      <span className="font-mono text-xs font-semibold text-slate-500">V. 1–4 (abab) · </span>
                      Erste 4-zeilige Volksliedstrophe: Kulisse + Posthorn
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3">
                      <span className="font-mono text-xs font-semibold text-slate-500">V. 5–8 (cdcd) · </span>
                      Zweite 4-zeilige Volksliedstrophe: innere Reaktion + Wunsch
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">
                    Klicke auf „Volta markieren“, um den gedanklichen Wendepunkt nach Vers 8 hervorzuheben.
                  </p>
                  <button
                    type="button"
                    onClick={() => setHighlightVolta((v) => !v)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    {highlightVolta ? 'Volta ausblenden' : 'Volta markieren'}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900">1. Quartett (V. 1–4)</span>
                        <span className="font-mono text-xs text-blue-900">a b b a</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">These / Ausgangsproblem oder Situationsbild (meist 5-hebiger Jambus).</p>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900">2. Quartett (V. 5–8)</span>
                        <span className="font-mono text-xs text-blue-900">a b b a</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">Vertiefung, Steigerung oder erstes Gegenbild.</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {highlightVolta && (
                      <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
                        Volta (gedanklicher Umschwung zwischen V. 8 und V. 9)
                      </div>
                    )}
                    <div className="rounded-lg border border-slate-200 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900">1. Terzett (V. 9–11)</span>
                        <span className="font-mono text-xs text-emerald-800">c d c</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">Antithese, neue Perspektive oder Umkehrung.</p>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900">2. Terzett (V. 12–14)</span>
                        <span className="font-mono text-xs text-emerald-800">d c d</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">Synthese, Lösung oder Zuspitzung als Schlusspointe.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* === MODULE 6: BILDSPRACHE, SYNÄSTHESIE & CHIFFRE === */}
        {(activeCompetency.id === 'metapher' ||
          activeCompetency.id === 'personifikation' ||
          activeCompetency.id === 'synaesthesie' ||
          activeCompetency.id === 'chiffre') && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Bildsprache sauber abgrenzen
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Im Test werden Metapher, Vergleich, Personifikation, Synästhesie und Chiffre gern gezielt gegeneinander abgefragt.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'vergleich', label: 'Vergleich' },
                  { id: 'metapher', label: 'Metapher' },
                  { id: 'personifikation', label: 'Personifikation' },
                  { id: 'synaesthesie', label: 'Synästhesie' },
                  { id: 'chiffre', label: 'Chiffre (Romantik)' }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBildTab(tab.id)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    bildTab === tab.id
                      ? 'border-blue-900 bg-blue-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {bildTab === 'vergleich' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
                <div className="text-base font-semibold text-slate-900">Vergleich (mit Signalwort „wie“ / „als“)</div>
                <p className="font-editorial text-lg italic text-slate-800">
                  „Mein Herz glühte <strong>wie</strong> ein Feuer in der Nacht.“
                </p>
                <p className="text-sm text-slate-600">
                  <strong>Erkennungsmerkmal:</strong> Bildempfänger (<em>Herz</em>) und Bildspender (<em>Feuer</em>) bleiben getrennt und werden durch <strong>„wie“</strong> oder <strong>„als“</strong> verbunden.
                </p>
              </div>
            )}

            {bildTab === 'metapher' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
                <div className="text-base font-semibold text-slate-900">Metapher (unmittelbare Übertragung ohne „wie“)</div>
                <p className="font-editorial text-lg italic text-slate-800">
                  „Das Herz mir im Leib entbrennte“ <span className="not-italic text-xs text-slate-500">(Eichendorff, V. 5)</span>
                </p>
                <p className="text-sm text-slate-600">
                  <strong>Erkennungsmerkmal:</strong> Kein „wie“. Die Leidenschaft/Sehnsucht wird direkt als Feuer bezeichnet – beide Ebenen verschmelzen.
                </p>
              </div>
            )}

            {bildTab === 'personifikation' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
                <div className="text-base font-semibold text-slate-900">Personifikation (Vermenschlichung)</div>
                <p className="font-editorial text-lg italic text-slate-800">
                  „Und die Brunnen verschlafen rauschen“ / „Wann der Lauten Klang erwacht“ <span className="not-italic text-xs text-slate-500">(V. 22 f.)</span>
                </p>
                <p className="text-sm text-slate-600">
                  <strong>Erkennungsmerkmal:</strong> Unbelebte Natur oder Gegenstände erhalten menschliche Handlungen oder Zustände (<em>verschlafen sein, erwachen</em>).
                </p>
              </div>
            )}

            {bildTab === 'synaesthesie' && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-4">
                <div className="text-base font-semibold text-slate-900">
                  Synästhesie (Verschmelzung von mindestens zwei Sinnesbereichen)
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-white p-4">
                    <div className="text-xs font-semibold text-blue-900">Sehen + Hören</div>
                    <p className="mt-1 font-editorial text-base italic text-slate-900">„goldene Töne“ / „silberner Klang“</p>
                    <p className="mt-1 text-xs text-slate-600">Ein Klang (Ohr) wird mit einer Farbe (Auge) beschrieben.</p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-4">
                    <div className="text-xs font-semibold text-blue-900">Schmecken + Hören / Sehen</div>
                    <p className="mt-1 font-editorial text-base italic text-slate-900">„süße Melodie“ / „kühles Blau“</p>
                    <p className="mt-1 text-xs text-slate-600">Zwei Sinneskanäle verschmelzen zu einer ganzheitlichen Wahrnehmung.</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600">
                  <strong>Wichtig für die Romantik:</strong> Romantiker lieben Synästhesien, weil sie zeigen sollen, dass alle Sinne und Künste (Musik, Farbe, Natur) im Innersten verbunden sind.
                </p>
              </div>
            )}

            {bildTab === 'chiffre' && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  Eine <strong>Chiffre</strong> ist kein bloßes Einzelbild, sondern ein <strong>festes Schlüsselwort der Epoche</strong> mit tieferer Bedeutung. In „Sehnsucht“ begegnen dir gleich fünf zentrale Chiffren der Romantik:
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {CHIFFREN_LIST.map((ch) => (
                    <div key={ch.word} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-editorial text-base font-semibold text-slate-900">
                          {ch.word}
                        </span>
                        <span className="font-mono text-xs text-slate-500">{ch.stelle}</span>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-blue-900">{ch.meaning}</p>
                      <p className="mt-1 text-xs text-slate-600">{ch.contrast}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* === MODULE 7: LYRISCHES ICH & FUNKTION DEUTEN (B-B-W) === */}
        {(activeCompetency.id === 'lyrisches-ich' || activeCompetency.id === 'funktion') && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
              <h2 className="text-xl font-semibold text-slate-900">
                Sprechsituation &amp; 3-Schritt-Deutung (B-B-W)
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <div className="font-mono text-xs font-semibold text-blue-900">Schritt 1 · Benennen</div>
                  <p className="mt-1 text-sm text-slate-700">
                    Fachbegriff + präziser Textbeleg (Zitat und Verszahl).
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <div className="font-mono text-xs font-semibold text-blue-900">Schritt 2 · Beschreiben</div>
                  <p className="mt-1 text-sm text-slate-700">
                    Wie wird das sprachliche Bild gebaut? Welche Begriffe prallen aufeinander?
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <div className="font-mono text-xs font-semibold text-blue-900">Schritt 3 · Wirkung deuten</div>
                  <p className="mt-1 text-sm text-slate-700">
                    Was sagt das über Gefühl, Sehnsucht oder Situation des lyrischen Ichs aus?
                  </p>
                </div>
              </div>

              {/* Interactive Evaluation of Klausur Sentences */}
              <div className="space-y-3 border-t border-slate-100 pt-5">
                <div className="text-sm font-semibold text-slate-900">
                  Übung an der auf deinem Blatt markierten Stelle (V. 5): „Das Herz mir im Leib entbrennte,“
                </div>
                <p className="text-xs text-slate-500">
                  Welcher Formulierungsvorschlag bekommt im LK Deutsch die volle Punktzahl? Klicke alle drei zum Vergleichen an:
                </p>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setBbwChoice('weak')}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm transition-colors ${
                      bbwChoice === 'weak'
                        ? 'border-rose-300 bg-rose-50 text-rose-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <strong>Satz A:</strong> „In Vers 5 liegt eine Metapher vor (‚Das Herz mir im Leib entbrennte‘).“
                  </button>

                  <button
                    type="button"
                    onClick={() => setBbwChoice('medium')}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm transition-colors ${
                      bbwChoice === 'medium'
                        ? 'border-amber-300 bg-amber-50 text-amber-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <strong>Satz B:</strong> „In Vers 5 benutzt Eichendorff die Metapher ‚Das Herz mir im Leib entbrennte‘, was den Leser fesselt und sehr bildhaft wirkt.“
                  </button>

                  <button
                    type="button"
                    onClick={() => setBbwChoice('strong')}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm transition-colors ${
                      bbwChoice === 'strong'
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <strong>Satz C:</strong> „Mit der Feuermetapher ‚Das Herz mir im Leib entbrennte‘ (V. 5) wird die plötzliche, körperlich überwältigende Sehnsucht des lyrischen Ichs veranschaulicht, die unmittelbar durch den fernen Posthornklang ausgelöst wird.“
                  </button>
                </div>

                {bbwChoice === 'weak' && (
                  <p className="text-xs text-rose-800">
                    <strong>Nur benannt (0 Deutungspunkte):</strong> Fachbegriff und Zitat stimmen, aber es fehlt völlig, was die Metapher im Gedicht bewirkt.
                  </p>
                )}
                {bbwChoice === 'medium' && (
                  <p className="text-xs text-amber-800">
                    <strong>Floskel-Alarm:</strong> „fesselt den Leser / wirkt bildhaft“ passt auf jedes Stilmittel und sagt nichts Konkretes über die Sehnsucht in diesem Gedicht!
                  </p>
                )}
                {bbwChoice === 'strong' && (
                  <p className="text-xs text-emerald-800">
                    <strong>Volle Punktzahl (B-B-W erfüllt!):</strong> Benennt präzise („Feuermetapher“, V. 5), beschreibt den Bildgehalt („körperlich überwältigend“) und deutet die konkrete Funktion (Reaktion auf das Posthorn).
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Quick Checkoff Footer */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
          <div className="text-sm text-slate-600">
            Fühlst du dich bei <strong className="text-slate-900">{activeCompetency.shortTitle}</strong> jetzt sicherer?
          </div>
          <button
            type="button"
            onClick={() => onUpdateRating(activeCompetency.id, 'sure')}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-700 bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>Im Diagnosebogen als „sicher“ abhaken</span>
          </button>
        </div>
      </div>
    </div>
  );
};
