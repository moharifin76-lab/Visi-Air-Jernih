import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  MapPin,
  Microscope,
  AlertTriangle,
} from 'lucide-react';
import { MYSTERY_CASES, RIVER_CLUES } from '../data/missionData';

interface Part1MisteriProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onBackHome: () => void;
  onNextSection: () => void;
}

export function Part1Misteri({
  isCompleted,
  onMarkComplete,
  onBackHome,
  onNextSection,
}: Part1MisteriProps) {
  const [selectedClueId, setSelectedClueId] = useState<string>(RIVER_CLUES[0].id);
  const [inspectedIds, setInspectedIds] = useState<string[]>([RIVER_CLUES[0].id]);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const selectedClue =
    RIVER_CLUES.find((c) => c.id === selectedClueId) ?? RIVER_CLUES[0];

  const handleSelectClue = (id: string) => {
    setSelectedClueId(id);
    if (!inspectedIds.includes(id)) {
      setInspectedIds((prev) => [...prev, id]);
    }
  };

  const handleAnswerCase = (caseId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [caseId]: optionId }));
  };

  const allInspected = inspectedIds.length === RIVER_CLUES.length;
  const solvedCasesCount = MYSTERY_CASES.filter(
    (c) => answers[c.id] === c.correctId
  ).length;
  const allCasesSolved = solvedCasesCount === MYSTERY_CASES.length;

  useEffect(() => {
    if (allInspected && allCasesSolved && !isCompleted) {
      onMarkComplete();
    }
  }, [allInspected, allCasesSolved, isCompleted, onMarkComplete]);

  // Dynamic visual styling for the interactive water sample bottle
  const bottleLiquidColors: Record<string, { bg: string; sediment: string; foam: boolean; bacteria: boolean }> = {
    hulu: { bg: '#926C44', sediment: '#5C4024', foam: false, bacteria: false },
    kantin: { bg: '#9CA3AF', sediment: '#6B7280', foam: true, bacteria: false },
    tepi: { bg: '#6E6648', sediment: '#3F3A26', foam: false, bacteria: true },
    belakang: { bg: '#7A5838', sediment: '#4A321C', foam: true, bacteria: true },
  };

  const visual = bottleLiquidColors[selectedClue.id] ?? bottleLiquidColors.belakang;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Bar Bagian 1 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 1 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Investigasi Pencemaran Air</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Selesai</span>
                </span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            1. Misteri Air Keruh
          </h1>
          <p className="text-sm text-slate-600">
            Periksa ke-4 titik sampel di sepanjang sungai belakang sekolah, lalu pecahkan 3 kasus detektif pencemaran air.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      {/* Main Two-Zone Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone (7 cols): Interactive River Stations & Sample Microscope Stage */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">
              Peta Titik Pengambilan Sampel Sungai
            </h2>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {inspectedIds.length} dari {RIVER_CLUES.length} titik diperiksa
            </span>
          </div>

          {/* Interactive 4-Station Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {RIVER_CLUES.map((clue) => {
              const isSelected = clue.id === selectedClueId;
              const isInspected = inspectedIds.includes(clue.id);

              return (
                <button
                  key={clue.id}
                  type="button"
                  onClick={() => handleSelectClue(clue.id)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'bg-sky-50 border-sky-500 text-slate-900'
                      : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-700">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{clue.zoneLabel}</span>
                    </span>
                    {isInspected && (
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-label="Sudah diperiksa" />
                    )}
                  </div>
                  <p className="text-xs font-medium leading-snug line-clamp-2">
                    {clue.location}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Sample Inspection Stage */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* SVG Animated Water Sample Jar */}
            <div className="md:col-span-5 flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 180 220"
                className="w-40 h-48"
                role="img"
                aria-label={`Botol sampel air dari ${selectedClue.location}`}
              >
                {/* Bottle Neck & Cap */}
                <rect x="65" y="12" width="50" height="14" rx="3" fill="#334155" />
                <rect x="60" y="26" width="60" height="18" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
                {/* Bottle Body */}
                <rect x="35" y="44" width="110" height="158" rx="16" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
                {/* Water Fill */}
                <path
                  d="M38 78 Q90 72 142 78 L142 186 Q142 199 129 199 L51 199 Q38 199 38 186 Z"
                  fill={visual.bg}
                  opacity="0.88"
                />
                {/* Foam on surface if detergent */}
                {visual.foam && (
                  <g fill="#F8FAFC" opacity="0.85">
                    <circle cx="58" cy="77" r="6" />
                    <circle cx="72" cy="75" r="8" />
                    <circle cx="90" cy="76" r="7" />
                    <circle cx="108" cy="75" r="9" />
                    <circle cx="125" cy="77" r="5" />
                  </g>
                )}
                {/* Suspended Mud / Particles */}
                <g fill={visual.sediment} opacity="0.75">
                  <circle cx="62" cy="112" r="3" />
                  <circle cx="108" cy="128" r="2.5" />
                  <circle cx="82" cy="145" r="3.5" />
                  <circle cx="120" cy="105" r="2" />
                  <circle cx="55" cy="162" r="3" />
                  {/* Bottom sediment layer */}
                  <path d="M38 184 Q90 178 142 184 L142 186 Q142 199 129 199 L51 199 Q38 199 38 186 Z" />
                </g>
                {/* Bacteria indicators when biological pollution */}
                {visual.bacteria && (
                  <g stroke="#FEF08A" strokeWidth="2" fill="none" opacity="0.9">
                    <ellipse cx="75" cy="115" rx="6" ry="3" transform="rotate(20 75 115)" />
                    <ellipse cx="110" cy="150" rx="5" ry="2.5" transform="rotate(-30 110 150)" />
                    <circle cx="94" cy="100" r="2.5" fill="#FEF08A" />
                  </g>
                )}
                {/* Glass highlight */}
                <line x1="48" y1="56" x2="48" y2="184" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
              </svg>
              <span className="text-xs font-mono text-slate-500 mt-1">
                Sampel {selectedClue.zoneLabel}
              </span>
            </div>

            {/* Observation & Lab Data */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hasil Pengamatan Lapangan</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {selectedClue.location}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                  {selectedClue.observation}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 text-xs">
                <div>
                  <span className="text-slate-500 block">Kekeruhan</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {selectedClue.sampleMetrics.kekeruhan}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Derajat Keasaman (pH)</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {selectedClue.sampleMetrics.ph}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Aroma / Bau</span>
                  <span className="font-semibold text-slate-900">
                    {selectedClue.sampleMetrics.bau}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Temuan Mikro</span>
                  <span className="font-semibold text-slate-900">
                    {selectedClue.sampleMetrics.temuanMikro}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 text-xs text-slate-700 flex items-start gap-2">
                <Microscope className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-slate-900">Dugaan Sumber:</strong>{' '}
                  {selectedClue.sourceCause} ({selectedClue.pollutantCategory})
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Zone (5 cols): Mystery Diagnosis Challenge */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Uji Deduksi Detektif Air
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Selesaikan 3 diagnosis berikut berdasarkan data sampel di samping.
              </p>
            </div>
            <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums">
              {solvedCasesCount}/3 Benar
            </span>
          </div>

          <div className="space-y-5">
            {MYSTERY_CASES.map((mCase, index) => {
              const chosen = answers[mCase.id];
              const isCorrect = chosen === mCase.correctId;

              return (
                <div
                  key={mCase.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3"
                >
                  <p className="text-sm font-medium text-slate-900 leading-snug">
                    <span className="font-bold text-sky-700 mr-1.5">
                      Kasus {index + 1}.
                    </span>
                    {mCase.prompt}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {mCase.options.map((opt) => {
                      const active = chosen === opt.id;
                      const showGood = active && isCorrect;
                      const showBad = active && !isCorrect;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleAnswerCase(mCase.id, opt.id)}
                          className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                            showGood
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                              : showBad
                              ? 'bg-red-50 border-red-400 text-red-800'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {chosen && (
                    <div
                      className={`text-xs leading-relaxed flex items-start gap-2 pt-1 ${
                        isCorrect ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span>
                        {isCorrect ? mCase.feedbackCorrect : mCase.feedbackWrong}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!allInspected && (
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3">
              Catatan: Klik dan periksa seluruh 4 titik sampel sungai (Titik A–D) agar investigasi lengkap.
            </p>
          )}
        </section>
      </div>

      {/* Completion Banner & Bottom Navigation */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Bagian 1 Selesai! Misteri Air Keruh Terpecahkan
                </p>
                <p className="text-xs text-slate-600">
                  Air sungai tercemar lumpur (fisika), sisa deterjen (kimia), dan bakteri (biologi).
                </p>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-600">
              Periksa ke-4 titik sampel dan jawab benar semua kasus untuk menandai bagian ini selesai.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>

          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Lanjut ke Bagian 2</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
