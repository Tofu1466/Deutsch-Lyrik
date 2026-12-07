import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  RotateCcw
} from 'lucide-react';
import {
  COMPETENCIES,
  ConfidenceLevel,
  SHORT_TASKS,
  ShortTaskExample,
  ShortTaskGroup
} from '../data/lyrikData';

export type RatingSource = 'auto' | 'manual' | null;

interface DiagnosebogenViewProps {
  ratings: Record<string, ConfidenceLevel>;
  ratingSources: Record<string, RatingSource>;
  onUpdateRating: (id: string, level: ConfidenceLevel) => void;
  onRecordAttempt: (competencyId: string, isCorrect: boolean) => void;
  onResetAll: () => void;
  onPracticeConcept: (competencyId: string) => void;
  onStartGapTraining: () => void;
}

interface ExampleState {
  selectedOption?: string;
  stresses?: boolean[];
  meter?: string;
  hebungen?: number | null;
  openText?: string;
  showModel?: boolean;
  checked?: boolean;
  isCorrect?: boolean;
}

function getCompetencyForExample(group: ShortTaskGroup, example: ShortTaskExample): string {
  if (example.id === 't8-ex3' && group.secondaryCompetencyId) {
    return group.secondaryCompetencyId;
  }
  if (example.id === 't10-ex2' && group.secondaryCompetencyId) {
    return group.secondaryCompetencyId;
  }
  return group.competencyId;
}

export const DiagnosebogenView: React.FC<DiagnosebogenViewProps> = ({
  ratings,
  ratingSources,
  onUpdateRating,
  onRecordAttempt,
  onResetAll,
  onPracticeConcept,
  onStartGapTraining
}) => {
  const sureCount = COMPETENCIES.filter((c) => ratings[c.id] === 'sure').length;
  const unsureCount = COMPETENCIES.filter((c) => ratings[c.id] === 'unsure').length;
  const unknownCount = COMPETENCIES.filter((c) => ratings[c.id] === 'unknown').length;
  const openCount = COMPETENCIES.filter((c) => ratings[c.id] === null).length;

  // Track active example index per task group (1..10)
  const [activeExampleIdx, setActiveExampleIdx] = useState<Record<number, number>>({});
  // Track interactive state per example ID
  const [exampleStates, setExampleStates] = useState<Record<string, ExampleState>>({});

  const getExState = (ex: ShortTaskExample): ExampleState => {
    const existing = exampleStates[ex.id];
    if (existing) return existing;
    return {
      stresses: ex.syllables ? new Array(ex.syllables.length).fill(false) : undefined,
      hebungen: null,
      openText: ''
    };
  };

  const patchExState = (ex: ShortTaskExample, patch: Partial<ExampleState>) => {
    setExampleStates((prev) => ({
      ...prev,
      [ex.id]: { ...getExState(ex), ...patch }
    }));
  };

  const handleCheckExample = (group: ShortTaskGroup, ex: ShortTaskExample) => {
    const st = getExState(ex);
    let correct = false;

    if (ex.kind === 'scansion' && ex.stresses) {
      const sylOk = (st.stresses ?? []).every((v, i) => v === ex.stresses![i]);
      const meterOk = st.meter === ex.meterAnswer;
      const hebOk = st.hebungen === ex.hebungenAnswer;
      correct = sylOk && meterOk && hebOk;
    } else if ((ex.kind === 'choice' || ex.kind === 'open-guided') && ex.correctOptionId) {
      correct = st.selectedOption === ex.correctOptionId;
    }

    patchExState(ex, { checked: true, isCorrect: correct });
    onRecordAttempt(getCompetencyForExample(group, ex), correct);
  };

  const handleFullReset = () => {
    setExampleStates({});
    onResetAll();
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="border-b border-slate-200 pb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
              <span>LK Deutsch 12</span>
              <span aria-hidden="true">·</span>
              <span>Lyrik der Romantik</span>
              <span aria-hidden="true">·</span>
              <span>M2</span>
              <span aria-hidden="true">·</span>
              <span>Testvorbereitung zum 15.12.</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance">
              Diagnosebogen: Lyrische Fachbegriffe
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              Der Bogen startet leer und füllt sich <strong>automatisch</strong>, sobald du unten die 10 Kurzaufgaben (mit jeweils mehreren Beispielen) oder Aufgaben im Prüfungstraining löst. Du kannst jede Zeile aber auch jederzeit selbst anpassen.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleFullReset}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Bogen leeren</span>
            </button>
            <button
              type="button"
              onClick={onStartGapTraining}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 whitespace-nowrap shrink-0"
            >
              <span>Gezielt trainieren</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Dynamic Summary Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-medium text-slate-500">Noch offen</div>
            <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {openCount} / {COMPETENCIES.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Sicher</span>
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {sureCount} / {COMPETENCIES.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-700">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Unsicher</span>
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {unsureCount} / {COMPETENCIES.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-rose-700">
              <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Weiß ich nicht</span>
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {unknownCount} / {COMPETENCIES.length}
            </p>
          </div>
        </div>
      </section>

      {/* Teil 1: Dynamische Selbsteinschätzung */}
      <section className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">
            Teil 1 · Diagnose-Übersicht
          </h2>
          <p className="text-sm text-slate-500">
            Füllt sich beim Lösen der Kurzaufgaben (Teil 2) automatisch – oder per Klick manuell.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 pl-5 pr-4">Ich kann …</th>
                  <th className="px-3 py-3.5 text-center w-24">sicher</th>
                  <th className="px-3 py-3.5 text-center w-24">unsicher</th>
                  <th className="px-3 py-3.5 text-center w-32">weiß ich nicht</th>
                  <th className="py-3.5 pl-3 pr-5 text-right w-32">Lernmodul</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {COMPETENCIES.map((item) => {
                  const current = ratings[item.id] ?? null;
                  const source = ratingSources[item.id];
                  const isGap = current === 'unknown' || current === 'unsure';
                  return (
                    <tr
                      key={item.id}
                      className={`transition-colors ${
                        current === 'unknown'
                          ? 'bg-rose-50/30 hover:bg-rose-50/50'
                          : current === 'unsure'
                          ? 'bg-amber-50/30 hover:bg-amber-50/50'
                          : current === 'sure'
                          ? 'bg-emerald-50/20 hover:bg-emerald-50/40'
                          : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="py-3.5 pl-5 pr-4">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-medium text-slate-900">{item.label}</span>
                          {current !== null && source && (
                            <span className="text-xs text-slate-400">
                              · {source === 'auto' ? 'aus Aufgaben ermittelt' : 'manuell'}
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500">{item.summary}</div>
                      </td>

                      {/* sicher */}
                      <td className="px-3 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => onUpdateRating(item.id, current === 'sure' ? null : 'sure')}
                          aria-label={`${item.shortTitle} als sicher markieren`}
                          aria-pressed={current === 'sure'}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                            current === 'sure'
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 bg-white text-transparent hover:border-slate-400'
                          }`}
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </td>

                      {/* unsicher */}
                      <td className="px-3 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => onUpdateRating(item.id, current === 'unsure' ? null : 'unsure')}
                          aria-label={`${item.shortTitle} als unsicher markieren`}
                          aria-pressed={current === 'unsure'}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                            current === 'unsure'
                              ? 'border-amber-600 bg-amber-600 text-white'
                              : 'border-slate-300 bg-white text-transparent hover:border-slate-400'
                          }`}
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </td>

                      {/* weiß ich nicht */}
                      <td className="px-3 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => onUpdateRating(item.id, current === 'unknown' ? null : 'unknown')}
                          aria-label={`${item.shortTitle} als weiß ich nicht markieren`}
                          aria-pressed={current === 'unknown'}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                            current === 'unknown'
                              ? 'border-rose-600 bg-rose-600 text-white'
                              : 'border-slate-300 bg-white text-transparent hover:border-slate-400'
                          }`}
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </td>

                      <td className="py-3 pl-3 pr-5 text-right">
                        <button
                          type="button"
                          onClick={() => onPracticeConcept(item.id)}
                          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                            isGap
                              ? 'bg-blue-900 text-white hover:bg-blue-800'
                              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{isGap ? 'Lücke üben' : 'Erklären'}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Teil 2: Alle 10 Kurzaufgaben (jeweils mit mehreren Beispielen!) */}
      <section className="space-y-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">
            Teil 2 · Kurzaufgaben 1–10 (mit mehreren Beispielen)
          </h2>
          <p className="text-sm text-slate-500">
            Jede Aufgabe enthält die Originalfrage vom Blatt plus weitere Übungsbeispiele.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SHORT_TASKS.map((group) => {
            const exIdx = activeExampleIdx[group.number] ?? 0;
            const ex = group.examples[exIdx] ?? group.examples[0];
            const st = getExState(ex);

            const solvedCount = group.examples.filter(
              (item) => exampleStates[item.id]?.checked && exampleStates[item.id]?.isCorrect
            ).length;

            return (
              <div
                key={group.number}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="space-y-5">
                  {/* Card Top: Task Number + Title + Solved Counter */}
                  <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <span>Aufgabe {group.number}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {solvedCount}/{group.examples.length} gelöst
                        </span>
                      </div>
                      <h3 className="mt-1 text-lg font-semibold text-slate-900">
                        {group.title}
                      </h3>
                    </div>
                  </div>

                  {/* Example Switcher */}
                  <div className="flex flex-wrap gap-1.5">
                    {group.examples.map((item, idx) => {
                      const itemState = exampleStates[item.id];
                      const active = idx === exIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setActiveExampleIdx((prev) => ({ ...prev, [group.number]: idx }))
                          }
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'border-blue-900 bg-blue-900 text-white'
                              : itemState?.checked && itemState.isCorrect
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                              : itemState?.checked && !itemState.isCorrect
                              ? 'border-rose-300 bg-rose-50 text-rose-900'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Example Prompt & Quote */}
                  <div className="space-y-2.5">
                    <p className="text-sm font-medium text-slate-700">{ex.prompt}</p>
                    {ex.quote && (
                      <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 font-editorial text-lg italic text-slate-900">
                        {ex.quote}
                      </div>
                    )}
                  </div>

                  {/* Interactive Body by Kind */}
                  {ex.kind === 'scansion' && ex.syllables && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {ex.syllables.map((syl, idx) => {
                          const marked = Boolean(st.stresses?.[idx]);
                          const isRight = st.checked && marked === ex.stresses?.[idx];
                          const isWrong = st.checked && marked !== ex.stresses?.[idx];
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                const next = [...(st.stresses ?? new Array(ex.syllables!.length).fill(false))];
                                next[idx] = !next[idx];
                                patchExState(ex, { stresses: next, checked: false });
                              }}
                              className={`flex min-w-[3.1rem] flex-col items-center rounded-lg border px-2.5 py-2 transition-colors ${
                                isWrong
                                  ? 'border-rose-500 bg-rose-50 text-rose-900'
                                  : isRight && marked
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

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <span className="block text-xs font-medium text-slate-500">Versmaß:</span>
                          <div className="grid grid-cols-2 gap-1.5">
                            {(['Jambus', 'Trochäus', 'Daktylus', 'Anapäst'] as const).map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => patchExState(ex, { meter: m, checked: false })}
                                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                                  st.meter === m
                                    ? 'border-blue-900 bg-blue-900 text-white'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {m}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="block text-xs font-medium text-slate-500">Hebungen:</span>
                          <div className="grid grid-cols-3 gap-1.5">
                            {[2, 3, 4].map((h) => (
                              <button
                                key={h}
                                type="button"
                                onClick={() => patchExState(ex, { hebungen: h, checked: false })}
                                className={`rounded-md border px-2 py-1.5 font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap ${
                                  st.hebungen === h
                                    ? 'border-blue-900 bg-blue-900 text-white'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {h}-hebig
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {ex.kind === 'open-guided' && (
                    <div className="space-y-3">
                      <textarea
                        rows={2}
                        value={st.openText ?? ''}
                        onChange={(e) => patchExState(ex, { openText: e.target.value })}
                        placeholder={ex.openPlaceholder}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:bg-white focus:outline-none"
                      />

                      <div className="space-y-2">
                        <p className="text-xs font-medium text-slate-500">
                          Schnellcheck (wähle die richtige Aussage, um den Diagnosebogen automatisch zu füllen):
                        </p>
                        {ex.options?.map((opt) => {
                          const picked = st.selectedOption === opt.id;
                          const isAns = opt.id === ex.correctOptionId;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                patchExState(ex, { selectedOption: opt.id, checked: false })
                              }
                              className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${
                                st.checked
                                  ? isAns
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium'
                                    : picked
                                    ? 'border-rose-400 bg-rose-50 text-rose-950'
                                    : 'border-slate-200 bg-white text-slate-500'
                                  : picked
                                  ? 'border-blue-900 bg-blue-50 text-blue-950 font-medium'
                                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {ex.kind === 'choice' && ex.options && (
                    <div className="space-y-2">
                      {ex.options.map((opt) => {
                        const picked = st.selectedOption === opt.id;
                        const isAns = opt.id === ex.correctOptionId;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              patchExState(ex, { selectedOption: opt.id, checked: false })
                            }
                            className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                              st.checked
                                ? isAns
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium'
                                  : picked
                                  ? 'border-rose-400 bg-rose-50 text-rose-950'
                                  : 'border-slate-200 bg-white text-slate-500'
                                : picked
                                ? 'border-blue-900 bg-blue-50 text-blue-950 font-medium'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Action & Feedback Footer */}
                <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={
                        (ex.kind === 'choice' || ex.kind === 'open-guided') && !st.selectedOption
                      }
                      onClick={() => handleCheckExample(group, ex)}
                      className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                    >
                      Antwort prüfen
                    </button>

                    <div className="flex items-center gap-3">
                      {ex.kind === 'open-guided' && ex.modelAnswer && (
                        <button
                          type="button"
                          onClick={() => patchExState(ex, { showModel: !st.showModel })}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-900 hover:text-blue-700 whitespace-nowrap"
                        >
                          {st.showModel ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Musterlösung ausblenden</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Musterlösung</span>
                            </>
                          )}
                        </button>
                      )}

                      {exIdx < group.examples.length - 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveExampleIdx((prev) => ({
                              ...prev,
                              [group.number]: exIdx + 1
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
                        >
                          <span>Nächstes Beispiel</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  {st.showModel && ex.modelAnswer && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed whitespace-pre-line text-slate-700">
                      <strong className="text-slate-900">Musterlösung:</strong>
                      {'\n'}
                      {ex.modelAnswer}
                    </div>
                  )}

                  {st.checked && (
                    <div
                      className={`rounded-lg border p-3.5 text-xs leading-relaxed ${
                        st.isCorrect
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                          : 'border-amber-200 bg-amber-50 text-amber-950'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold">
                        {st.isCorrect ? (
                          <>
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-700 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Richtig gelöst! (Diagnosebogen aktualisiert)</span>
                          </>
                        ) : (
                          <>
                            <AlertCircle
                              className="h-4 w-4 text-amber-700 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Noch nicht ganz – als Übungslücke im Bogen vorgemerkt:</span>
                          </>
                        )}
                      </div>
                      <p className="mt-1">{ex.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
