import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Question, QuestionOption } from '../types';
import { BookOpen, CheckCircle2, XCircle, Clock, Volume2, Info, ChevronDown, ChevronUp } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  timeLeft: number;
  totalTime: number;
  selectedOptionId: string | null;
  onSelectOption: (option: QuestionOption) => void;
  isAnswered: boolean;
  activePlayerTurn?: 'p1' | 'p2';
  activePlayerName?: string;
  isDuelMode?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  timeLeft,
  totalTime,
  selectedOptionId,
  onSelectOption,
  isAnswered,
  activePlayerName,
  isDuelMode
}) => {
  const [showTranslation, setShowTranslation] = useState(true);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Time progress
  const timeProgress = totalTime > 0 ? (timeLeft / totalTime) * 100 : 100;
  const isCriticalWindow = timeLeft >= totalTime - 3; // within first 3 seconds

  // Play browser speech synthesis recitation
  const handlePlayRecitation = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(question.promptArabic);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85;
      setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div id="question-card" className="w-full bg-white rounded-3xl shadow-2xl shadow-emerald-200/50 p-6 md:p-10 border border-emerald-100 relative mt-4 text-slate-800">
      {/* Floating Center Type Badge */}
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-emerald-700 text-white px-6 py-2 rounded-full text-xs md:text-sm font-bold shadow-lg uppercase tracking-widest flex items-center gap-2 whitespace-nowrap z-20">
        <BookOpen className="w-4 h-4 text-emerald-200" />
        <span>{question.typeLabel || 'Sambung Ayat'}</span>
      </div>

      {/* Header Info: Juz, Surah, Turn & Timer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-emerald-50 mb-6 mt-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs rounded-full">
            Juz {question.juz}
          </span>
          <span className="px-3 py-1 bg-sky-50 border border-sky-200 text-sky-800 font-bold text-xs rounded-full">
            QS. {question.surahName} ({question.surahArabicName}) : {question.ayahNumber}
          </span>
        </div>

        {/* Turn indicator in Duel mode */}
        {isDuelMode && activePlayerName && (
          <div className="text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 px-3.5 py-1 rounded-full animate-pulse shadow-sm">
            Giliran: {activePlayerName}
          </div>
        )}

        {/* Timer Badge */}
        <div className="flex items-center gap-2">
          {totalTime > 0 && (
            <div className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black border shadow-sm transition-all ${
              timeLeft <= 3 
                ? 'bg-rose-50 border-rose-300 text-rose-600 animate-bounce'
                : isCriticalWindow
                ? 'bg-amber-50 border-amber-300 text-amber-700'
                : 'bg-white border-emerald-100 text-slate-600'
            }`}>
              <Clock className="w-3.5 h-3.5" />
              <span className="tabular-nums font-mono text-sm">{timeLeft.toFixed(1)}s</span>
              {isCriticalWindow && !isAnswered && (
                <span className="text-[10px] text-amber-600 font-bold ml-0.5">⚡ KILAT</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Timer Bar */}
      {totalTime > 0 && (
        <div className="w-full h-2 bg-slate-100 rounded-full mb-6 overflow-hidden">
          <motion.div 
            className={`h-full transition-all duration-100 ${
              timeLeft <= 3 ? 'bg-rose-500' : isCriticalWindow ? 'bg-amber-400' : 'bg-emerald-500'
            }`}
            style={{ width: `${timeProgress}%` }}
          />
        </div>
      )}

      {/* Question Prompt */}
      <div className="mb-6">
        <h3 className="text-sm md:text-base font-semibold text-slate-700 mb-3">
          {question.promptText}
        </h3>

        {/* Big Arabic Ayah Box */}
        <div className="bg-sky-50/60 rounded-2xl p-5 md:p-8 border border-sky-100 shadow-inner relative group">
          <p className="font-arabic-display text-2xl md:text-3xl lg:text-4xl text-right text-slate-800 leading-loose py-2 select-text" dir="rtl">
            {question.promptArabic}
          </p>

          {/* Continuation Indicator / Placeholder */}
          <div className="flex justify-end mt-2">
            <div className="inline-block bg-amber-100/90 border-b-2 border-amber-300 px-4 py-1.5 rounded-lg text-amber-800 font-bold text-sm md:text-base italic">
              ... ؟ (Lanjutan Ayat)
            </div>
          </div>

          {/* Audio Recitation Button & Translation Toggle */}
          <div className="flex items-center justify-between pt-3 mt-4 border-t border-sky-200/60">
            <button
              onClick={handlePlayRecitation}
              className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-emerald-700 transition-colors px-3 py-1.5 rounded-xl bg-white border border-emerald-100 shadow-sm cursor-pointer"
              title="Dengarkan Pelafalan Ayat"
            >
              <Volume2 className={`w-3.5 h-3.5 text-emerald-600 ${isPlayingAudio ? 'animate-pulse' : ''}`} />
              <span>{isPlayingAudio ? 'Memutar...' : 'Dengarkan Pelafalan'}</span>
            </button>

            <button
              onClick={() => setShowTranslation(!showTranslation)}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <span>{showTranslation ? 'Sembunyikan Arti' : 'Lihat Arti'}</span>
              {showTranslation ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Transliteration & Translation */}
          {showTranslation && (
            <div className="mt-3 text-xs md:text-sm text-slate-600 bg-white/80 p-3.5 rounded-xl border border-sky-100 space-y-1">
              {question.promptTransliteration && (
                <p className="italic text-amber-800 font-mono text-[12px]">
                  "{question.promptTransliteration}"
                </p>
              )}
              {question.promptTranslation && (
                <p className="text-slate-700">
                  <strong className="text-slate-900">Artinya:</strong> {question.promptTranslation}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 4 Choices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, idx) => {
          const isSelected = selectedOptionId === option.id;
          let btnStyle = 'bg-emerald-50/80 hover:bg-emerald-100 border-2 border-emerald-100 text-emerald-950 shadow-sm hover:shadow-md';

          if (isAnswered) {
            if (option.isCorrect) {
              btnStyle = 'bg-emerald-600 border-2 border-emerald-600 text-white shadow-lg shadow-emerald-200 ring-2 ring-emerald-300';
            } else if (isSelected && !option.isCorrect) {
              btnStyle = 'bg-rose-50 border-2 border-rose-400 text-rose-900 ring-2 ring-rose-300';
            } else {
              btnStyle = 'bg-slate-50 border-2 border-slate-200 text-slate-400 opacity-60';
            }
          } else if (isSelected) {
            btnStyle = 'bg-amber-100 border-2 border-amber-400 text-amber-950 ring-2 ring-amber-400';
          }

          return (
            <button
              key={option.id}
              id={`option-btn-${option.id}`}
              disabled={isAnswered}
              onClick={() => onSelectOption(option)}
              className={`w-full text-left py-4 md:py-6 px-4 md:px-5 rounded-2xl transition-all flex flex-col justify-between group relative cursor-pointer ${btnStyle}`}
            >
              <div className="flex items-start justify-between w-full mb-1">
                <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shadow-sm transition ${
                  isAnswered && option.isCorrect
                    ? 'bg-white text-emerald-700'
                    : 'bg-white border border-emerald-200 text-emerald-800'
                }`}>
                  {optionLabels[idx]}
                </span>
                {isAnswered && option.isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-white" />
                )}
                {isAnswered && isSelected && !option.isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-500" />
                )}
              </div>

              {/* Arabic text for option */}
              <div 
                className={`font-arabic text-lg md:text-xl text-right my-1 leading-relaxed ${
                  isAnswered && option.isCorrect ? 'text-white' : 'text-emerald-950'
                }`}
                dir="rtl"
              >
                {option.arabicText}
              </div>

              {/* Translation or description if present */}
              {option.translation && (
                <div className={`text-xs mt-1 text-left font-sans ${
                  isAnswered && option.isCorrect ? 'text-emerald-100' : 'text-slate-500'
                }`}>
                  {option.translation}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Banner when answered */}
      {isAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-start gap-3 text-xs md:text-sm text-emerald-950 shadow-sm"
        >
          <Info className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-emerald-900">Penjelasan Murojaah: </span>
            <span className="text-emerald-900/90">{question.explanation}</span>
          </div>
        </motion.div>
      )}
    </div>
  );
};

