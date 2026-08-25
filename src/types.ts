export type GameMode = 'santai' | 'duel' | 'murojaah' | 'acak' | 'challenge60';

export type DuelType = 'pvp' | 'ai';

export type AIDifficulty = 'pemula' | 'santri' | 'hafidz';

export type QuestionType = 
  | 'sambung_ayat'        // Lanjutkan ayat berikutnya
  | 'lengkapi_potongan'   // Lengkapi potongan ayat yang hilang
  | 'tebak_surah'         // Tebak nama surah dari potongan ayat
  | 'awal_surah';         // Lanjutkan ayat ke-2 setelah ayat 1 surah

export interface AyahData {
  id: string;
  juz: number;
  surahNumber: number;
  surahName: string;
  surahArabicName: string;
  ayahNumber: number;
  arabicText: string;
  transliteration: string;
  translationId: string;
}

export interface QuestionOption {
  id: string;
  arabicText: string;
  transliteration?: string;
  translation?: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  type: QuestionType;
  typeLabel: string;
  juz: number;
  surahName: string;
  surahArabicName: string;
  ayahNumber: number;
  promptText: string;
  promptArabic: string;
  promptTransliteration?: string;
  promptTranslation?: string;
  options: QuestionOption[];
  correctAyahArabic: string;
  correctAyahTranslation: string;
  correctAyahNumber: number;
  explanation: string;
  sourceAyah: AyahData;
}

export interface PlayerStats {
  id: 'p1' | 'p2';
  name: string;
  avatar: string; // 'santri_hijau' | 'santri_biru' | 'santri_emas' | 'santri_ungu'
  color: 'emerald' | 'cyan' | 'amber' | 'indigo';
  score: number;
  combo: number;
  maxCombo: number;
  correctAnswers: number;
  wrongAnswers: number;
  totalPulls: number;
  criticalPulls: number;
  isAi?: boolean;
  aiDifficulty?: AIDifficulty;
}

export interface GameSettings {
  soundFx: boolean;
  quranAudio: boolean;
  hapticFeedback: boolean;
  roundTimerSeconds: number;
  selectedJuz: number; // 20 - 30 for Murojaah mode
  duelType: DuelType;
  aiDifficulty: AIDifficulty;
  winningThreshold: number; // Distance for tug win (e.g., 50 or -50)
}

export interface HistoryItem {
  id: string;
  question: Question;
  answeredBy: 'p1' | 'p2' | 'both' | 'none';
  wasCorrect: boolean;
  isCritical: boolean;
  timeSpent: number;
  chosenText?: string;
}
