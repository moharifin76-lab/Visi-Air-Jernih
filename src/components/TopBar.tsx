import { Check, Droplets } from 'lucide-react';
import { MODULE_MENU, ModuleKey, SectionId } from '../data/missionData';

interface TopBarProps {
  activeSection: SectionId;
  completedModules: Record<ModuleKey, boolean>;
  onNavigate: (section: SectionId) => void;
  onContinueMission: () => void;
}

export function TopBar({
  activeSection,
  completedModules,
  onNavigate,
  onContinueMission,
}: TopBarProps) {
  const completedCount = Object.values(completedModules).filter(Boolean).length;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="flex items-center gap-2.5 text-left text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-md px-1 py-0.5"
        >
          <Droplets className="w-5 h-5 text-sky-600 shrink-0" aria-hidden="true" />
          <span>Misi Air Jernih</span>
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeSection === 'beranda'
                ? 'border-sky-600 text-slate-900 font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Beranda
          </button>

          {MODULE_MENU.map((item) => {
            const isDone = completedModules[item.id];
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-sky-600 text-slate-900 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <span>
                  {Number(item.number)}. {item.title.split(' ')[0]}
                </span>
                {isDone && (
                  <Check
                    className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onContinueMission}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
          >
            {completedCount === 4
              ? 'Lihat Ringkasan'
              : completedCount === 0
              ? 'Mulai Misi'
              : 'Lanjutkan Misi'}
          </button>
        </div>
      </div>
    </header>
  );
}
