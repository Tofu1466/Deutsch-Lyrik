/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  COMPETENCIES,
  ConfidenceLevel
} from './data/lyrikData';
import { DiagnosebogenView, RatingSource } from './components/DiagnosebogenView';
import { BegriffsLaborView } from './components/BegriffsLaborView';
import { SehnsuchtView } from './components/SehnsuchtView';
import { PruefungstrainingView } from './components/PruefungstrainingView';

type AppTab = 'diagnose' | 'labor' | 'sehnsucht' | 'training';

const STORAGE_RATINGS_KEY = 'lyrik_werkstatt_ratings_v2';
const STORAGE_SOURCES_KEY = 'lyrik_werkstatt_sources_v2';
const STORAGE_ATTEMPTS_KEY = 'lyrik_werkstatt_attempts_v2';
const STORAGE_NOTES_KEY = 'lyrik_werkstatt_notes_v1';

interface AttemptStats {
  correct: number;
  wrong: number;
}

function buildEmptyRatings(): Record<string, ConfidenceLevel> {
  const map: Record<string, ConfidenceLevel> = {};
  for (const c of COMPETENCIES) {
    map[c.id] = null;
  }
  return map;
}

function buildEmptySources(): Record<string, RatingSource> {
  const map: Record<string, RatingSource> = {};
  for (const c of COMPETENCIES) {
    map[c.id] = null;
  }
  return map;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('diagnose');
  const [activeConceptId, setActiveConceptId] = useState<string>('versmass');

  const [ratings, setRatings] = useState<Record<string, ConfidenceLevel>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RATINGS_KEY);
      if (saved) {
        return { ...buildEmptyRatings(), ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return buildEmptyRatings();
  });

  const [ratingSources, setRatingSources] = useState<Record<string, RatingSource>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SOURCES_KEY);
      if (saved) {
        return { ...buildEmptySources(), ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return buildEmptySources();
  });

  const [attempts, setAttempts] = useState<Record<string, AttemptStats>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ATTEMPTS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore storage errors
    }
    return {};
  });

  const [poemNotes, setPoemNotes] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_NOTES_KEY) ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RATINGS_KEY, JSON.stringify(ratings));
    } catch {
      // ignore
    }
  }, [ratings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SOURCES_KEY, JSON.stringify(ratingSources));
    } catch {
      // ignore
    }
  }, [ratingSources]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ATTEMPTS_KEY, JSON.stringify(attempts));
    } catch {
      // ignore
    }
  }, [attempts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES_KEY, poemNotes);
    } catch {
      // ignore
    }
  }, [poemNotes]);

  const handleUpdateRating = (id: string, level: ConfidenceLevel) => {
    setRatings((prev) => ({ ...prev, [id]: level }));
    setRatingSources((prev) => ({ ...prev, [id]: level === null ? null : 'manual' }));
  };

  const handleRecordAttempt = (competencyId: string, isCorrect: boolean) => {
    const prevStats = attempts[competencyId] ?? { correct: 0, wrong: 0 };
    const nextStats: AttemptStats = {
      correct: prevStats.correct + (isCorrect ? 1 : 0),
      wrong: prevStats.wrong + (isCorrect ? 0 : 1)
    };

    setAttempts((prev) => ({ ...prev, [competencyId]: nextStats }));

    setRatings((prev) => {
      const current = prev[competencyId];
      let nextLevel: ConfidenceLevel = current;

      if (isCorrect) {
        if (current === null) {
          nextLevel = 'sure';
        } else if (current === 'unknown') {
          nextLevel = 'unsure';
        } else if (current === 'unsure') {
          nextLevel = 'sure';
        }
      } else {
        if (current === null) {
          nextLevel = 'unknown';
        } else if (current === 'sure') {
          nextLevel = 'unsure';
        } else {
          nextLevel = 'unknown';
        }
      }

      return { ...prev, [competencyId]: nextLevel };
    });

    setRatingSources((prev) => ({ ...prev, [competencyId]: 'auto' }));
  };

  const handleResetAll = () => {
    setRatings(buildEmptyRatings());
    setRatingSources(buildEmptySources());
    setAttempts({});
  };

  const handlePracticeConcept = (competencyId: string) => {
    setActiveConceptId(competencyId);
    setActiveTab('labor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartFirstGap = () => {
    const firstGap =
      COMPETENCIES.find((c) => ratings[c.id] === 'unknown' || ratings[c.id] === 'unsure') ??
      COMPETENCIES.find((c) => ratings[c.id] === null);
    if (firstGap) {
      setActiveConceptId(firstGap.id);
      setActiveTab('labor');
    } else {
      setActiveTab('training');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'diagnose', label: 'Diagnosebogen' },
    { id: 'labor', label: 'Begriffs-Labor' },
    { id: 'sehnsucht', label: '„Sehnsucht“ (M2)' },
    { id: 'training', label: 'Prüfungstraining' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('diagnose')}
            className="font-editorial text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Lyrik-Werkstatt
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Hauptnavigation"
            className="flex items-center gap-5 overflow-x-auto text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'border-blue-900 text-slate-900'
                      : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              type="button"
              onClick={handleStartFirstGap}
              className="rounded-lg bg-blue-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
            >
              Lücke schließen
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {activeTab === 'diagnose' && (
          <DiagnosebogenView
            ratings={ratings}
            ratingSources={ratingSources}
            onUpdateRating={handleUpdateRating}
            onRecordAttempt={handleRecordAttempt}
            onResetAll={handleResetAll}
            onPracticeConcept={handlePracticeConcept}
            onStartGapTraining={() => {
              setActiveTab('training');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'labor' && (
          <BegriffsLaborView
            activeConceptId={activeConceptId}
            onSelectConcept={setActiveConceptId}
            ratings={ratings}
            onUpdateRating={handleUpdateRating}
          />
        )}

        {activeTab === 'sehnsucht' && (
          <SehnsuchtView notes={poemNotes} onUpdateNotes={setPoemNotes} />
        )}

        {activeTab === 'training' && (
          <PruefungstrainingView
            ratings={ratings}
            onUpdateRating={handleUpdateRating}
            onRecordAttempt={handleRecordAttempt}
            onOpenConcept={handlePracticeConcept}
          />
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>LK Deutsch 12 · Lyrik der Romantik · M2</span>
          <span>Diagnosebogen &amp; Eichendorff „Sehnsucht“ (1830/31)</span>
        </div>
      </footer>
    </div>
  );
}
