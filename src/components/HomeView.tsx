import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Droplets,
  FlaskConical,
  HelpCircle,
  Layers,
  RotateCcw,
  Search,
} from 'lucide-react';
import { MODULE_MENU, ModuleKey, SectionId } from '../data/missionData';

interface HomeViewProps {
  completedModules: Record<ModuleKey, boolean>;
  quizScore: number | null;
  onSelectSection: (section: SectionId) => void;
  onResetProgress: () => void;
}

const MODULE_ICONS: Record<ModuleKey, typeof Search> = {
  misteri: Search,
  lapisan: Layers,
  rancang: FlaskConical,
  kuis: HelpCircle,
};

export function HomeView({
  completedModules,
  quizScore,
  onSelectSection,
  onResetProgress,
}: HomeViewProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  const completedCount = Object.values(completedModules).filter(Boolean).length;
  const allCompleted = completedCount === 4;

  const nextModule =
    MODULE_MENU.find((m) => !completedModules[m.id])?.id ?? 'misteri';

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Hero Section: Masalah Kontekstual STEM */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>MPI STEM IPA SMP Kelas VII</span>
                <span aria-hidden="true">·</span>
                <span>Materi Pencemaran Air</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-sky-700 font-semibold">
                  {completedCount}/4 Bagian Selesai
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
                Air sungai di belakang sekolah keruh dan berbau. Bisakah kita membuat filter air dari bahan murah?
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                Selamat datang di <strong className="font-semibold text-slate-900">Misi Air Jernih</strong>. Kamu berperan sebagai tim peneliti muda IPA untuk menyelidiki penyebab pencemaran sungai, memahami bahan penyaring di sekitar kita, lalu merancang alat penjernih air berbiaya terjangkau.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onSelectSection(nextModule)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                <span>
                  {completedCount === 0
                    ? 'Mulai Bagian 1: Misteri Air Keruh'
                    : allCompleted
                    ? 'Tinjau Ulang Bagian 1'
                    : `Lanjutkan ke Bagian ${
                        MODULE_MENU.find((m) => m.id === nextModule)?.number
                      }`}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Reset Progres</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200">
            {!heroImgError ? (
              <img
                src="/src/assets/images/real_murky_river_school_1795919220955.jpg"
                alt="Foto nyata sungai keruh di belakang sekolah SMP"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-sky-50 to-slate-100">
                <Droplets className="w-12 h-12 text-sky-600 mb-3" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-800">
                  Lokasi Studi: Sungai Belakang Sekolah
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Air keruh kecokelatan (185 NTU) dan berbau menyengat
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar Strip */}
        <div className="px-6 sm:px-10 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Progres Misi:</span>
            <span className="tabular-nums">
              {completedCount} dari 4 bagian selesai ({Math.round((completedCount / 4) * 100)}%)
            </span>
          </div>
          <div className="w-full sm:w-64 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${(completedCount / 4) * 100}%` }}
            />
          </div>
        </div>
      </section>

      {/* Menu 4 Bagian Beruntun */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Alur Misi 4 Bagian Beruntun
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ikuti tahapan dari nomor 1 sampai 4 secara berurutan. Setiap bagian yang selesai akan ditandai centang hijau.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MODULE_MENU.map((item, idx) => {
            const Icon = MODULE_ICONS[item.id];
            const isDone = completedModules[item.id];
            const isNext = item.id === nextModule && !allCompleted;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`group text-left bg-white rounded-2xl p-6 border transition-all duration-150 flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50/20 hover:border-emerald-400'
                    : isNext
                    ? 'border-sky-300 ring-1 ring-sky-200 hover:border-sky-400'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
                      Bagian {idx + 1}
                    </span>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        <span>Selesai</span>
                      </span>
                    ) : isNext ? (
                      <span className="text-xs font-semibold text-sky-700">
                        Langkah Berikutnya
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Belum selesai</span>
                    )}
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isDone
                          ? 'bg-emerald-100 text-emerald-700'
                          : isNext
                          ? 'bg-sky-100 text-sky-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isDone ? (
                        <Check className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{item.stemFocus}</p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500 tabular-nums">{item.duration}</span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isDone ? 'text-emerald-700' : 'text-sky-700'
                    }`}
                  >
                    <span>{isDone ? 'Buka Lagi' : 'Masuk Bagian'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Penutup Standar & Rangkuman STEM */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {allCompleted
                ? 'Penutup: Misi Air Jernih Selesai!'
                : 'Target Pembelajaran & Penutup Misi'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {allCompleted
                ? 'Selamat! Kamu telah menuntaskan seluruh 4 bagian investigasi, eksplorasi bahan, perancangan filter, dan kuis evaluasi.'
                : 'Selesaikan keempat bagian di atas untuk membuka pencapaian penuh Misi Air Jernih.'}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold tabular-nums shrink-0">
            {allCompleted ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                <span>4/4 Tuntas{quizScore !== null ? ` · Nilai Kuis ${quizScore}` : ''}</span>
              </span>
            ) : (
              <span className="text-slate-500">{completedCount}/4 Bagian Tuntas</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div className="space-y-1.5">
            <p className="font-bold text-slate-900">Sains (Science)</p>
            <p className="text-slate-600 leading-relaxed">
              Mengidentifikasi indikator pencemaran air secara fisika, kimia, dan biologi pada ekosistem sungai.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-bold text-slate-900">Teknologi (Technology)</p>
            <p className="text-slate-600 leading-relaxed">
              Memanfaatkan arang aktif untuk adsorpsi molekul bau dan bahan alam berpori untuk filtrasi bertingkat.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-bold text-slate-900">Rekayasa (Engineering)</p>
            <p className="text-slate-600 leading-relaxed">
              Menyusun urutan lapisan dari pori besar ke pori kecil agar filter tidak tersumbat lumpur.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-bold text-slate-900">Matematika (Mathematics)</p>
            <p className="text-slate-600 leading-relaxed">
              Mengukur penurunan kekeruhan (NTU), nilai pH, serta menghitung efisiensi biaya bahan di bawah Rp10.000.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <strong className="font-semibold text-slate-900">Pesan Penutup:</strong> Filter air sederhana berbahan murah sangat efektif menjernihkan kekeruhan dan mengurangi bau, namun <strong className="font-semibold">air hasil penyaringan tetap harus dimasak hingga mendidih</strong> sebelum diminum agar bakteri mikroskopis mati. Cara terbaik menjaga air bersih adalah tidak membuang sampah dan limbah deterjen ke sungai!
        </div>
      </section>
    </main>
  );
}
