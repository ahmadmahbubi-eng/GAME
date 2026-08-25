import React from 'react';
import { Volume2, VolumeX, HelpCircle, RotateCcw, Home, Sparkles, BookOpen } from 'lucide-react';
import { GameMode } from '../types';

interface NavbarProps {
  currentMode: GameMode | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenHowToPlay: () => void;
  onBackToHome: () => void;
  onRestartCurrentGame: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentMode,
  soundEnabled,
  onToggleSound,
  onOpenHowToPlay,
  onBackToHome,
  onRestartCurrentGame
}) => {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b-2 border-emerald-100 sticky top-0 z-40 px-4 md:px-8 py-3 shadow-sm">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <div 
          onClick={onBackToHome}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="bg-emerald-600 text-white p-2 md:p-2.5 rounded-xl shadow-lg shadow-emerald-200 group-hover:scale-105 transition-transform flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-lg md:text-xl text-emerald-900 leading-tight flex items-center gap-2">
              <span>Tarik Ayat</span>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                Juz 20–30
              </span>
            </div>
            <div className="text-xs font-semibold text-emerald-600 uppercase tracking-widest">
              Duel Murojaah Al-Qur'an
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 md:gap-3">
          {currentMode && (
            <>
              <button
                onClick={onRestartCurrentGame}
                className="p-2 md:px-3 md:py-2 rounded-xl bg-white hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border border-emerald-100 shadow-sm transition flex items-center gap-1.5 text-xs font-bold"
                title="Mulai Ulang Ronde"
              >
                <RotateCcw className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">Ulang</span>
              </button>

              <button
                onClick={onBackToHome}
                className="p-2 md:px-3 md:py-2 rounded-xl bg-white hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border border-emerald-100 shadow-sm transition flex items-center gap-1.5 text-xs font-bold"
                title="Kembali ke Menu Utama"
              >
                <Home className="w-4 h-4 text-sky-600" />
                <span className="hidden sm:inline">Menu</span>
              </button>
            </>
          )}

          <button
            onClick={onToggleSound}
            className={`p-2 rounded-xl border transition shadow-sm ${
              soundEnabled 
                ? 'bg-white hover:bg-emerald-50 text-emerald-700 border-emerald-100' 
                : 'bg-slate-100 text-slate-400 border-slate-200'
            }`}
            title={soundEnabled ? 'Matikan Suara SFX' : 'Nyalakan Suara SFX'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenHowToPlay}
            className="px-3 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white shadow-md transition flex items-center gap-1.5 text-xs font-bold"
            title="Cara Bermain"
          >
            <HelpCircle className="w-4 h-4 text-emerald-300" />
            <span className="hidden sm:inline">Bantuan</span>
          </button>
        </div>
      </div>
    </header>
  );
};

