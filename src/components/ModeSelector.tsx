import React from 'react';
import { GameMode, DuelType, AIDifficulty } from '../types';
import { Sparkles, Users, BookMarked, Shuffle, Timer, Swords, Bot, Flame, Trophy, ArrowRight } from 'lucide-react';

interface ModeSelectorProps {
  onSelectMode: (mode: GameMode, options?: { selectedJuz?: number; duelType?: DuelType; aiDifficulty?: AIDifficulty }) => void;
  onOpenJuzSelect: () => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  onSelectMode,
  onOpenJuzSelect
}) => {
  const modes = [
    {
      id: 'santai' as GameMode,
      title: 'Mode 1: Santai',
      subtitle: 'Murojaah Tanpa Tekanan Waktu',
      description: 'Latihan sambung ayat tanpa batas waktu ketat. Cocok untuk menghafal perlahan dan membaca arti.',
      icon: Sparkles,
      color: 'from-emerald-500 to-teal-600',
      badge: 'Santai & Tenang',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    {
      id: 'duel' as GameMode,
      title: 'Mode 2: Duel Tarik Tambang',
      subtitle: '1 vs 1 (Lawan Teman / Lawan AI)',
      description: 'Pertarungan tarik tambang sengit! Jawab cepat & tepat untuk menarik tali ke arahmu. Dilengkapi combo & critical pull.',
      icon: Swords,
      color: 'from-amber-500 to-orange-600',
      badge: 'Kompetitif 1v1',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
    },
    {
      id: 'murojaah' as GameMode,
      title: 'Mode 3: Murojaah per Juz',
      subtitle: 'Pilih Spesifik Juz 20 s.d 30',
      description: 'Fokus murojaah pada satu juz tertentu pilihanmu (Juz 20, 21, 22, ... 30).',
      icon: BookMarked,
      color: 'from-sky-500 to-blue-600',
      badge: 'Fokus Per Juz',
      badgeColor: 'bg-sky-50 text-sky-700 border-sky-200'
    },
    {
      id: 'acak' as GameMode,
      title: 'Mode 4: Acak Juz 20–30',
      subtitle: 'Tantangan Komprehensif',
      description: 'Soal dipilih secara acak dari seluruh kumpulan surah dan ayat Juz 20 sampai 30.',
      icon: Shuffle,
      color: 'from-indigo-500 to-blue-700',
      badge: 'Semua Juz',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200'
    },
    {
      id: 'challenge60' as GameMode,
      title: 'Mode 5: Tantangan 60 Detik',
      subtitle: 'Speed Run Tarik Ayat',
      description: 'Waktu berjalan 60 detik! Dapatkan sebanyak mungkin jawaban benar & tarik tali sejauh mungkin.',
      icon: Timer,
      color: 'from-rose-500 to-red-600',
      badge: 'Time Attack',
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-200'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Hero Welcome Banner */}
      <div className="text-center space-y-3 pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-800 text-xs font-bold shadow-sm">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Sistem Edukasi Interaktif Al-Qur'an</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-emerald-950 tracking-tight">
          Tarik Ayat
        </h1>
        <p className="text-base md:text-lg text-emerald-700 font-semibold max-w-xl mx-auto">
          Murojaah Sambung Ayat Juz 20–30 • Duel Tarik Tambang Edukatif
        </p>
      </div>

      {/* Mode Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {modes.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.id}
              onClick={() => {
                if (m.id === 'murojaah') {
                  onOpenJuzSelect();
                } else if (m.id === 'duel') {
                  onSelectMode('duel', { duelType: 'ai', aiDifficulty: 'santri' });
                } else {
                  onSelectMode(m.id);
                }
              }}
              className="group relative bg-white hover:bg-white/95 border-2 border-emerald-100 hover:border-emerald-500 rounded-3xl p-6 cursor-pointer transition-all duration-200 shadow-xl shadow-emerald-100/60 hover:shadow-2xl hover:shadow-emerald-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border shadow-sm ${m.badgeColor}`}>
                    {m.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-800 group-hover:text-emerald-800 transition-colors">
                    {m.title}
                  </h3>
                  <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1.5 mt-0.5">
                    {m.subtitle}
                  </div>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-emerald-50 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:text-emerald-900">
                <span>Pilih & Mulai Bermain</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-emerald-600" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Highlights Banner */}
      <div className="bg-white rounded-3xl border border-emerald-100 p-5 md:p-6 flex flex-wrap items-center justify-around gap-6 text-center shadow-xl shadow-emerald-100/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-sm">
            <Flame className="w-5 h-5" />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-slate-800">Sistem Combo & Super Combo</div>
            <div className="text-[11px] text-slate-500">Tarikan lebih dahsyat berturut-turut</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-sm">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-slate-800">Tarikan Kilat (&lt;3s)</div>
            <div className="text-[11px] text-slate-500">Critical pull untuk jawaban super cepat</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shadow-sm">
            <BookMarked className="w-5 h-5" />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-slate-800">Koleksi Juz 20 s.d 30</div>
            <div className="text-[11px] text-slate-500">Teks Arab, Latin & Terjemahan Lengkap</div>
          </div>
        </div>
      </div>
    </div>
  );
};

