import React, { useState } from 'react';
import { BookOpen, Eye, EyeOff, PenLine } from 'lucide-react';
import {
  POEM_ANNOTATIONS,
  SEHNSUCHT_LINES
} from '../data/lyrikData';

type PoemLayer = 'clean' | 'metrik' | 'reim' | 'stilmittel';

interface SehnsuchtViewProps {
  notes: string;
  onUpdateNotes: (val: string) => void;
}

const STANZA_OVERVIEWS = [
  {
    stanza: '1. Strophe (V. 1–8)',
    title: 'Einsamkeit am Fenster & erwachende Sehnsucht',
    inhalt:
      'Das lyrische Ich steht nachts allein am Fenster. Ein fernes Posthorn durchbricht die Stille und entfacht ein leidenschaftliches Fernweh („Das Herz mir im Leib entbrennte“, V. 5).'
  },
  {
    stanza: '2. Strophe (V. 9–16)',
    title: 'Zwei wandernde Gesellen & wilde Bergnatur',
    inhalt:
      'Zwei junge Wanderer ziehen singend vorüber. Ihr Lied beschreibt schwindelnde Felsenschluchten, rauschende Wälder und stürzende Quellen – Symbol für Freiheit und Bewegung.'
  },
  {
    stanza: '3. Strophe (V. 17–24)',
    title: 'Traumwelt des Südens & nächtliches Ausklingen',
    inhalt:
      'Der Gesang schweift weiter in eine italienisch-märchenhafte Landschaft aus Marmorbildern, verwilderten Gärten, Palästen im Mondschein, Lautenklang und verschlafenen Brunnen.'
  }
];

const MODEL_NOTES = `Inhalt & Aufbau:
• 3 Strophen à 8 Verse; Entwicklung von der Ausgangssituation am Fenster (Str. 1) über die Naturwanderung (Str. 2) in eine südlich-traumhafte Sehnsuchtswelt (Str. 3).
• Rahmung durch V. 8 und V. 24 („In der prächtigen Sommernacht!“ → „…Sommernacht. –“): Ausbruch von Unruhe zu träumerischer Hingabe.

Form & Metrik:
• Gekoppelte Volksliedstrophen (je 4 + 4 Verse), durchgehender Kreuzreim (abab cdcd ...).
• 3 Hebungen pro Vers mit freier Senkungsfüllung (Wechsel von Jamben/Anapästen/Daktylen → sangbarer Liedcharakter).
• Regelmäßiger Wechsel von weiblicher (V. 1, 3, 5, 7) und männlicher Kadenz (V. 2, 4, 6, 8).
• Enjambements (V. 9/10, 11/12, 15/16, 18/19) dynamisieren das Wandern und Stürzen der Quellen.

Sprache & Romantik-Motivik:
• Zentrale Chiffren: Fenster (Schwelle), Posthorn (Aufbruch/Ferne), Sommernacht/Mondschein (Entgrenzung), Marmorbilder (Italien/Kunst).
• Feuermetapher (V. 5): „Das Herz mir im Leib entbrennte“ → Intensität der Sehnsucht.
• Personifikationen am Ende (V. 22 f.): „Lauten Klang erwacht“, „Brunnen verschlafen rauschen“.`;

export const SehnsuchtView: React.FC<SehnsuchtViewProps> = ({ notes, onUpdateNotes }) => {
  const [layer, setLayer] = useState<PoemLayer>('stilmittel');
  const [selectedAnnotationId, setSelectedAnnotationId] = useState<string>('herz-entbrennte');
  const [rightTab, setRightTab] = useState<'analyse' | 'notizen'>('analyse');
  const [showModelNotes, setShowModelNotes] = useState(false);

  const selectedAnnotation = POEM_ANNOTATIONS[selectedAnnotationId] ?? POEM_ANNOTATIONS['herz-entbrennte'];

  const renderLineText = (line: typeof SEHNSUCHT_LINES[number]) => {
    if (layer !== 'stilmittel' || !line.annotationId) {
      if (line.worksheetHighlighted) {
        return (
          <span className="rounded bg-cyan-100/90 px-1 py-0.5 text-slate-950">
            {line.text}
          </span>
        );
      }
      return <span>{line.text}</span>;
    }

    const isSelected = selectedAnnotationId === line.annotationId;
    return (
      <button
        type="button"
        onClick={() => {
          setSelectedAnnotationId(line.annotationId!);
          setRightTab('analyse');
        }}
        className={`rounded px-1.5 py-0.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
          isSelected
            ? 'bg-blue-900 text-white'
            : line.worksheetHighlighted
            ? 'bg-cyan-100 text-slate-950 underline decoration-cyan-600 decoration-2 underline-offset-4 hover:bg-cyan-200'
            : 'bg-blue-50 text-blue-950 underline decoration-blue-400 underline-offset-4 hover:bg-blue-100'
        }`}
      >
        {line.text}
      </button>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header matching M2 Sheet */}
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>M2</span>
            <span aria-hidden="true">·</span>
            <span>Joseph Freiherr von Eichendorff (1830/31)</span>
            <span aria-hidden="true">·</span>
            <span>Deutsche Romantik</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance">
            Sehnsuchtsvolle Lyrik – „Sehnsucht“
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Schalte zwischen den Analyse-Ebenen um oder klicke direkt auf markierte Verse (inkl. deiner cyan markierten Zeile V. 5), um Form, Chiffren und Deutung zu untersuchen.
          </p>
        </div>

        {/* Minimal inline editorial quill illustration honoring M2 sheet */}
        <svg
          width="54"
          height="54"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="hidden text-slate-400 lg:block shrink-0"
        >
          <path
            d="M52 10C39 13 28 24 21 38L16 50L28 45C42 38 51 25 52 10Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 54L21 38M29 29L43 21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </section>

      {/* Layer Switcher Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1">
          {(
            [
              { id: 'clean', label: 'Lesefassung' },
              { id: 'stilmittel', label: 'Stilmittel & Chiffren' },
              { id: 'metrik', label: 'Versmaß & Kadenz' },
              { id: 'reim', label: 'Reim & Enjambement' }
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLayer(item.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                layer === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-500">
          {layer === 'stilmittel' && 'Klicke auf unterstrichene Verse für die B-B-W-Deutung.'}
          {layer === 'metrik' && '3 Hebungen pro Vers · freie Senkungsfüllung · w = weiblich, m = männlich'}
          {layer === 'reim' && 'Kreuzreim (abab cdcd …) · ↘ zeigt Zeilensprung (Enjambement)'}
          {layer === 'clean' && 'Originaltext mit Verszählung (Insel Verlag, S. 315)'}
        </p>
      </div>

      {/* Two-Zone Poem Workbench (Left: Poem, Right: Notizen zu Inhalt/Form/Sprache) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Poem Card */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div className="mb-6 flex items-baseline justify-between border-b border-slate-100 pb-4">
            <h2 className="font-editorial text-xl font-semibold text-slate-900">
              Sehnsucht (1830/31)
            </h2>
            <span className="font-mono text-xs text-slate-400">24 Verse · 3 Strophen</span>
          </div>

          <div className="space-y-8">
            {([1, 2, 3] as const).map((stanzaNum) => {
              const lines = SEHNSUCHT_LINES.filter((l) => l.stanza === stanzaNum);
              return (
                <div key={stanzaNum} className="space-y-1.5">
                  {lines.map((line) => {
                    const showNum = line.number === 1 || line.number % 5 === 0 || layer !== 'clean';
                    return (
                      <div
                        key={line.number}
                        className="flex flex-col gap-1 py-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="w-6 shrink-0 text-right font-mono text-xs text-slate-400 tabular-nums">
                            {showNum ? line.number : ''}
                          </span>
                          <div className="font-editorial text-lg leading-relaxed text-slate-900">
                            {renderLineText(line)}
                          </div>
                        </div>

                        {/* Right inline metadata for Metrik or Reim layers */}
                        {layer === 'metrik' && (
                          <div className="ml-9 flex items-center gap-2 font-mono text-xs text-slate-500 sm:ml-0 shrink-0">
                            <span>{line.scansion}</span>
                            <span className="text-slate-300">|</span>
                            <span
                              className={
                                line.cadence === 'weiblich'
                                  ? 'font-semibold text-blue-800'
                                  : 'font-semibold text-emerald-800'
                              }
                            >
                              {line.cadence === 'weiblich' ? 'w' : 'm'}
                            </span>
                          </div>
                        )}

                        {layer === 'reim' && (
                          <div className="ml-9 flex items-center gap-2 font-mono text-xs sm:ml-0 shrink-0">
                            {line.enjambementWithNext && (
                              <span className="text-blue-800 font-semibold">↘ Enjambement</span>
                            )}
                            <span className="w-4 text-right font-semibold text-slate-700">
                              {line.rhymeLetter}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <p className="mt-8 border-t border-slate-100 pt-4 text-xs text-slate-400">
            In: Schultz, Hartwig (Hrsg.): Joseph von Eichendorff. Sämtliche Gedichte und Versepen. Frankfurt am Main und Leipzig: Insel Verlag, 2001, S. 315.
          </p>
        </section>

        {/* Right: Notizen zu Inhalt/Form/Sprache */}
        <aside className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Notizen zu Inhalt / Form / Sprache
            </h2>
          </div>

          <div className="mt-4 inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setRightTab('analyse')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                rightTab === 'analyse' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Detailanalyse</span>
            </button>
            <button
              type="button"
              onClick={() => setRightTab('notizen')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                rightTab === 'notizen' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Eigene Notizen</span>
            </button>
          </div>

          {rightTab === 'analyse' ? (
            <div className="mt-5 space-y-6">
              {/* Selected Line B-B-W Card */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-blue-900">
                    {selectedAnnotation.category}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {selectedAnnotation.verseRef}
                  </span>
                </div>

                <p className="font-editorial text-base italic text-slate-900">
                  „{selectedAnnotation.quote}“
                </p>

                <div className="text-xs text-slate-600">
                  <strong>Befund:</strong> {selectedAnnotation.devices.join(' · ')}
                </div>

                {selectedAnnotation.chiffreMeaning && (
                  <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3 text-xs leading-relaxed text-blue-950">
                    <strong>Romantische Chiffre:</strong> {selectedAnnotation.chiffreMeaning}
                  </div>
                )}

                <div className="space-y-2 border-t border-slate-200/80 pt-3 text-xs leading-relaxed text-slate-700">
                  <div>
                    <strong className="text-slate-900">1. Benennen:</strong>{' '}
                    {selectedAnnotation.bbw.benennen}
                  </div>
                  <div>
                    <strong className="text-slate-900">2. Beschreiben:</strong>{' '}
                    {selectedAnnotation.bbw.beschreiben}
                  </div>
                  <div>
                    <strong className="text-slate-900">3. Wirkung:</strong>{' '}
                    {selectedAnnotation.bbw.wirkung}
                  </div>
                </div>
              </div>

              {/* Stanza Progressions */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-slate-500">
                  Strophen-Aufbau im Überblick
                </h3>
                <div className="space-y-2.5">
                  {STANZA_OVERVIEWS.map((s) => (
                    <div key={s.stanza} className="rounded-lg border border-slate-200 p-3.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900">{s.title}</span>
                        <span className="font-mono text-[11px] text-slate-400 shrink-0">
                          {s.stanza}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.inhalt}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              <div className="space-y-2">
                <label htmlFor="poem-notes" className="block text-xs font-medium text-slate-600">
                  Deine Randnotizen zu Inhalt, Form &amp; Sprache (werden lokal gespeichert):
                </label>
                <textarea
                  id="poem-notes"
                  rows={8}
                  value={notes}
                  onChange={(e) => onUpdateNotes(e.target.value)}
                  placeholder="Schreibe hier eigene Beobachtungen zu Reimschema, Versmaß, Motiven oder der Entwicklung des lyrischen Ichs..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowModelNotes((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                {showModelNotes ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Muster-Notizen ausblenden</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mit Musterlösung vergleichen</span>
                  </>
                )}
              </button>

              {showModelNotes && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed whitespace-pre-line text-slate-700">
                  {MODEL_NOTES}
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
