import { AyahData, Question, QuestionOption, QuestionType } from '../types';
import { QURAN_DATASET } from './quranDataset';

// Helper to shuffle an array
function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateQuestionPool(juzFilter?: number): Question[] {
  let pool = QURAN_DATASET;
  if (juzFilter && juzFilter >= 20 && juzFilter <= 30) {
    pool = QURAN_DATASET.filter(a => a.juz === juzFilter);
    // If not enough in one juz, fallback to all juz dataset to prevent dry pools
    if (pool.length < 3) {
      pool = QURAN_DATASET;
    }
  }

  const questions: Question[] = [];
  const questionTypes: QuestionType[] = ['sambung_ayat', 'lengkapi_potongan', 'tebak_surah', 'awal_surah'];

  for (let i = 0; i < pool.length; i++) {
    const currentAyah = pool[i];
    
    // Check if next ayah exists in same surah
    const nextAyah = pool.find(
      a => a.surahNumber === currentAyah.surahNumber && a.ayahNumber === currentAyah.ayahNumber + 1
    );

    // Pick question type based on ayah property
    let selectedType: QuestionType;
    if (currentAyah.ayahNumber === 1 && nextAyah) {
      selectedType = Math.random() > 0.5 ? 'awal_surah' : 'sambung_ayat';
    } else if (nextAyah) {
      selectedType = Math.random() > 0.4 ? 'sambung_ayat' : (Math.random() > 0.5 ? 'lengkapi_potongan' : 'tebak_surah');
    } else {
      selectedType = Math.random() > 0.5 ? 'lengkapi_potongan' : 'tebak_surah';
    }

    const question = createSpecificQuestion(currentAyah, nextAyah, selectedType, pool);
    if (question) {
      questions.push(question);
    }
  }

  return shuffle(questions);
}

function createSpecificQuestion(
  ayah: AyahData,
  nextAyah: AyahData | undefined,
  type: QuestionType,
  allAyahs: AyahData[]
): Question | null {
  const otherAyahs = allAyahs.filter(a => a.id !== ayah.id);

  if ((type === 'sambung_ayat' || type === 'awal_surah') && nextAyah) {
    // Sambung Ayat N -> N+1
    const correctOption: QuestionOption = {
      id: 'opt-correct-' + nextAyah.id,
      arabicText: nextAyah.arabicText,
      transliteration: nextAyah.transliteration,
      translation: nextAyah.translationId,
      isCorrect: true
    };

    // Pick 3 distractors
    const candidateDistractors = shuffle(otherAyahs.filter(a => a.id !== nextAyah.id)).slice(0, 3);
    const distractorOptions: QuestionOption[] = candidateDistractors.map(d => ({
      id: 'opt-dist-' + d.id,
      arabicText: d.arabicText,
      transliteration: d.transliteration,
      translation: d.translationId,
      isCorrect: false
    }));

    const options = shuffle([correctOption, ...distractorOptions]);

    const isAwal = type === 'awal_surah';
    return {
      id: `q-${type}-${ayah.id}`,
      type,
      typeLabel: isAwal ? 'Awal Surah' : 'Sambung Ayat',
      juz: ayah.juz,
      surahName: ayah.surahName,
      surahArabicName: ayah.surahArabicName,
      ayahNumber: ayah.ayahNumber,
      promptText: isAwal 
        ? `Lanjutkan ayat ke-2 dari Surah ${ayah.surahName}:` 
        : `Lanjutkan ayat ke-${nextAyah.ayahNumber} (setelah ayat ${ayah.ayahNumber}) dari QS. ${ayah.surahName}:`,
      promptArabic: ayah.arabicText,
      promptTransliteration: ayah.transliteration,
      promptTranslation: ayah.translationId,
      options,
      correctAyahArabic: nextAyah.arabicText,
      correctAyahTranslation: nextAyah.translationId,
      correctAyahNumber: nextAyah.ayahNumber,
      explanation: `Lanjutan QS. ${ayah.surahName} ayat ${nextAyah.ayahNumber} adalah "${nextAyah.transliteration}" yang artinya: "${nextAyah.translationId}".`,
      sourceAyah: ayah
    };
  }

  if (type === 'lengkapi_potongan') {
    // Potong ayat menjadi 2 bagian
    const words = ayah.arabicText.split(' ');
    if (words.length >= 3) {
      const splitIdx = Math.max(1, Math.floor(words.length / 2));
      const firstHalfArabic = words.slice(0, splitIdx).join(' ') + ' ...';
      const secondHalfArabic = '... ' + words.slice(splitIdx).join(' ');

      const correctOption: QuestionOption = {
        id: 'opt-correct-part-' + ayah.id,
        arabicText: secondHalfArabic,
        translation: 'Lanjutan potongan ayat',
        isCorrect: true
      };

      // Generate 3 distractors from second halves of other ayahs
      const distractors: QuestionOption[] = [];
      const shuffledOthers = shuffle(otherAyahs);
      for (const o of shuffledOthers) {
        if (distractors.length >= 3) break;
        const oWords = o.arabicText.split(' ');
        if (oWords.length >= 3) {
          const oSplit = Math.max(1, Math.floor(oWords.length / 2));
          distractors.push({
            id: 'opt-dist-part-' + o.id,
            arabicText: '... ' + oWords.slice(oSplit).join(' '),
            translation: 'Potongan ayat lain',
            isCorrect: false
          });
        }
      }

      if (distractors.length === 3) {
        return {
          id: `q-potongan-${ayah.id}`,
          type: 'lengkapi_potongan',
          typeLabel: 'Lengkapi Potongan',
          juz: ayah.juz,
          surahName: ayah.surahName,
          surahArabicName: ayah.surahArabicName,
          ayahNumber: ayah.ayahNumber,
          promptText: `Lengkapi bagian akhir dari potongan ayat berikut (QS. ${ayah.surahName} [${ayah.juz}]: ${ayah.ayahNumber}):`,
          promptArabic: firstHalfArabic,
          promptTransliteration: ayah.transliteration,
          promptTranslation: ayah.translationId,
          options: shuffle([correctOption, ...distractors]),
          correctAyahArabic: ayah.arabicText,
          correctAyahTranslation: ayah.translationId,
          correctAyahNumber: ayah.ayahNumber,
          explanation: `Ayat lengkapnya adalah: ${ayah.arabicText} (QS. ${ayah.surahName}: ${ayah.ayahNumber}).`,
          sourceAyah: ayah
        };
      }
    }
  }

  // Fallback / Tebak Surah
  const surahsInJuz = Array.from(new Set(allAyahs.map(a => a.surahName)));
  const otherSurahs = surahsInJuz.filter(s => s !== ayah.surahName);
  const distSurahs = shuffle(otherSurahs).slice(0, 3);
  
  // If not enough unique surahs, add popular known ones from Juz 20-30
  const fallbackSurahs = ['Al-Mulk', 'Ar-Rahman', 'Al-Waqi\'ah', 'Ya Sin', 'An-Naba\'', 'Al-Ikhlas', 'Al-Ahzab', 'Al-Hasyr'];
  for (const fs of fallbackSurahs) {
    if (distSurahs.length >= 3) break;
    if (fs !== ayah.surahName && !distSurahs.includes(fs)) {
      distSurahs.push(fs);
    }
  }

  const correctOption: QuestionOption = {
    id: 'opt-correct-surah-' + ayah.id,
    arabicText: `QS. ${ayah.surahName} (${ayah.surahArabicName})`,
    translation: `Ayat ke-${ayah.ayahNumber} (Juz ${ayah.juz})`,
    isCorrect: true
  };

  const distractorOptions: QuestionOption[] = distSurahs.map((ds, idx) => ({
    id: `opt-dist-surah-${idx}`,
    arabicText: `QS. ${ds}`,
    translation: `Juz ${ayah.juz}`,
    isCorrect: false
  }));

  return {
    id: `q-tebak-${ayah.id}`,
    type: 'tebak_surah',
    typeLabel: 'Tebak Surah',
    juz: ayah.juz,
    surahName: ayah.surahName,
    surahArabicName: ayah.surahArabicName,
    ayahNumber: ayah.ayahNumber,
    promptText: `Tebak nama surah dari potongan ayat berikut:`,
    promptArabic: ayah.arabicText,
    promptTransliteration: ayah.transliteration,
    promptTranslation: ayah.translationId,
    options: shuffle([correctOption, ...distractorOptions]),
    correctAyahArabic: ayah.arabicText,
    correctAyahTranslation: ayah.translationId,
    correctAyahNumber: ayah.ayahNumber,
    explanation: `Potongan ayat ini merupakan QS. ${ayah.surahName} ayat ${ayah.ayahNumber} (Juz ${ayah.juz}).`,
    sourceAyah: ayah
  };
}
