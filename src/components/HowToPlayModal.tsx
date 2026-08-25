import React from 'react';
import { X, Flame, Zap, Trophy, BookOpen, Clock, Swords } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white border-2 border-emerald-100 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-200 text-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-emerald-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-sm">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Cara Bermain Tarik Ayat</h2>
              <p className="text-xs text-slate-500">Panduan aturan, sistem combo, dan tarikan kilat</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Rules List */}
        <div className="space-y-3.5 text-xs text-slate-600">
          <div className="flex items-start gap-3 bg-sky-50/50 p-4 rounded-2xl border border-sky-100">
            <Swords className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-emerald-900 block text-xs mb-0.5 font-bold">Konsep Tarik Tambang:</strong>
              Pemain saling adu cepat dan tepat menyambung potongan ayat Al-Qur'an (Juz 20–30). Setiap jawaban benar menarik tali ke arah pemain.
            </div>
          </div>

          <div className="flex items-start gap-3 bg-amber-50/50 p-4 rounded-2xl border border-amber-100">
            <Flame className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-amber-900 block text-xs mb-0.5 font-bold">Sistem Combo Berturut-turut:</strong>
              <ul className="list-disc list-inside space-y-0.5 text-slate-600 mt-1">
                <li><span className="text-amber-700 font-bold">2 Benar:</span> Combo x2 (Tarikan +15m)</li>
                <li><span className="text-amber-700 font-bold">3 Benar:</span> Combo x3 (Tarikan +20m)</li>
                <li><span className="text-amber-700 font-bold">5 Benar:</span> <strong className="text-rose-600 font-black">SUPER COMBO!</strong> (Tarikan +30m)</li>
              </ul>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
            <Zap className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-blue-900 block text-xs mb-0.5 font-bold">⚡ Tarikan Kilat (Critical Pull):</strong>
              Menjawab benar dalam waktu kurang dari <span className="text-amber-700 font-bold">3 detik</span> memberikan bonus kekuatan tarikan ekstra dan poin tambahan!
            </div>
          </div>

          <div className="flex items-start gap-3 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
            <Trophy className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-emerald-900 block text-xs mb-0.5 font-bold">Syarat Kemenangan:</strong>
              Pemain yang berhasil menarik penanda tali melewati garis batas kemenangan dinobatkan sebagai Pemenang!
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-emerald-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition cursor-pointer"
          >
            Siap Bermain!
          </button>
        </div>
      </div>
    </div>
  );
};

