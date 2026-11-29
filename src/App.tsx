/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { HomeView } from './components/HomeView';
import { Part1Misteri } from './components/Part1Misteri';
import { Part2Lapisan } from './components/Part2Lapisan';
import { Part3Rancang } from './components/Part3Rancang';
import { Part4Kuis } from './components/Part4Kuis';
import { TopBar } from './components/TopBar';
import { MODULE_MENU, ModuleKey, SectionId } from './data/missionData';

const STORAGE_KEY_PROGRESS = 'misi_air_jernih_progress_v1';
const STORAGE_KEY_SCORE = 'misi_air_jernih_quiz_score_v1';

const DEFAULT_PROGRESS: Record<ModuleKey, boolean> = {
  misteri: false,
  lapisan: false,
  rancang: false,
  kuis: false,
};

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('beranda');

  const [completedModules, setCompletedModules] = useState<Record<ModuleKey, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROGRESS);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  const [quizScore, setQuizScore] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SCORE);
      return saved ? Number(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(completedModules));
    } catch {
      // ignore storage errors
    }
  }, [completedModules]);

  useEffect(() => {
    try {
      if (quizScore !== null) {
        localStorage.setItem(STORAGE_KEY_SCORE, String(quizScore));
      } else {
        localStorage.removeItem(STORAGE_KEY_SCORE);
      }
    } catch {
      // ignore storage errors
    }
  }, [quizScore]);

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markComplete = (moduleKey: ModuleKey) => {
    setCompletedModules((prev) => ({ ...prev, [moduleKey]: true }));
  };

  const handleCompleteQuiz = (score: number) => {
    setQuizScore(score);
    markComplete('kuis');
  };

  const handleContinueMission = () => {
    const nextModule = MODULE_MENU.find((m) => !completedModules[m.id])?.id;
    if (nextModule) {
      navigateTo(nextModule);
    } else {
      navigateTo('beranda');
    }
  };

  const handleResetProgress = () => {
    setCompletedModules(DEFAULT_PROGRESS);
    setQuizScore(null);
    navigateTo('beranda');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FB] text-slate-900">
      <TopBar
        activeSection={activeSection}
        completedModules={completedModules}
        onNavigate={navigateTo}
        onContinueMission={handleContinueMission}
      />

      <div className="flex-1">
        {activeSection === 'beranda' && (
          <HomeView
            completedModules={completedModules}
            quizScore={quizScore}
            onSelectSection={navigateTo}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeSection === 'misteri' && (
          <Part1Misteri
            isCompleted={completedModules.misteri}
            onMarkComplete={() => markComplete('misteri')}
            onBackHome={() => navigateTo('beranda')}
            onNextSection={() => navigateTo('lapisan')}
          />
        )}

        {activeSection === 'lapisan' && (
          <Part2Lapisan
            isCompleted={completedModules.lapisan}
            onMarkComplete={() => markComplete('lapisan')}
            onBackHome={() => navigateTo('beranda')}
            onNextSection={() => navigateTo('rancang')}
          />
        )}

        {activeSection === 'rancang' && (
          <Part3Rancang
            isCompleted={completedModules.rancang}
            onMarkComplete={() => markComplete('rancang')}
            onBackHome={() => navigateTo('beranda')}
            onNextSection={() => navigateTo('kuis')}
          />
        )}

        {activeSection === 'kuis' && (
          <Part4Kuis
            isCompleted={completedModules.kuis}
            savedScore={quizScore}
            onCompleteQuiz={handleCompleteQuiz}
            onBackHome={() => navigateTo('beranda')}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Misi Air Jernih · Media Pembelajaran Interaktif STEM IPA SMP Kelas VII</span>
          <span>Topik: Pencemaran Air &amp; Teknologi Penjernihan Sederhana</span>
        </div>
      </footer>
    </div>
  );
}
