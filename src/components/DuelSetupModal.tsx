import React, { useState } from 'react';
import { DuelType, AIDifficulty } from '../types';
import { Users, Bot, Swords, Sparkles, Check, ArrowRight, X } from 'lucide-react';

interface DuelSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartDuel: (p1Name: string, p2Name: string, duelType: DuelType, aiDifficulty: AIDifficulty) => void;
}

export const DuelSetupModal: React.FC<DuelSetupModalProps> = ({
  isOpen,
  onClose,
  onStartDuel
}) => {
  const [duelType, setDuelType] = useState<DuelType>('ai');
  const [p1Name, setP1Name] = useState('Santri Hijau');
  const [p2Name, setP2Name] = useState('Hafidz Biru');
  const [aiDifficulty, setAiDifficulty] = useState<AIDifficulty>('santri');

  if (!isOpen) return null;

  const handleStart = () => {
    onStartDuel(
      p1Name.trim() || 'Pemain 1',
      duelType === 'ai' ? `AI (${aiDifficulty === 'hafidz' ? 'Ustadz' : aiDifficulty === 'santri' ? 'Santri' : 'Pemula'})` : (p2Name.trim() || 'Pemain 2'),
      duelType,
      aiDifficulty
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white border-2 border-emerald-100 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-200 text-slate-800 relative">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 pb-4 border-b border-emerald-50">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-sm">
            <Swords className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">Pengaturan Mode Duel</h2>
            <p className="text-xs text-slate-500">Pilih lawan tanding tarik tambang sambung ayat</p>
          </div>
        </div>

        {/* Duel Type Selector */}
        <div className="grid grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => setDuelType('ai')}
            className={`p-4 rounded-2xl border-2 flex flex-col items-center text-center gap-2 transition cursor-pointer ${
              duelType === 'ai'
                ? 'border-amber-500 bg-amber-50/80 text-amber-950 shadow-md shadow-amber-100'
                : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-300'
            }`}
          >
            <Bot className="w-7 h-7 text-amber-600" />
            <div>
              <div className="text-xs font-bold text-slate-800">Lawan AI Bot</div>
              <div className="text-[10px] text-slate-500">Tanding solo vs kecerdasan buatan</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setDuelType('pvp')}
            className={`p-4 rounded-2xl border-2 flex flex-col items-center text-center gap-2 transition cursor-pointer ${
              duelType === 'pvp'
                ? 'border-blue-500 bg-blue-50/80 text-blue-950 shadow-md shadow-blue-100'
                : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-300'
            }`}
          >
            <Users className="w-7 h-7 text-blue-600" />
            <div>
              <div className="text-xs font-bold text-slate-800">2 Pemain (1 Layar)</div>
              <div className="text-[10px] text-slate-500">Duel bersama teman bergantian</div>
            </div>
          </button>
        </div>

        {/* Player Names Input */}
        <div className="space-y-4 bg-sky-50/50 p-4 rounded-2xl border border-sky-100">
          <div>
            <label className="text-xs font-bold text-blue-800 block mb-1.5">
              Nama Pemain 1 (Sisi Kiri - Tim Biru)
            </label>
            <input
              type="text"
              value={p1Name}
              onChange={(e) => setP1Name(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
              placeholder="Contoh: Ahmad"
            />
          </div>

          {duelType === 'pvp' ? (
            <div>
              <label className="text-xs font-bold text-emerald-800 block mb-1.5">
                Nama Pemain 2 (Sisi Kanan - Tim Hijau)
              </label>
              <input
                type="text"
                value={p2Name}
                onChange={(e) => setP2Name(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 shadow-sm"
                placeholder="Contoh: Fatimah"
              />
            </div>
          ) : (
            <div>
              <label className="text-xs font-bold text-amber-800 block mb-1.5">
                Tingkat Kemahiran Lawan AI
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'pemula', label: 'Pemula', desc: 'Akurasi 60%' },
                  { id: 'santri', label: 'Santri', desc: 'Akurasi 80%' },
                  { id: 'hafidz', label: 'Hafidz', desc: 'Akurasi 95%' }
                ].map((diff) => (
                  <button
                    key={diff.id}
                    type="button"
                    onClick={() => setAiDifficulty(diff.id as AIDifficulty)}
                    className={`p-2.5 rounded-xl border-2 text-center transition cursor-pointer ${
                      aiDifficulty === diff.id
                        ? 'border-amber-500 bg-amber-100/70 text-amber-900 font-bold shadow-sm'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-bold">{diff.label}</div>
                    <div className="text-[10px] text-slate-500">{diff.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleStart}
            className="px-6 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs flex items-center gap-2 shadow-lg shadow-emerald-200 transition cursor-pointer"
          >
            <span>Mulai Duel Tarik Tambang</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

