import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Droplets,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import {
  evaluateFilterDesign,
  FILTER_MATERIALS,
  MaterialId,
  SimulationResult,
} from '../data/missionData';

interface Part3RancangProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onBackHome: () => void;
  onNextSection: () => void;
}

export function Part3Rancang({
  isCompleted,
  onMarkComplete,
  onBackHome,
  onNextSection,
}: Part3RancangProps) {
  const [layers, setLayers] = useState<MaterialId[]>(['kerikil', 'pasir_kasar']);
  const [isSimulating, setIsSimulating] = useState(false);
  const [testedResult, setTestedResult] = useState<SimulationResult | null>(null);

  const currentCost = layers.reduce((sum, id) => {
    const mat = FILTER_MATERIALS.find((m) => m.id === id);
    return sum + (mat ? mat.cost : 0);
  }, 0);

  const handleAddLayer = (id: MaterialId) => {
    if (layers.length >= 6 || isSimulating) return;
    setLayers((prev) => [...prev, id]);
    setTestedResult(null);
  };

  const handleMoveLayer = (index: number, direction: 'up' | 'down') => {
    if (isSimulating) return;
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= layers.length) return;
    const updated = [...layers];
    [updated[index], updated[targetIdx]] = [updated[targetIdx], updated[index]];
    setLayers(updated);
    setTestedResult(null);
  };

  const handleRemoveLayer = (index: number) => {
    if (isSimulating) return;
    setLayers((prev) => prev.filter((_, idx) => idx !== index));
    setTestedResult(null);
  };

  const handleLoadPreset = (preset: MaterialId[]) => {
    if (isSimulating) return;
    setLayers(preset);
    setTestedResult(null);
  };

  const handleRunSimulation = () => {
    if (layers.length === 0 || isSimulating) return;
    setIsSimulating(true);
    setTestedResult(null);

    window.setTimeout(() => {
      const result = evaluateFilterDesign(layers);
      setTestedResult(result);
      setIsSimulating(false);
      if (result.passedAllTargets && !isCompleted) {
        onMarkComplete();
      }
    }, 1300);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Bar Bagian 3 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 3 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Laboratorium Rekayasa STEM</span>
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
            3. Rancang Filtermu
          </h1>
          <p className="text-sm text-slate-600">
            Susun lapisan bahan di dalam botol dari atas ke bawah, lalu tuangkan air sungai keruh untuk menguji kejernihan, bau, pH, dan biaya.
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

      {/* Main 3-Column Engineering Lab Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone (4 cols): Materials Palette & Presets */}
        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              1. Pilih Bahan (Maks. 6 Lapis)
            </h2>
            <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
              {layers.length}/6
            </span>
          </div>

          <div className="space-y-2.5">
            {FILTER_MATERIALS.map((mat) => (
              <button
                key={mat.id}
                type="button"
                disabled={layers.length >= 6 || isSimulating}
                onClick={() => handleAddLayer(mat.id)}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50/60 hover:border-sky-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-left flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-5 h-5 rounded border border-slate-300 shrink-0"
                    style={{ backgroundColor: mat.colorHex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {mat.shortName}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {mat.poreSizeLabel}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums">
                    Rp{mat.cost.toLocaleString('id-ID')}
                  </span>
                  <Plus className="w-4 h-4 text-sky-600" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>

          {/* Quick Experiment Presets */}
          <div className="pt-4 border-t border-slate-200 space-y-2">
            <p className="text-xs font-bold text-slate-700">Uji Coba Cepat:</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={isSimulating}
                onClick={() => handleLoadPreset(['kapas', 'arang', 'pasir_halus', 'kerikil'])}
                className="px-3 py-1.5 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 rounded-lg transition-colors cursor-pointer"
              >
                Coba Urutan Terbalik
              </button>
              <button
                type="button"
                disabled={isSimulating}
                onClick={() => handleLoadPreset(['kerikil', 'ijuk', 'pasir_halus', 'arang', 'kapas'])}
                className="px-3 py-1.5 text-xs font-medium text-sky-800 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer"
              >
                Contoh Bertingkat Ideal
              </button>
              <button
                type="button"
                disabled={isSimulating}
                onClick={() => handleLoadPreset([])}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Kosongkan</span>
              </button>
            </div>
          </div>
        </section>

        {/* Center Zone (4 cols): Interactive Bottle Column + Pour Simulation */}
        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              2. Susunan Tabung Botol
            </h2>
            <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums">
              Biaya: Rp{currentCost.toLocaleString('id-ID')}
            </span>
          </div>

          {/* Interactive Bottle & Beaker Visualization */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center">
            {/* Top Dirty Water Reservoir */}
            <div className="w-full max-w-[260px] flex items-center justify-between text-xs text-slate-600 mb-1.5 px-1">
              <span className="font-semibold">Air Sungai Masuk</span>
              <span className="font-mono tabular-nums text-amber-800">185 NTU</span>
            </div>

            <div className="w-full max-w-[260px] h-10 rounded-t-2xl border-x-2 border-t-2 border-slate-400 bg-[#8C6D46]/80 flex items-center justify-center relative overflow-hidden">
              <span className="text-xs font-semibold text-white">
                {isSimulating ? 'Mengalirkan air keruh...' : 'Siap dituang'}
              </span>
            </div>

            {/* Bottle Layers Stack (Top to Bottom) */}
            <div className="w-full max-w-[260px] min-h-[240px] border-x-2 border-b-2 border-slate-400 rounded-b-3xl bg-white p-2 flex flex-col justify-end gap-1.5 relative">
              {layers.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4 text-xs text-slate-400">
                  <Droplets className="w-6 h-6 mb-1.5 text-slate-300" aria-hidden="true" />
                  <span>Tambahkan bahan dari panel kiri untuk mengisi botol.</span>
                </div>
              ) : (
                layers.map((matId, idx) => {
                  const mat = FILTER_MATERIALS.find((m) => m.id === matId)!;
                  const diag = testedResult?.layerDiagnostics[idx];

                  return (
                    <div
                      key={`${matId}-${idx}`}
                      className={`rounded-lg border px-2.5 py-2 flex items-center justify-between gap-2 transition-colors ${
                        diag?.status === 'clogged'
                          ? 'border-red-500 ring-1 ring-red-300'
                          : diag?.status === 'warning'
                          ? 'border-amber-400'
                          : 'border-slate-300'
                      }`}
                      style={{
                        backgroundColor:
                          mat.id === 'arang'
                            ? '#1E293B'
                            : mat.id === 'ijuk'
                            ? '#574232'
                            : mat.colorHex,
                        color: mat.id === 'arang' || mat.id === 'ijuk' ? '#FFFFFF' : '#0F172A',
                      }}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">
                          {idx + 1}. {mat.shortName}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMoveLayer(idx, 'up')}
                          disabled={idx === 0 || isSimulating}
                          aria-label={`Geser ${mat.shortName} ke atas`}
                          className="p-1 rounded bg-white/80 text-slate-800 hover:bg-white disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveLayer(idx, 'down')}
                          disabled={idx === layers.length - 1 || isSimulating}
                          aria-label={`Geser ${mat.shortName} ke bawah`}
                          className="p-1 rounded bg-white/80 text-slate-800 hover:bg-white disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveLayer(idx)}
                          disabled={isSimulating}
                          aria-label={`Hapus ${mat.shortName}`}
                          className="p-1 rounded bg-white/80 text-red-700 hover:bg-white cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottle Cap Funnel & Dripping Zone */}
            <div className="w-12 h-4 bg-sky-600 rounded-b-md border-x-2 border-b-2 border-slate-400" />

            <div className="h-9 flex items-center justify-center relative">
              {isSimulating && (
                <div className="flex gap-2">
                  <span className="w-2 h-3 rounded-full bg-sky-500 animate-water-drop" />
                </div>
              )}
              {!isSimulating && testedResult?.flowStatus === 'Tersumbat (Mampet)' && (
                <span className="text-xs font-bold text-red-600">
                  Mampet (Tidak Menetes)
                </span>
              )}
            </div>

            {/* Output Glass Beaker */}
            <div className="w-36 h-20 border-x-2 border-b-2 border-slate-400 rounded-b-xl bg-white relative overflow-hidden flex items-end justify-center">
              <div
                className="w-full transition-all duration-500 flex items-center justify-center"
                style={{
                  height: isSimulating
                    ? '35%'
                    : testedResult
                    ? testedResult.flowStatus === 'Tersumbat (Mampet)'
                      ? '10%'
                      : '78%'
                    : '0%',
                  backgroundColor: testedResult
                    ? testedResult.waterColorHex
                    : '#BAE6FD',
                }}
              >
                {testedResult && testedResult.flowStatus !== 'Tersumbat (Mampet)' && (
                  <span className="text-xs font-bold text-slate-900 px-2 text-center">
                    {testedResult.clarityGrade}
                  </span>
                )}
              </div>
              {!testedResult && !isSimulating && (
                <span className="text-xs text-slate-400 pb-6">Gelas Penampung</span>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={layers.length === 0 || isSimulating}
            onClick={handleRunSimulation}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-xl transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isSimulating ? 'Menyaring Air Sungai...' : 'Tuang Air Keruh & Uji Filter'}
            </span>
          </button>
        </section>

        {/* Right Zone (4 cols): Telemetry Readouts & Target Checklist */}
        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
          <h2 className="text-base font-bold text-slate-900">
            3. Hasil Uji Kualitas & Target Misi
          </h2>

          {/* Target Checklist */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 text-xs">
            <p className="font-bold text-slate-800">Syarat Lulus Uji Rekayasa:</p>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Kekeruhan Akhir</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                Target &le; 15 NTU
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Penurunan Bau</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                Target &ge; 80%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">pH Air Keluaran</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                Target 6,5 – 7,5
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Anggaran Bahan</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                Target &le; Rp10.000
              </span>
            </div>
          </div>

          {testedResult ? (
            <div className="space-y-4">
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                  <span className="text-xs text-slate-500 block">Kekeruhan</span>
                  <span
                    className={`text-lg font-mono font-bold tabular-nums ${
                      testedResult.turbidityNTU <= 15
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {testedResult.turbidityNTU} NTU
                  </span>
                </div>

                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                  <span className="text-xs text-slate-500 block">Bau Hilang</span>
                  <span
                    className={`text-lg font-mono font-bold tabular-nums ${
                      testedResult.odorReductionPct >= 80
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {testedResult.odorReductionPct}%
                  </span>
                </div>

                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                  <span className="text-xs text-slate-500 block">pH Air</span>
                  <span
                    className={`text-lg font-mono font-bold tabular-nums ${
                      testedResult.phLevel >= 6.5 && testedResult.phLevel <= 7.5
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {testedResult.phLevel}
                  </span>
                </div>

                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                  <span className="text-xs text-slate-500 block">Aliran & Biaya</span>
                  <span
                    className={`text-sm font-bold block ${
                      testedResult.flowStatus === 'Lancar'
                        ? 'text-emerald-700'
                        : 'text-red-700'
                    }`}
                  >
                    {testedResult.flowStatus}
                  </span>
                  <span className="text-xs font-mono text-slate-600 tabular-nums">
                    Rp{testedResult.totalCost.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {/* Engineering Feedback Panel */}
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  testedResult.passedAllTargets
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-amber-50 border-amber-300'
                }`}
              >
                <div className="flex items-start gap-2">
                  {testedResult.passedAllTargets ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <h3 className="text-sm font-bold text-slate-900">
                    {testedResult.feedbackTitle}
                  </h3>
                </div>

                <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
                  {testedResult.feedbackMessages.map((msg, i) => (
                    <li key={i}>{msg}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 leading-relaxed">
              Susun minimal 3 lapisan bahan pada tabung botol di tengah, lalu klik{' '}
              <strong className="text-slate-800">Tuang Air Keruh &amp; Uji Filter</strong> untuk melihat hasil analisis laboratorium.
            </div>
          )}
        </section>
      </div>

      {/* Bottom Navigation & Completion Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Bagian 3 Selesai! Rancangan Filtermu Berhasil
                </p>
                <p className="text-xs text-slate-600">
                  Kamu telah berhasil membuat desain filter air murah yang jernih dan bebas bau.
                </p>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-600">
              Uji rancangan filter hingga memenuhi semua target (jernih &le; 15 NTU, bau hilang &ge; 80%, biaya &le; Rp10.000) untuk menandai bagian ini selesai.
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
            <span>Lanjut ke Bagian 4</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
