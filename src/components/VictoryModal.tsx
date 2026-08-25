import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { PlayerStats, HistoryItem } from '../types';
import { Trophy, Flame, Zap, CheckCircle2, RotateCcw, BookOpen, Home, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface VictoryModalProps {
  winner: PlayerStats | null;
  isDraw?: boolean;
  p1: PlayerStats;
  p2: PlayerStats;
  history: HistoryItem[];
  onPlayAgain: () => void;
  onOpenReview: () => void;
  onBackToMenu: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  winner,
  isDraw,
  p1,
  p2,
  history,
  onPlayAgain,
  onOpenReview,
  onBackToMenu
}) => {
  useEffect(() => {
    // Sound & Confetti trigger
    soundManager.playVictory();
    
    // Multi-shot confetti bursts
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#059669', '#f59e0b', '#0284c7', '#10b981']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#059669', '#f59e0b', '#0284c7', '#10b981']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-xl bg-white border-2 border-emerald-100 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-200 text-center relative overflow-hidden text-slate-800">
        {/* Trophy & Winner Headline */}
        <div className="relative z-10 space-y-2">
          <div className="inline-flex p-4 rounded-3xl bg-amber-50 border border-amber-200 text-amber-500 shadow-md mb-1">
            <Trophy className="w-12 h-12 md:w-16 md:h-16 animate-bounce" />
          </div>

          <div>
            <div className="inline-block px-3.5 py-1 bg-amber-100 border border-amber-300 rounded-full text-amber-900 font-black text-xs uppercase tracking-wider mb-2">
              {isDraw ? 'SERI / PERTANDINGAN SELESAI' : 'BARAKALLAHU FIIKUM! PEMENANG'}
            </div>

            <h2 className="text-2xl md:text-4xl font-black text-emerald-950">
              {isDraw ? 'Pertandingan Berimbang!' : `${winner?.name} Menang!`}
            </h2>
            <p className="text-xs md:text-sm text-slate-600 mt-1 max-w-md mx-auto">
              Alhamdulillah, telah menyelesaikan murojaah sambung ayat Juz 20–30 dengan gemilang.
            </p>
          </div>
        </div>

        {/* Head-to-Head Comparative Stats */}
        <div className="grid grid-cols-2 gap-3.5 bg-sky-50/60 p-4 rounded-2xl border border-sky-100 text-left">
          {/* P1 Stats */}
          <div className="space-y-2 border-r border-sky-200/80 pr-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">👳</span>
              <span className="font-bold text-xs text-blue-800 truncate">{p1.name}</span>
            </div>
            <div className="text-2xl font-black text-blue-600">{p1.score.toLocaleString()} <span className="text-xs text-slate-500 font-normal">Poin</span></div>
            <div className="space-y-1 text-[11px] text-slate-600">
              <div className="flex justify-between">
                <span>Jawaban Benar:</span>
                <strong className="text-blue-700">{p1.correctAnswers}</strong>
              </div>
              <div className="flex justify-between">
                <span>Max Combo:</span>
                <strong className="text-amber-600">{p1.maxCombo}x</strong>
              </div>
              <div className="flex justify-between">
                <span>Tarikan Kilat:</span>
                <strong className="text-blue-700">{p1.criticalPulls}</strong>
              </div>
            </div>
          </div>

          {/* P2 Stats */}
          <div className="space-y-2 pl-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">{p2.isAi ? '🤖' : '🧕'}</span>
              <span className="font-bold text-xs text-emerald-800 truncate">{p2.name}</span>
            </div>
            <div className="text-2xl font-black text-emerald-600">{p2.score.toLocaleString()} <span className="text-xs text-slate-500 font-normal">Poin</span></div>
            <div className="space-y-1 text-[11px] text-slate-600">
              <div className="flex justify-between">
                <span>Jawaban Benar:</span>
                <strong className="text-emerald-700">{p2.correctAnswers}</strong>
              </div>
              <div className="flex justify-between">
                <span>Max Combo:</span>
                <strong className="text-amber-600">{p2.maxCombo}x</strong>
              </div>
              <div className="flex justify-between">
                <span>Tarikan Kilat:</span>
                <strong className="text-emerald-700">{p2.criticalPulls}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <button
            onClick={onPlayAgain}
            className="w-full py-3.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Main Lagi (Rematch)</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onOpenReview}
              className="py-2.5 px-3 rounded-2xl bg-white hover:bg-emerald-50 border border-emerald-100 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span>Review Ayat ({history.length})</span>
            </button>

            <button
              onClick={onBackToMenu}
              className="py-2.5 px-3 rounded-2xl bg-white hover:bg-emerald-50 border border-emerald-100 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Home className="w-4 h-4 text-sky-600" />
              <span>Menu Utama</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

