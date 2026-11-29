import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FlaskConical,
  Layers,
  AlertTriangle,
} from 'lucide-react';
import { FILTER_MATERIALS, FilterMaterial, MaterialId } from '../data/missionData';

interface Part2LapisanProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onBackHome: () => void;
  onNextSection: () => void;
}

export function Part2Lapisan({
  isCompleted,
  onMarkComplete,
  onBackHome,
  onNextSection,
}: Part2LapisanProps) {
  const [selectedId, setSelectedId] = useState<MaterialId>('kerikil');
  const [exploredIds, setExploredIds] = useState<MaterialId[]>(['kerikil']);
  const [checkQ1, setCheckQ1] = useState<string | null>(null);
  const [checkQ2, setCheckQ2] = useState<string | null>(null);
  const [labImgError, setLabImgError] = useState(false);

  const selectedMaterial: FilterMaterial =
    FILTER_MATERIALS.find((m) => m.id === selectedId) ?? FILTER_MATERIALS[0];

  const handleSelectMaterial = (id: MaterialId) => {
    setSelectedId(id);
    if (!exploredIds.includes(id)) {
      setExploredIds((prev) => [...prev, id]);
    }
  };

  const allExplored = exploredIds.length === FILTER_MATERIALS.length;
  const bothChecksCorrect = checkQ1 === 'besar_ke_kecil' && checkQ2 === 'arang';

  useEffect(() => {
    if (allExplored && bothChecksCorrect && !isCompleted) {
      onMarkComplete();
    }
  }, [allExplored, bothChecksCorrect, isCompleted, onMarkComplete]);

  // Pore density visualization calculation
  const poreCount = Math.max(3, selectedMaterial.poreRank * 4);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Bar Bagian 2 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 2 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Eksplorasi Bahan & Prinsip Filtrasi</span>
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
            2. Kenali Lapisan Filter
          </h1>
          <p className="text-sm text-slate-600">
            Klik seluruh 6 bahan penyaring murah untuk mengamati ukuran pori dan fungsinya, lalu jawab 2 pertanyaan cepat.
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
        {/* Left Zone (7 cols): Material Selector + Interactive Pore & Mechanism Visualizer */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">
              Galeri Bahan Penyaring Murah
            </h2>
            <span className="text-xs font-mono font-semibold text-slate-600 tabular-nums">
              {exploredIds.length}/{FILTER_MATERIALS.length} Diperiksa
            </span>
          </div>

          {/* 6 Materials Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {FILTER_MATERIALS.map((mat) => {
              const isSelected = mat.id === selectedId;
              const isExplored = exploredIds.includes(mat.id);

              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => handleSelectMaterial(mat.id)}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-sky-50 border-sky-500 text-slate-900'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="w-4 h-4 rounded-sm border border-slate-300 shrink-0"
                      style={{ backgroundColor: mat.colorHex }}
                      aria-hidden="true"
                    />
                    {isExplored && (
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" aria-label="Sudah diperiksa" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{mat.shortName}</p>
                    <p className="text-xs font-mono text-slate-500 tabular-nums">
                      Rp{mat.cost.toLocaleString('id-ID')}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Material Detailed Card + Interactive SVG Pore Diagram */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* SVG Interactive Pore Cross-Section */}
            <div className="md:col-span-5 flex flex-col items-center">
              <svg
                viewBox="0 0 200 180"
                className="w-full max-w-[200px] h-44 bg-white rounded-xl border border-slate-200"
                role="img"
                aria-label={`Diagram pori ${selectedMaterial.name}`}
              >
                {/* Incoming dirty water */}
                <rect x="0" y="0" width="200" height="44" fill="#926C44" opacity="0.35" />
                <text x="100" y="25" textAnchor="middle" fontSize="10" fontWeight="600" fill="#5C4024">
                  Air Keruh Masuk
                </text>

                {/* Material Layer Band */}
                <rect x="0" y="44" width="200" height="90" fill={selectedMaterial.colorHex} opacity="0.88" />

                {/* Pore Channels representing grain density */}
                {Array.from({ length: poreCount }).map((_, idx) => {
                  const xPos = (200 / (poreCount + 1)) * (idx + 1);
                  const strokeW = Math.max(1.5, 7 - selectedMaterial.poreRank * 1.1);
                  return (
                    <line
                      key={idx}
                      x1={xPos}
                      y1="44"
                      x2={xPos + (idx % 2 === 0 ? 5 : -5)}
                      y2="134"
                      stroke="#38BDF8"
                      strokeWidth={strokeW}
                      strokeDasharray="4 4"
                      opacity="0.7"
                    />
                  );
                })}

                {/* Trapped contaminants iconized */}
                <circle cx="48" cy="52" r="4" fill="#78350F" />
                <circle cx="115" cy="58" r="3.5" fill="#78350F" />
                <circle cx="152" cy="50" r="4.5" fill="#78350F" />

                {/* Outgoing filtered water */}
                <rect x="0" y="134" width="200" height="46" fill="#E0F2FE" />
                <text x="100" y="161" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0369A1">
                  {selectedMaterial.mechanismType}
                </text>
              </svg>
              <span className="text-xs font-mono text-slate-500 mt-2">
                {selectedMaterial.poreSizeLabel}
              </span>
            </div>

            {/* Technical & Conceptual Breakdown */}
            <div className="md:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedMaterial.name}
                </h3>
                <span className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                  Estimasi: Rp{selectedMaterial.cost.toLocaleString('id-ID')}/lapis
                </span>
              </div>

              <p className="text-xs font-semibold text-slate-500">
                Posisi Ideal: <span className="text-slate-900">{selectedMaterial.recommendedPosition}</span>
              </p>

              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedMaterial.mechanism}
              </p>

              <div className="pt-2 border-t border-slate-200 space-y-1.5">
                <p className="text-xs font-bold text-slate-800">Kotoran yang Ditahan:</p>
                <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                  {selectedMaterial.traps.map((trap) => (
                    <li key={trap}>{trap}</li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-slate-600 bg-white border border-slate-200 rounded-lg p-3 leading-relaxed">
                <strong className="text-slate-900">Mengapa penting?</strong> {selectedMaterial.whyItMatters}
              </p>
            </div>
          </div>
        </section>

        {/* Right Zone (5 cols): Lab Reference Photo + Quick Concept Check */}
        <section className="lg:col-span-5 space-y-6">
          {/* Reference Visual */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="aspect-[4/3] bg-slate-100 relative">
              {!labImgError ? (
                <img
                  src="/src/assets/images/clean_water_filtration_lab_1795852500491.jpg"
                  alt="Contoh susunan lapisan filter botol plastik di laboratorium sekolah"
                  referrerPolicy="no-referrer"
                  onError={() => setLabImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100">
                  <FlaskConical className="w-10 h-10 text-sky-600 mb-2" aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-800">
                    Susunan Filter Bertingkat
                  </p>
                </div>
              )}
            </div>
            <div className="p-4 text-xs text-slate-600 leading-relaxed border-t border-slate-200">
              <strong className="text-slate-900">Prinsip Emas Filtrasi:</strong> Susun bahan dari pori terbesar di atas (kerikil) hingga pori terhalus di bawah (kapas). Arang aktif diletakkan di bagian tengah–bawah untuk mengadsorpsi bau.
            </div>
          </div>

          {/* 2-Question Concept Check */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-sky-600" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-900">
                Cek Pemahaman Urutan Lapisan
              </h2>
            </div>

            {/* Q1 */}
            <div className="space-y-2.5">
              <p className="text-sm font-medium text-slate-800">
                1. Agar filter tidak cepat mampet oleh lumpur, bagaimana urutan ukuran pori bahan dari atas ke bawah?
              </p>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setCheckQ1('besar_ke_kecil')}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                    checkQ1 === 'besar_ke_kecil'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-400'
                  }`}
                >
                  Pori besar di atas menuju pori sangat halus di bawah
                </button>
                <button
                  type="button"
                  onClick={() => setCheckQ1('kecil_ke_besar')}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                    checkQ1 === 'kecil_ke_besar'
                      ? 'bg-red-50 border-red-400 text-red-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-400'
                  }`}
                >
                  Pori paling halus (kapas) di paling atas agar langsung jernih
                </button>
              </div>
              {checkQ1 === 'kecil_ke_besar' && (
                <p className="text-xs text-red-700 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Kurang tepat! Jika kapas di atas, lumpur langsung menyumbat aliran air.</span>
                </p>
              )}
              {checkQ1 === 'besar_ke_kecil' && (
                <p className="text-xs text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Benar! Kotoran besar ditahan lebih dulu oleh kerikil.</span>
                </p>
              )}
            </div>

            {/* Q2 */}
            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <p className="text-sm font-medium text-slate-800">
                2. Bahan manakah yang berperan mengadsorpsi bau menyengat dan sisa deterjen?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCheckQ2('kerikil')}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    checkQ2 === 'kerikil'
                      ? 'bg-red-50 border-red-400 text-red-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-400'
                  }`}
                >
                  Kerikil Besar
                </button>
                <button
                  type="button"
                  onClick={() => setCheckQ2('arang')}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    checkQ2 === 'arang'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-400'
                  }`}
                >
                  Arang Aktif / Kayu
                </button>
              </div>
              {checkQ2 === 'kerikil' && (
                <p className="text-xs text-red-700 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Kerikil hanya menyaring kotoran padat besar secara mekanis.</span>
                </p>
              )}
              {checkQ2 === 'arang' && (
                <p className="text-xs text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Tepat! Mikropori arang mengikat molekul bau dan zat kimia.</span>
                </p>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Action Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Bagian 2 Selesai! Kamu Siap Merancang Filter
                </p>
                <p className="text-xs text-slate-600">
                  Seluruh 6 bahan penyaring dan logika urutan lapisan telah dipahami.
                </p>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-600">
              Periksa ke-6 bahan penyaring dan jawab benar 2 pertanyaan di atas untuk menyelesaikan bagian ini.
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
            <span>Lanjut ke Bagian 3</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
