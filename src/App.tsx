import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  GameMode, 
  DuelType, 
  AIDifficulty, 
  Question, 
  QuestionOption, 
  PlayerStats, 
  HistoryItem 
} from './types';
import { generateQuestionPool } from './data/questionGenerator';
import { soundManager } from './utils/audio';

import { Navbar } from './components/Navbar';
import { TugStage } from './components/TugStage';
import { QuestionCard } from './components/QuestionCard';
import { ModeSelector } from './components/ModeSelector';
import { JuzSelector } from './components/JuzSelector';
import { DuelSetupModal } from './components/DuelSetupModal';
import { VictoryModal } from './components/VictoryModal';
import { AyahReviewModal } from './components/AyahReviewModal';
import { HowToPlayModal } from './components/HowToPlayModal';

export default function App() {
  // Game state
  const [currentMode, setCurrentMode] = useState<GameMode | null>(null);
  const [selectedJuz, setSelectedJuz] = useState<number>(30);
  const [duelType, setDuelType] = useState<DuelType>('ai');
  const [aiDifficulty, setAiDifficulty] = useState<AIDifficulty>('santri');

  // Modals
  const [isJuzSelectOpen, setIsJuzSelectOpen] = useState(false);
  const [isDuelSetupOpen, setIsDuelSetupOpen] = useState(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isVictoryOpen, setIsVictoryOpen] = useState(false);

  // Sound settings
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Players
  const [p1, setP1] = useState<PlayerStats>({
    id: 'p1',
    name: 'Santri Hijau',
    avatar: 'santri_hijau',
    color: 'emerald',
    score: 0,
    combo: 0,
    maxCombo: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    totalPulls: 0,
    criticalPulls: 0
  });

  const [p2, setP2] = useState<PlayerStats>({
    id: 'p2',
    name: 'Hafidz AI',
    avatar: 'santri_biru',
    color: 'cyan',
    score: 0,
    combo: 0,
    maxCombo: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    totalPulls: 0,
    criticalPulls: 0,
    isAi: true,
    aiDifficulty: 'santri'
  });

  const [winner, setWinner] = useState<PlayerStats | null>(null);
  const [isDraw, setIsDraw] = useState(false);

  // Question & Round State
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [ropePosition, setRopePosition] = useState(0); // -50 (p1 win) to +50 (p2 win)
  const [roundPhase, setRoundPhase] = useState<'question' | 'answered' | 'victory'>('question');

  // Timer
  const [timeLeft, setTimeLeft] = useState(10);
  const [totalTime, setTotalTime] = useState(10);
  const [challenge60Time, setChallenge60Time] = useState(60);

  // Turn management for 2-player local PvP
  const [activeTurn, setActiveTurn] = useState<'p1' | 'p2'>('p1');

  // Floating events on Tug stage
  const [lastPullEvent, setLastPullEvent] = useState<{
    player: 'p1' | 'p2';
    amount: number;
    isCritical: boolean;
    combo: number;
    text: string;
  } | null>(null);

  // History for review
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Refs for timers
  const roundTimerRef = useRef<NodeJS.Timeout | null>(null);
  const challengeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const aiTurnTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sound toggle
  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundManager.setSoundEnabled(nextState);
  };

  // Start / Initialize Game
  const startNewGame = useCallback((
    mode: GameMode, 
    options?: { 
      juz?: number; 
      p1Name?: string; 
      p2Name?: string; 
      dType?: DuelType; 
      aiDiff?: AIDifficulty 
    }
  ) => {
    // Clear any timers
    if (roundTimerRef.current) clearInterval(roundTimerRef.current);
    if (challengeTimerRef.current) clearInterval(challengeTimerRef.current);
    if (aiTurnTimeoutRef.current) clearTimeout(aiTurnTimeoutRef.current);

    const chosenJuz = options?.juz ?? selectedJuz;
    const pool = generateQuestionPool(mode === 'murojaah' ? chosenJuz : undefined);
    
    setQuestions(pool);
    setCurrentQuestionIndex(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setRopePosition(0);
    setRoundPhase('question');
    setWinner(null);
    setIsDraw(false);
    setIsVictoryOpen(false);
    setHistory([]);
    setLastPullEvent(null);
    setActiveTurn('p1');

    const dType = options?.dType ?? duelType;
    const aiDiff = options?.aiDiff ?? aiDifficulty;

    setP1({
      id: 'p1',
      name: options?.p1Name || (mode === 'duel' ? 'Pemain 1' : 'Santri'),
      avatar: 'santri_hijau',
      color: 'emerald',
      score: 0,
      combo: 0,
      maxCombo: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      totalPulls: 0,
      criticalPulls: 0
    });

    setP2({
      id: 'p2',
      name: options?.p2Name || (dType === 'ai' ? `AI (${aiDiff})` : 'Pemain 2'),
      avatar: 'santri_biru',
      color: 'cyan',
      score: 0,
      combo: 0,
      maxCombo: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      totalPulls: 0,
      criticalPulls: 0,
      isAi: mode === 'duel' ? dType === 'ai' : true,
      aiDifficulty: aiDiff
    });

    setCurrentMode(mode);
    soundManager.playWhistle();

    // Configure timers
    if (mode === 'santai') {
      setTotalTime(0);
      setTimeLeft(0);
    } else if (mode === 'challenge60') {
      setTotalTime(8);
      setTimeLeft(8);
      setChallenge60Time(60);
    } else {
      setTotalTime(10);
      setTimeLeft(10);
    }
  }, [selectedJuz, duelType, aiDifficulty]);

  // Round Timer Tick Handler
  useEffect(() => {
    if (!currentMode || isAnswered || roundPhase === 'victory') return;
    if (totalTime === 0) return; // Mode santai

    roundTimerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          clearInterval(roundTimerRef.current!);
          handleTimeOut();
          return 0;
        }
        return Math.max(0, prev - 0.1);
      });
    }, 100);

    return () => {
      if (roundTimerRef.current) clearInterval(roundTimerRef.current);
    };
  }, [currentMode, isAnswered, roundPhase, totalTime, currentQuestionIndex]);

  // Challenge 60 Timer Handler
  useEffect(() => {
    if (currentMode !== 'challenge60' || roundPhase === 'victory') return;

    challengeTimerRef.current = setInterval(() => {
      setChallenge60Time((prev) => {
        if (prev <= 1) {
          clearInterval(challengeTimerRef.current!);
          triggerVictoryByTime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (challengeTimerRef.current) clearInterval(challengeTimerRef.current);
    };
  }, [currentMode, roundPhase]);

  // Trigger Victory by 60s timeout
  const triggerVictoryByTime = () => {
    setRoundPhase('victory');
    setIsVictoryOpen(true);
    if (ropePosition < 0) {
      setWinner(p1);
    } else if (ropePosition > 0) {
      setWinner(p2);
    } else {
      setIsDraw(true);
    }
  };

  // Time Out Handler for a round
  const handleTimeOut = () => {
    if (isAnswered) return;
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    setIsAnswered(true);
    soundManager.playWrongBuzz();

    // Penalty pull to opponent
    const targetPlayer = activeTurn === 'p1' ? 'p2' : 'p1';
    const pullAmount = 8;
    const newRope = targetPlayer === 'p1' 
      ? Math.max(-50, ropePosition - pullAmount)
      : Math.min(50, ropePosition + pullAmount);

    setRopePosition(newRope);
    setLastPullEvent({
      player: targetPlayer,
      amount: pullAmount,
      isCritical: false,
      combo: 0,
      text: 'Waktu Habis!'
    });

    // Reset active player combo
    if (activeTurn === 'p1') {
      setP1(prev => ({ ...prev, combo: 0, wrongAnswers: prev.wrongAnswers + 1 }));
    } else {
      setP2(prev => ({ ...prev, combo: 0, wrongAnswers: prev.wrongAnswers + 1 }));
    }

    setHistory(prev => [
      ...prev,
      {
        id: `hist-${Date.now()}`,
        question: currentQ,
        answeredBy: activeTurn,
        wasCorrect: false,
        isCritical: false,
        timeSpent: totalTime
      }
    ]);

    checkWinCondition(newRope);
    scheduleNextQuestion();
  };

  // AI Automatic Response in Duel Mode
  useEffect(() => {
    if (currentMode === 'duel' && duelType === 'ai' && activeTurn === 'p2' && !isAnswered && roundPhase === 'question') {
      const currentQ = questions[currentQuestionIndex];
      if (!currentQ) return;

      // Accuracy config based on difficulty
      const accuracyMap = { pemula: 0.6, santri: 0.8, hafidz: 0.95 };
      const isCorrect = Math.random() < accuracyMap[aiDifficulty];
      
      // AI think time (1.2s to 3.5s)
      const thinkTime = 1200 + Math.random() * 2000;

      aiTurnTimeoutRef.current = setTimeout(() => {
        const correctOpt = currentQ.options.find(o => o.isCorrect)!;
        const wrongOpts = currentQ.options.filter(o => !o.isCorrect);
        const chosen = isCorrect ? correctOpt : wrongOpts[Math.floor(Math.random() * wrongOpts.length)];
        
        handleOptionSelect(chosen, 'p2');
      }, thinkTime);

      return () => {
        if (aiTurnTimeoutRef.current) clearTimeout(aiTurnTimeoutRef.current);
      };
    }
  }, [currentMode, duelType, activeTurn, isAnswered, roundPhase, currentQuestionIndex, aiDifficulty, questions]);

  // Handle Option Select by Player
  const handleOptionSelect = (option: QuestionOption, forcedPlayer?: 'p1' | 'p2') => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedOptionId(option.id);

    const actingPlayer = forcedPlayer || activeTurn;
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    const timeSpent = totalTime > 0 ? totalTime - timeLeft : 0;
    const isCritical = totalTime > 0 && timeSpent <= 3 && option.isCorrect;

    if (option.isCorrect) {
      // Calculate pull power and combo
      const currentCombo = (actingPlayer === 'p1' ? p1.combo : p2.combo) + 1;
      let pullPower = 10;

      if (isCritical) pullPower += 5;
      if (currentCombo === 2) pullPower += 5;
      else if (currentCombo === 3) pullPower += 10;
      else if (currentCombo >= 5) pullPower += 20;

      const newRope = actingPlayer === 'p1'
        ? Math.max(-50, ropePosition - pullPower)
        : Math.min(50, ropePosition + pullPower);

      setRopePosition(newRope);

      // Sound effects
      if (isCritical) {
        soundManager.playCriticalPull();
      } else if (currentCombo >= 5) {
        soundManager.playSuperCombo();
      } else {
        soundManager.playCorrectChime(currentCombo);
        soundManager.playPullSound(isCritical ? 'critical' : currentCombo >= 3 ? 'strong' : 'normal');
      }

      setLastPullEvent({
        player: actingPlayer,
        amount: pullPower,
        isCritical,
        combo: currentCombo,
        text: isCritical ? 'Tarikan Kilat!' : `Combo x${currentCombo}`
      });

      // Update Player Stats
      const scoreGain = 100 * currentCombo + (isCritical ? 50 : 0);
      if (actingPlayer === 'p1') {
        setP1(prev => ({
          ...prev,
          score: prev.score + scoreGain,
          combo: currentCombo,
          maxCombo: Math.max(prev.maxCombo, currentCombo),
          correctAnswers: prev.correctAnswers + 1,
          totalPulls: prev.totalPulls + pullPower,
          criticalPulls: isCritical ? prev.criticalPulls + 1 : prev.criticalPulls
        }));
      } else {
        setP2(prev => ({
          ...prev,
          score: prev.score + scoreGain,
          combo: currentCombo,
          maxCombo: Math.max(prev.maxCombo, currentCombo),
          correctAnswers: prev.correctAnswers + 1,
          totalPulls: prev.totalPulls + pullPower,
          criticalPulls: isCritical ? prev.criticalPulls + 1 : prev.criticalPulls
        }));
      }

      setHistory(prev => [
        ...prev,
        {
          id: `hist-${Date.now()}`,
          question: currentQ,
          answeredBy: actingPlayer,
          wasCorrect: true,
          isCritical,
          timeSpent,
          chosenText: option.arabicText
        }
      ]);

      checkWinCondition(newRope);
    } else {
      // Wrong answer
      soundManager.playWrongBuzz();
      const penaltyPower = 8;
      const newRope = actingPlayer === 'p1'
        ? Math.min(50, ropePosition + penaltyPower)
        : Math.max(-50, ropePosition - penaltyPower);

      setRopePosition(newRope);
      setLastPullEvent({
        player: actingPlayer === 'p1' ? 'p2' : 'p1',
        amount: penaltyPower,
        isCritical: false,
        combo: 0,
        text: 'Salah! Tali Bergeser ke Lawan'
      });

      if (actingPlayer === 'p1') {
        setP1(prev => ({ ...prev, combo: 0, wrongAnswers: prev.wrongAnswers + 1 }));
      } else {
        setP2(prev => ({ ...prev, combo: 0, wrongAnswers: prev.wrongAnswers + 1 }));
      }

      setHistory(prev => [
        ...prev,
        {
          id: `hist-${Date.now()}`,
          question: currentQ,
          answeredBy: actingPlayer,
          wasCorrect: false,
          isCritical: false,
          timeSpent,
          chosenText: option.arabicText
        }
      ]);

      checkWinCondition(newRope);
    }

    scheduleNextQuestion();
  };

  // Check Win Condition
  const checkWinCondition = (currentRope: number) => {
    if (currentRope <= -50) {
      setWinner(p1);
      setRoundPhase('victory');
      setTimeout(() => setIsVictoryOpen(true), 600);
    } else if (currentRope >= 50) {
      setWinner(p2);
      setRoundPhase('victory');
      setTimeout(() => setIsVictoryOpen(true), 600);
    }
  };

  // Schedule Next Question
  const scheduleNextQuestion = () => {
    setTimeout(() => {
      if (roundPhase === 'victory') return;

      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedOptionId(null);
        setIsAnswered(false);
        setLastPullEvent(null);

        // Reset timer
        if (currentMode === 'santai') {
          setTimeLeft(0);
        } else {
          setTimeLeft(10);
        }

        // Switch turn in 2P Duel
        if (currentMode === 'duel') {
          setActiveTurn(prev => prev === 'p1' ? 'p2' : 'p1');
        }
      } else {
        // Pool exhausted -> wrap around or finish
        if (ropePosition <= -10) setWinner(p1);
        else if (ropePosition >= 10) setWinner(p2);
        else setIsDraw(true);
        setRoundPhase('victory');
        setIsVictoryOpen(true);
      }
    }, 2400);
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800 flex flex-col selection:bg-emerald-500 selection:text-white font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Navigation */}
      <Navbar
        currentMode={currentMode}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenHowToPlay={() => setIsHowToPlayOpen(true)}
        onBackToHome={() => {
          if (roundTimerRef.current) clearInterval(roundTimerRef.current);
          if (challengeTimerRef.current) clearInterval(challengeTimerRef.current);
          setCurrentMode(null);
        }}
        onRestartCurrentGame={() => {
          if (currentMode) startNewGame(currentMode);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-3 sm:p-4 md:p-6 flex flex-col justify-center">
        {!currentMode ? (
          /* Mode Selector Menu */
          <ModeSelector
            onSelectMode={(mode, options) => {
              if (mode === 'duel') {
                setIsDuelSetupOpen(true);
              } else {
                startNewGame(mode, { juz: options?.selectedJuz });
              }
            }}
            onOpenJuzSelect={() => setIsJuzSelectOpen(true)}
          />
        ) : isJuzSelectOpen ? (
          /* Juz Selector View */
          <JuzSelector
            onSelectJuz={(juz) => {
              setSelectedJuz(juz);
              setIsJuzSelectOpen(false);
              startNewGame('murojaah', { juz });
            }}
            onBack={() => setIsJuzSelectOpen(false)}
          />
        ) : (
          /* Active Game Arena */
          <div className="space-y-4 md:space-y-6">
            {/* Top Challenge 60 Timer Bar if active */}
            {currentMode === 'challenge60' && (
              <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-3.5 flex items-center justify-between shadow-sm">
                <span className="text-xs font-bold text-rose-800 uppercase tracking-wider">
                  ⏱️ Tantangan 60 Detik
                </span>
                <span className="text-base font-black text-rose-600">
                  {challenge60Time} Detik Tersisa
                </span>
              </div>
            )}

            {/* Visual Tug of War Stage */}
            <TugStage
              ropePosition={ropePosition}
              p1={p1}
              p2={p2}
              lastPullEvent={lastPullEvent}
              roundPhase={roundPhase}
            />

            {/* Question Card Display */}
            {currentQuestion && (
              <QuestionCard
                question={currentQuestion}
                timeLeft={timeLeft}
                totalTime={totalTime}
                selectedOptionId={selectedOptionId}
                onSelectOption={handleOptionSelect}
                isAnswered={isAnswered}
                activePlayerTurn={activeTurn}
                activePlayerName={activeTurn === 'p1' ? p1.name : p2.name}
                isDuelMode={currentMode === 'duel'}
              />
            )}
          </div>
        )}
      </main>

      {/* Modals */}
      {isJuzSelectOpen && !currentMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-2 border-emerald-100 rounded-3xl p-6 md:p-8 shadow-2xl">
            <JuzSelector
              onSelectJuz={(juz) => {
                setSelectedJuz(juz);
                setIsJuzSelectOpen(false);
                startNewGame('murojaah', { juz });
              }}
              onBack={() => setIsJuzSelectOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Duel Setup Modal */}
      <DuelSetupModal
        isOpen={isDuelSetupOpen}
        onClose={() => setIsDuelSetupOpen(false)}
        onStartDuel={(p1Name, p2Name, dType, aiDiff) => {
          setDuelType(dType);
          setAiDifficulty(aiDiff);
          setIsDuelSetupOpen(false);
          startNewGame('duel', {
            p1Name,
            p2Name,
            dType,
            aiDiff
          });
        }}
      />

      {/* How To Play Guide */}
      <HowToPlayModal
        isOpen={isHowToPlayOpen}
        onClose={() => setIsHowToPlayOpen(false)}
      />

      {/* Victory Celebration Modal */}
      {isVictoryOpen && (
        <VictoryModal
          winner={winner}
          isDraw={isDraw}
          p1={p1}
          p2={p2}
          history={history}
          onPlayAgain={() => {
            if (currentMode) startNewGame(currentMode);
          }}
          onOpenReview={() => {
            setIsVictoryOpen(false);
            setIsReviewOpen(true);
          }}
          onBackToMenu={() => {
            setIsVictoryOpen(false);
            setCurrentMode(null);
          }}
        />
      )}

      {/* Murojaah Verse Review Modal */}
      <AyahReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        history={history}
      />
    </div>
  );
}
