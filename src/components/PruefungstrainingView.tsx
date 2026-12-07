import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw
} from 'lucide-react';
import {
  ConfidenceLevel,
  QUIZ_QUESTIONS
} from '../data/lyrikData';

interface PruefungstrainingViewProps {
  ratings: Record<string, ConfidenceLevel>;
  onUpdateRating: (id: string, level: ConfidenceLevel) => void;
  onRecordAttempt: (competencyId: string, isCorrect: boolean) => void;
  onOpenConcept: (competencyId: string) => void;
}

type QuizFilter = 'gaps' | 'all' | 'metrik';

function buildQuestionsForFilter(
  filter: QuizFilter,
  ratings: Record<string, ConfidenceLevel>
) {
  if (filter === 'gaps') {
    const gapQuestions = QUIZ_QUESTIONS.filter((q) => {
      const r = ratings[q.competencyId];
      return r === 'unknown' || r === 'unsure' || r === null;
    });
    return gapQuestions.length > 0 ? gapQuestions : QUIZ_QUESTIONS;
  }
  if (filter === 'metrik') {
    return QUIZ_QUESTIONS.filter((q) =>
      ['versmass', 'kadenz', 'enjambement', 'volksliedstrophe', 'sonett'].includes(
        q.competencyId
      )
    );
  }
  return QUIZ_QUESTIONS;
}

export const PruefungstrainingView: React.FC<PruefungstrainingViewProps> = ({
  ratings,
  onUpdateRating,
  onRecordAttempt,
  onOpenConcept
}) => {
  const [filter, setFilter] = useState<QuizFilter>('gaps');
  const [roundQuestions, setRoundQuestions] = useState(() =>
    buildQuestionsForFilter('gaps', ratings)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [scansionSelection, setScansionSelection] = useState<boolean[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});

  const questions = useMemo(() => roundQuestions, [roundQuestions]);

  const safeIdx = currentIdx < questions.length ? currentIdx : 0;
  const activeQ = questions[safeIdx];

  const resetQuestionState = (nextIdx: number, nextList = questions) => {
    const q = nextList[nextIdx];
    setCurrentIdx(nextIdx);
    setSelectedOption(null);
    setSubmitted(false);
    if (q?.type === 'scansion' && q.scansionTarget) {
      setScansionSelection(new Array(q.scansionTarget.syllables.length).fill(false));
    } else {
      setScansionSelection([]);
    }
  };

  const handleFilterChange = (nextFilter: QuizFilter) => {
    setFilter(nextFilter);
    setResults({});
    const nextList = buildQuestionsForFilter(nextFilter, ratings);
    setRoundQuestions(nextList);
    resetQuestionState(0, nextList);
  };

  // Ensure scansionSelection matches length if first question is scansion
  const effectiveScansion =
    activeQ.type === 'scansion' && activeQ.scansionTarget
      ? scansionSelection.length === activeQ.scansionTarget.syllables.length
        ? scansionSelection
        : new Array(activeQ.scansionTarget.syllables.length).fill(false)
      : [];

  const isCorrect = (() => {
    if (!submitted) return false;
    if (activeQ.type === 'choice') {
      return selectedOption === activeQ.correctOptionId;
    }
    if (activeQ.type === 'scansion' && activeQ.scansionTarget) {
      return effectiveScansion.every((v, i) => v === activeQ.scansionTarget!.stresses[i]);
    }
    return false;
  })();

  const handleSubmit = () => {
    if (activeQ.type === 'choice' && !selectedOption) return;
    const correct =
      activeQ.type === 'choice'
        ? selectedOption === activeQ.correctOptionId
        : activeQ.scansionTarget
        ? effectiveScansion.every((v, i) => v === activeQ.scansionTarget!.stresses[i])
        : false;
    setSubmitted(true);
    setResults((prev) => ({ ...prev, [activeQ.id]: correct }));
    onRecordAttempt(activeQ.competencyId, correct);
  };

  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Testvorbereitung · 15.12.</span>
            <span aria-hidden="true">·</span>
            <span>Aufgaben &amp; Transfer</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance">
            Prüfungstraining
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Trainiere gezielt die Themen, die auf deinem Diagnosebogen als Lücke markiert sind, oder teste dein Wissen über alle 12 Fachbegriffe.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1 shrink-0">
          {(
            [
              { id: 'gaps', label: 'Meine Lücken zuerst' },
              { id: 'metrik', label: 'Metrik & Form' },
              { id: 'all', label: 'Alle Aufgaben' }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleFilterChange(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Main Question Card */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 text-xs text-slate-500">
            <span className="font-semibold text-blue-900">{activeQ.competencyLabel}</span>
            <span className="font-mono tabular-nums">
              Aufgabe {safeIdx + 1} von {questions.length}
            </span>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold leading-snug text-slate-900">
              {activeQ.prompt}
            </h2>

            {activeQ.contextQuote && (
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 font-editorial text-lg italic whitespace-pre-line text-slate-900">
                {activeQ.contextQuote}
              </div>
            )}

            {activeQ.type === 'choice' && activeQ.options && (
              <div className="space-y-2.5 pt-2">
                {activeQ.options.map((opt) => {
                  const isPicked = selectedOption === opt.id;
                  const isAnswer = opt.id === activeQ.correctOptionId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelectedOption(opt.id)}
                      className={`w-full rounded-lg border p-4 text-left text-sm transition-colors ${
                        submitted
                          ? isAnswer
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium'
                            : isPicked
                            ? 'border-rose-400 bg-rose-50 text-rose-950'
                            : 'border-slate-200 bg-white text-slate-500'
                          : isPicked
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

            {activeQ.type === 'scansion' && activeQ.scansionTarget && (
              <div className="flex flex-wrap gap-2 pt-2">
                {activeQ.scansionTarget.syllables.map((syl, idx) => {
                  const marked = effectiveScansion[idx];
                  const target = activeQ.scansionTarget!.stresses[idx];
                  const right = submitted && marked === target;
                  const wrong = submitted && marked !== target;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => {
                        const base = [...effectiveScansion];
                        base[idx] = !base[idx];
                        setScansionSelection(base);
                      }}
                      className={`flex min-w-[3.4rem] flex-col items-center rounded-lg border px-3 py-2.5 transition-colors ${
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
            )}
          </div>

          {!submitted ? (
            <div className="flex items-center justify-between border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={activeQ.type === 'choice' && !selectedOption}
                className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                Lösung prüfen
              </button>
            </div>
          ) : (
            <div className="space-y-4 border-t border-slate-100 pt-5">
              <div
                className={`rounded-lg border p-4 text-sm ${
                  isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-rose-200 bg-rose-50 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                      <span>Richtig gelöst!</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4 text-rose-700 shrink-0" aria-hidden="true" />
                      <span>Noch nicht ganz – schau dir die Erklärung an:</span>
                    </>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed">{activeQ.explanation}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {isCorrect && ratings[activeQ.competencyId] !== 'sure' && (
                    <button
                      type="button"
                      onClick={() => onUpdateRating(activeQ.competencyId, 'sure')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 bg-emerald-700 px-3 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Thema als „sicher“ abhaken</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenConcept(activeQ.competencyId)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Im Begriffs-Labor vertiefen
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    resetQuestionState((safeIdx + 1) % questions.length)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <span>Nächste Aufgabe</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Progress & Question Jumper */}
        <aside className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Trainingsstand</h2>
              <p className="text-xs text-slate-500">Aktuelle Übungsrunde</p>
            </div>
            <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
              {correctCount} / {answeredCount}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {questions.map((q, idx) => {
              const res = results[q.id];
              const isActive = idx === safeIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => resetQuestionState(idx)}
                  className={`rounded-lg border py-2 font-mono text-xs font-medium tabular-nums transition-colors ${
                    isActive
                      ? 'border-blue-900 bg-blue-900 text-white'
                      : res === true
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : res === false
                      ? 'border-rose-300 bg-rose-50 text-rose-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setResults({});
              resetQuestionState(0);
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Runde neu starten</span>
          </button>
        </aside>
      </div>
    </div>
  );
};
