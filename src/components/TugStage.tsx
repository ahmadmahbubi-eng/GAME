import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PlayerStats } from '../types';
import { Zap, Sparkles, Flame, Activity } from 'lucide-react';

interface TugStageProps {
  ropePosition: number; // -50 (P1 win) to +50 (P2 win), 0 is center
  p1: PlayerStats;
  p2: PlayerStats;
  lastPullEvent: {
    player: 'p1' | 'p2';
    amount: number;
    isCritical: boolean;
    combo: number;
    text: string;
  } | null;
  roundPhase: 'question' | 'answered' | 'victory';
}

export const TugStage: React.FC<TugStageProps> = ({
  ropePosition,
  p1,
  p2,
  lastPullEvent,
  roundPhase
}) => {
  // Map rope position (-50 to +50) to percentage (0% to 100%)
  const ropePercent = 50 + ropePosition;
  const p1Advantage = ropePosition < 0;
  const p2Advantage = ropePosition > 0;
  const pullDistance = Math.abs(ropePosition);

  return (
    <div id="tug-stage-container" className="relative w-full rounded-3xl bg-white/90 backdrop-blur-md p-5 md:p-8 border border-emerald-100 shadow-2xl shadow-emerald-200/50 overflow-hidden text-slate-800">
      {/* Sleek Islamic Geometric Watermark */}
      <div className="absolute inset-0 bg-sleek-pattern opacity-[0.03] pointer-events-none" />

      {/* Top Banner: Score & Combo Heads-Up */}
      <div className="relative z-10 grid grid-cols-2 gap-4 md:gap-8 mb-6">
        {/* P1 Stats */}
        <div className={`flex items-center gap-3.5 p-3 rounded-2xl border transition-all duration-300 ${
          p1Advantage 
            ? 'bg-blue-50/90 border-blue-200 shadow-md shadow-blue-100' 
            : 'bg-slate-50/80 border-slate-100'
        }`}>
          <div className="relative shrink-0">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-blue-500 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-blue-100 flex items-center justify-center text-2xl md:text-3xl text-blue-600 font-bold">
                👳
              </div>
            </div>
            {p1.combo >= 2 && (
              <span className="absolute -bottom-1 -right-1 bg-amber-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full flex items-center shadow-lg ring-2 ring-white">
                <Flame className="w-2.5 h-2.5 mr-0.5 fill-white" />
                x{p1.combo}
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm md:text-base text-slate-800 truncate">{p1.name}</span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700">
                P1
              </span>
            </div>
            <div className="text-xl md:text-2xl font-black text-blue-600 tracking-tight">
              {p1.score.toLocaleString()} <span className="text-xs font-semibold text-slate-400">poin</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
              <span>Benar: <strong className="text-blue-600">{p1.correctAnswers}</strong></span>
              <span>•</span>
              <span>Max Combo: <strong className="text-amber-500">{p1.maxCombo}x</strong></span>
            </div>
          </div>
        </div>

        {/* P2 Stats */}
        <div className={`flex items-center gap-3.5 p-3 rounded-2xl border transition-all duration-300 justify-end ${
          p2Advantage 
            ? 'bg-emerald-50/90 border-emerald-200 shadow-md shadow-emerald-100' 
            : 'bg-slate-50/80 border-slate-100'
        }`}>
          <div className="min-w-0 flex-1 text-right">
            <div className="flex items-center justify-between flex-row-reverse">
              <span className="font-bold text-sm md:text-base text-slate-800 truncate">
                {p2.name}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                {p2.isAi ? 'BOT' : 'P2'}
              </span>
            </div>
            <div className="text-xl md:text-2xl font-black text-emerald-600 tracking-tight">
              {p2.score.toLocaleString()} <span className="text-xs font-semibold text-slate-400">poin</span>
            </div>
            <div className="flex items-center justify-end gap-2 text-[11px] text-slate-500 font-medium">
              <span>Max Combo: <strong className="text-amber-500">{p2.maxCombo}x</strong></span>
              <span>•</span>
              <span>Benar: <strong className="text-emerald-600">{p2.correctAnswers}</strong></span>
            </div>
          </div>
          <div className="relative shrink-0">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-emerald-500 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-emerald-100 flex items-center justify-center text-2xl md:text-3xl text-emerald-600 font-bold">
                {p2.isAi ? '🤖' : '🧕'}
              </div>
            </div>
            {p2.combo >= 2 && (
              <span className="absolute -bottom-1 -left-1 bg-amber-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full flex items-center shadow-lg ring-2 ring-white">
                <Flame className="w-2.5 h-2.5 mr-0.5 fill-white" />
                x{p2.combo}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Arena Display: Characters and Rope */}
      <div className="relative h-44 md:h-52 w-full flex items-center justify-between px-3 md:px-10 select-none">
        {/* Win Zones Markers */}
        <div className="absolute left-3 md:left-8 top-3 bottom-3 w-1.5 border-r-2 border-dashed border-blue-400 flex flex-col items-center justify-between py-1 z-0">
          <span className="text-[9px] uppercase tracking-widest text-blue-500 -rotate-90 origin-center whitespace-nowrap font-black">
            Garis Menang P1
          </span>
        </div>
        <div className="absolute right-3 md:right-8 top-3 bottom-3 w-1.5 border-l-2 border-dashed border-emerald-400 flex flex-col items-center justify-between py-1 z-0">
          <span className="text-[9px] uppercase tracking-widest text-emerald-600 rotate-90 origin-center whitespace-nowrap font-black">
            Garis Menang P2
          </span>
        </div>

        {/* Center Neutral Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-1 bg-amber-400/40 rounded-full z-0">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-black text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300 uppercase tracking-wider">
            Tengah
          </div>
        </div>

        {/* Left Character (Player 1) */}
        <motion.div 
          id="character-p1"
          className="relative z-10 flex flex-col items-center"
          animate={{
            x: ropePosition < 0 ? -15 : ropePosition > 0 ? 10 : 0,
            scale: p1.combo >= 3 ? 1.08 : 1,
            rotate: ropePosition < 0 ? -5 : 0
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          {/* Pull Aura for Combo */}
          {p1.combo >= 3 && (
            <motion.div 
              className="absolute -inset-3 rounded-3xl bg-blue-400/30 blur-md -z-10"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            />
          )}

          {/* Character Avatar Box */}
          <div className={`relative p-3.5 rounded-2xl border-2 transition-all ${
            p1Advantage 
              ? 'border-blue-500 bg-blue-50 shadow-xl shadow-blue-200' 
              : 'border-slate-200 bg-white shadow-md'
          }`}>
            <div className="text-4xl md:text-5xl">
              {roundPhase === 'victory' && ropePosition <= -50 ? '🏆' : (p1Advantage ? '💪' : '👳')}
            </div>
            
            {/* Hands Pulling Rope */}
            <div className="absolute -right-2 top-1/2 -translate-y-1/2 bg-amber-600 w-4 h-4 rounded-full border-2 border-white shadow" />
          </div>

          <span className="mt-2 text-xs font-bold text-slate-800">
            {p1.name}
          </span>
          <span className="text-[10px] text-blue-600 font-semibold">
            {p1Advantage ? `+${pullDistance.toFixed(0)}m Tarikan` : 'Posisi Bertahan'}
          </span>
        </motion.div>

        {/* Central Rope Area */}
        <div className="relative flex-1 mx-6 h-12 flex items-center justify-center z-10">
          {/* Stone Track Background */}
          <div className="absolute w-full h-3 bg-stone-200 rounded-full shadow-inner" />

          {/* Gradient Power Track */}
          <div 
            className="absolute h-3 bg-gradient-to-r from-blue-400 via-amber-400 to-emerald-400 rounded-full shadow-sm"
            style={{
              left: `${Math.max(10, ropePercent - 30)}%`,
              right: `${Math.max(10, 100 - (ropePercent + 30))}%`
            }}
          />

          {/* Realistic Rope */}
          <div className="relative w-full h-5 rope-texture rounded-full shadow-md border-y border-amber-900/30 overflow-visible">
            {/* Center Diamond / Rhombus Marker */}
            <motion.div 
              id="rope-center-marker"
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
              style={{ left: `${ropePercent}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-amber-500 rounded-xl rotate-45 border-4 border-white shadow-xl flex items-center justify-center">
                <Activity className="-rotate-45 text-white w-5 h-5 md:w-6 md:h-6" strokeWidth={3} />
              </div>
            </motion.div>
          </div>

          {/* Dynamic Floating Event Pill (e.g. Critical Pull / Combo Alert) */}
          <AnimatePresence>
            {lastPullEvent && (
              <motion.div
                key={lastPullEvent.player + lastPullEvent.combo + Date.now()}
                initial={{ opacity: 0, y: 15, scale: 0.8 }}
                animate={{ opacity: 1, y: -35, scale: 1.05 }}
                exit={{ opacity: 0, y: -50, scale: 0.7 }}
                className={`absolute left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-black shadow-2xl flex items-center gap-1.5 whitespace-nowrap z-30 border-2 border-white ${
                  lastPullEvent.player === 'p1'
                    ? 'bg-blue-600 text-white shadow-blue-300/60'
                    : 'bg-emerald-600 text-white shadow-emerald-300/60'
                }`}
              >
                {lastPullEvent.isCritical ? (
                  <>
                    <Zap className="w-3.5 h-3.5 fill-amber-300 text-amber-300 animate-bounce" />
                    <span>⚡ TARIKAN KILAT (+{lastPullEvent.amount}m)!</span>
                  </>
                ) : lastPullEvent.combo >= 5 ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    <span>💥 SUPER COMBO (+{lastPullEvent.amount}m)!</span>
                  </>
                ) : lastPullEvent.combo >= 2 ? (
                  <>
                    <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    <span>🔥 COMBO x{lastPullEvent.combo} (+{lastPullEvent.amount}m)!</span>
                  </>
                ) : (
                  <span>TARIKAN +{lastPullEvent.amount}m</span>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Character (Player 2 / AI) */}
        <motion.div 
          id="character-p2"
          className="relative z-10 flex flex-col items-center"
          animate={{
            x: ropePosition > 0 ? 15 : ropePosition < 0 ? -10 : 0,
            scale: p2.combo >= 3 ? 1.08 : 1,
            rotate: ropePosition > 0 ? 5 : 0
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
          {/* Pull Aura for Combo */}
          {p2.combo >= 3 && (
            <motion.div 
              className="absolute -inset-3 rounded-3xl bg-emerald-400/30 blur-md -z-10"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            />
          )}

          {/* Character Avatar Box */}
          <div className={`relative p-3.5 rounded-2xl border-2 transition-all ${
            p2Advantage 
              ? 'border-emerald-500 bg-emerald-50 shadow-xl shadow-emerald-200' 
              : 'border-slate-200 bg-white shadow-md'
          }`}>
            <div className="text-4xl md:text-5xl">
              {roundPhase === 'victory' && ropePosition >= 50 ? '🏆' : (p2Advantage ? '💪' : (p2.isAi ? '🤖' : '🧕'))}
            </div>

            {/* Hands Pulling Rope */}
            <div className="absolute -left-2 top-1/2 -translate-y-1/2 bg-amber-600 w-4 h-4 rounded-full border-2 border-white shadow" />
          </div>

          <span className="mt-2 text-xs font-bold text-slate-800">
            {p2.name}
          </span>
          <span className="text-[10px] text-emerald-600 font-semibold">
            {p2Advantage ? `+${pullDistance.toFixed(0)}m Tarikan` : 'Posisi Bertahan'}
          </span>
        </motion.div>
      </div>

      {/* Bottom Sub-Tug Meter / Progress Bar */}
      <div className="relative mt-3 w-full">
        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex border border-slate-200">
          {/* P1 Territory */}
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-300"
            style={{ width: `${Math.max(0, 50 - ropePosition)}%` }}
          />
          {/* P2 Territory */}
          <div 
            className="h-full bg-gradient-to-l from-emerald-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${Math.max(0, 50 + ropePosition)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

