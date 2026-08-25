import React from 'react';
import { HistoryItem } from '../types';
import { X, CheckCircle2, XCircle, Volume2, BookOpen } from 'lucide-react';

interface AyahReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
}

export const AyahReviewModal: React.FC<AyahReviewModalProps> = ({
  isOpen,
  onClose,
  history
}) => {
  if (!isOpen) return null;

  const handlePlayRecitation = (arabicText: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(arabicText);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[85vh] bg-white border-2 border-emerald-100 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col space-y-4 animate-in fade-in zoom-in-95 duration-200 text-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-emerald-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-sm">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Daftar Review Murojaah</h2>
              <p className="text-xs text-slate-500">Kumpulan ayat Juz 20–30 yang telah dimainkan ({history.length} Soal)</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Ayahs */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4 custom-scrollbar">
          {history.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs font-medium">
              Belum ada ayat yang dimainkan. Mulai permainan untuk melihat daftar review!
            </div>
          ) : (
            history.map((item, idx) => (
              <div
                key={item.id + idx}
                className="bg-sky-50/40 border border-sky-100 rounded-2xl p-4 md:p-5 space-y-3 shadow-sm"
              >
                {/* Meta Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                      Juz {item.question.juz}
                    </span>
                    <span className="text-xs font-bold text-emerald-800">
                      QS. {item.question.surahName} ({item.question.surahArabicName}) : {item.question.ayahNumber}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.wasCorrect ? (
                      <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" />
                        Dijawab Benar
                      </span>
                    ) : (
                      <span className="inline-flex items-center text-[10px] font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                        <XCircle className="w-3 h-3 mr-1 text-rose-600" />
                        Salah
                      </span>
                    )}
                  </div>
                </div>

                {/* Prompt Arabic & Continuation Arabic */}
                <div className="bg-white rounded-xl p-4 border border-sky-100 space-y-2 text-right shadow-inner">
                  <div>
                    <span className="text-[10px] text-slate-400 block mb-1 font-sans text-left">Potongan Soal:</span>
                    <p className="font-arabic text-xl text-slate-700" dir="rtl">{item.question.promptArabic}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-[10px] text-emerald-700 font-bold block mb-1 font-sans text-left">Jawaban / Kelanjutan Ayat:</span>
                    <p className="font-arabic text-xl text-emerald-800 font-bold" dir="rtl">{item.question.correctAyahArabic}</p>
                  </div>

                  <div className="flex justify-start pt-1">
                    <button
                      onClick={() => handlePlayRecitation(item.question.correctAyahArabic)}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-600 hover:text-emerald-800 transition px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3 text-emerald-600" />
                      <span>Dengarkan Pelafalan</span>
                    </button>
                  </div>
                </div>

                {/* Translation and Explanation */}
                <div className="text-xs text-slate-600 space-y-1">
                  {item.question.promptTransliteration && (
                    <p className="italic text-amber-800 font-mono text-[11px]">
                      "{item.question.promptTransliteration}"
                    </p>
                  )}
                  <p className="text-slate-700">
                    <strong className="text-slate-900">Artinya: </strong>
                    {item.question.correctAyahTranslation || item.question.promptTranslation}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-emerald-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition cursor-pointer"
          >
            Tutup Review
          </button>
        </div>
      </div>
    </div>
  );
};

