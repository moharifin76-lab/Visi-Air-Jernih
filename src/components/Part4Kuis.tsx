import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/missionData';

interface Part4KuisProps {
  isCompleted: boolean;
  savedScore: number | null;
  onCompleteQuiz: (score: number) => void;
  onBackHome: () => void;
}

export function Part4Kuis({
  isCompleted,
  savedScore,
  onCompleteQuiz,
  onBackHome,
}: Part4KuisProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasChosenCurrent = chosenOption !== undefined;

  const handleSelectOption = (optionIdx: number) => {
    if (hasChosenCurrent) return; // lock after selecting so feedback is read
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const handleNextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const correctCount = QUIZ_QUESTIONS.filter(
        (q) => selectedAnswers[q.id] === q.correctIndex
      ).length;
      const finalScore = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
      setIsSubmitted(true);
      onCompleteQuiz(finalScore);
    }
  };

  const handleRetryQuiz = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsSubmitted(false);
  };

  const correctTotal = QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const computedScore = Math.round((correctTotal / QUIZ_QUESTIONS.length) * 100);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Bar Bagian 4 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 4 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Evaluasi &amp; Penutup Misi</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Selesai{savedScore !== null ? ` · Skor ${savedScore}` : ''}</span>
                </span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            4. Kuis Air Jernih
          </h1>
          <p className="text-sm text-slate-600">
            Jawab 8 soal evaluasi berikut untuk menuntaskan seluruh Misi Air Jernih.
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

      {!isSubmitted ? (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>{currentQuestion.topicTag}</span>
              <span className="font-mono font-semibold text-slate-700 tabular-nums">
                Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-600 transition-all duration-300"
                style={{
                  width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Question Text */}
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>

          {/* Answer Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = chosenOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let buttonStyle =
                'bg-slate-50 border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
              if (hasChosenCurrent) {
                if (isCorrectOption) {
                  buttonStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                } else if (isSelected && !isCorrectOption) {
                  buttonStyle = 'bg-red-50 border-red-400 text-red-900';
                } else {
                  buttonStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasChosenCurrent}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-4 rounded-xl border text-left text-sm font-medium transition-colors flex items-center justify-between gap-4 ${
                    hasChosenCurrent ? 'cursor-default' : 'cursor-pointer'
                  } ${buttonStyle}`}
                >
                  <span>
                    <span className="font-mono font-bold mr-2.5">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {option}
                  </span>

                  {hasChosenCurrent && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                  )}
                  {hasChosenCurrent && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation & Next Button */}
          {hasChosenCurrent && (
            <div className="space-y-4 pt-2">
              <div
                className={`p-4 rounded-xl border text-sm leading-relaxed ${
                  chosenOption === currentQuestion.correctIndex
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <p className="font-bold mb-1">
                  {chosenOption === currentQuestion.correctIndex
                    ? 'Jawaban Benar!'
                    : 'Kurang Tepat — Mari Pelajari Penjelasannya:'}
                </p>
                <p>{currentQuestion.explanation}</p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer"
                >
                  <span>
                    {currentIndex < QUIZ_QUESTIONS.length - 1
                      ? 'Soal Berikutnya'
                      : 'Selesaikan Kuis & Lihat Penutup'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        /* Score Summary & Penutup Standar */
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Kuis Air Jernih Selesai!
                  </h2>
                  <p className="text-sm text-slate-600">
                    Bagian 4 telah ditandai centang selesai.
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs text-slate-500 block">Skor Akhir Kamu</span>
                <span className="text-3xl font-mono font-extrabold text-emerald-700 tabular-nums">
                  {computedScore} / 100
                </span>
                <span className="text-xs text-slate-500 block tabular-nums">
                  ({correctTotal} dari {QUIZ_QUESTIONS.length} soal benar)
                </span>
              </div>
            </div>

            {/* Penutup Standar */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">
                Penutup Misi: Kesimpulan &amp; Aksi Nyata
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <p className="font-bold text-slate-900">1. Mengenali Pencemaran</p>
                  <p className="text-slate-600 leading-relaxed">
                    Kekeruhan, bau busuk, perubahan pH, dan adanya bakteri adalah tanda sungai tercemar secara fisika, kimia, dan biologi.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <p className="font-bold text-slate-900">2. Filter Bahan Murah</p>
                  <p className="text-slate-600 leading-relaxed">
                    Kombinasi kerikil, ijuk, pasir, arang aktif, dan kapas dari atas ke bawah mampu menjernihkan air dan menyerap bau dengan biaya hemat.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <p className="font-bold text-slate-900">3. Langkah Keamanan &amp; Jaga Sungai</p>
                  <p className="text-slate-600 leading-relaxed">
                    Air hasil filtrasi tetap harus dimasak hingga mendidih sebelum diminum. Mari jaga sungai sekolah bebas sampah dan limbah!
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handleRetryQuiz}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ulangi Kuis</span>
              </button>

              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
