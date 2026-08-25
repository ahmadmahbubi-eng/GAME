import React from 'react';
import { JUZ_LIST } from '../data/quranDataset';
import { ArrowLeft, BookOpen, Sparkles } from 'lucide-react';

interface JuzSelectorProps {
  onSelectJuz: (juz: number) => void;
  onBack: () => void;
}

export const JuzSelector: React.FC<JuzSelectorProps> = ({ onSelectJuz, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-emerald-100 text-slate-700 hover:text-emerald-800 hover:bg-emerald-50 shadow-sm transition cursor-pointer text-xs md:text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-600" />
          <span>Kembali ke Menu</span>
        </button>

        <div className="text-right">
          <h2 className="text-xl md:text-2xl font-black text-emerald-950">Pilih Juz Murojaah</h2>
          <p className="text-xs text-emerald-700 font-semibold">Tersedia Juz 20 sampai Juz 30</p>
        </div>
      </div>

      {/* Juz Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {JUZ_LIST.map((item) => (
          <div
            key={item.juz}
            onClick={() => onSelectJuz(item.juz)}
            className="group relative bg-white hover:bg-emerald-50/40 border-2 border-emerald-100 hover:border-emerald-500 rounded-3xl p-5 cursor-pointer transition-all duration-200 shadow-md shadow-emerald-100/60 hover:shadow-xl hover:shadow-emerald-200 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100/70 border border-emerald-200 flex items-center justify-center text-emerald-900 font-black text-sm group-hover:scale-105 transition-transform shadow-sm">
                {item.juz}
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                {item.totalAyahCount}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 text-base group-hover:text-emerald-900 transition-colors">
                {item.label}
              </h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                Surah: <span className="text-slate-700 font-medium">{item.surahs}</span>
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-emerald-50 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:text-emerald-900">
              <span>Mulai Murojaah</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

