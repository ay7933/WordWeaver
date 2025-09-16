import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { generateRandomLetters } from "../letterGenerator";
import { isValidWord, getWordsByStartingLetter, getLettersWithMinWordCount } from "../wordDictionary";
import { selectWordAndScramble, adaptDifficultyTier, generateGameSeed } from "../difficulty";
import { DifficultyTier, DifficultyMetrics } from "../difficulty/types";
import { useAudio } from "./useAudio";

export type GamePhase = "ready" | "tutorial" | "selecting" | "unscrambling" | "ended";

interface StartingLetter {
  id: string;
  letter: string;
}

interface WordGameState {
  // Game state
  gamePhase: GamePhase;
  score: number;
  timeLeft: number;
  benchmarkScore: number;
  validWords: string[];

  // Tutorial phase
  tutorialWord: string;
  tutorialScrambled: string[];
  tutorialSolution: string[];
  tutorialCompleted: boolean;

  // Letter selection phase
  availableLetters: StartingLetter[]; // 6 letters to choose from
  selectedLetter: string | null; // The chosen starting letter

  // Word unscrambling phase
  currentWord: string; // The target word to unscramble
  scrambledLetters: string[]; // The scrambled word letters
  solutionProgress: string[]; // Player's current solution attempt
  isSubmitting: boolean; // Prevent multiple submissions

  // AI-based difficulty system
  difficultyTier: DifficultyTier; // Current difficulty tier (easy/medium/hard)
  difficultyMetrics: DifficultyMetrics | null; // Metrics for last word
  sessionId: string; // Session ID for deterministic seeding
  round: number; // Current round number
  lastRoundScore: number; // Score before current round for adaptive difficulty
  lastRoundTime: number; // Time before current round for adaptive difficulty

  // Actions
  initializeGame: () => void;
  restartGame: () => void;

  // Tutorial phase actions
  startTutorial: () => void;
  clickTutorialLetter: (letter: string, index: number) => void;
  clearTutorialProgress: () => void;
  finishTutorial: () => void;

  // Letter selection actions
  startLetterSelection: () => void;
  selectStartingLetter: (letter: string) => void;

  // Word unscrambling actions
  startUnscrambling: () => void;
  clickLetter: (letter: string, index: number) => void;
  clearProgress: () => void;
  submitSolution: () => boolean;
  generateNextWord: () => void;

  // Game mechanics
  tick: () => void;
  addScore: (points: number) => void;
  addTime: (seconds: number) => void;
  endGame: () => void;
}

const INITIAL_TIME = 120; // 2 minutes
const INITIAL_BENCHMARK = 50; // Initial benchmark score
const TUTORIAL_WORDS = ["HELP", "GAME", "PLAY", "WORD", "LEARN"];

// Generate unique session ID for deterministic seeding
function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Calculate tier-based scoring multipliers
function getTierMultiplier(tier: DifficultyTier): number {
  switch (tier) {
    case "easy": return 1.0;
    case "medium": return 1.5;
    case "hard": return 2.0;
    default: return 1.0;
  }
}

// Calculate tier-based time bonus
function getTierTimeBonus(tier: DifficultyTier): number {
  switch (tier) {
    case "easy": return 2;    // 2 seconds per point
    case "medium": return 3;  // 3 seconds per point
    case "hard": return 4;    // 4 seconds per point
    default: return 2;
  }
}

// Simple scramble function for tutorial (not AI-based)
function scrambleWordSimple(word: string): string[] {
  const letters = word.split('');
  // Fisher-Yates shuffle
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  return letters;
}

export const useWordGame = create<WordGameState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    gamePhase: "ready",
    score: 0,
    timeLeft: INITIAL_TIME,
    benchmarkScore: INITIAL_BENCHMARK,
    validWords: [],

    tutorialWord: "",
    tutorialScrambled: [],
    tutorialSolution: [],
    tutorialCompleted: false,

    availableLetters: [],
    selectedLetter: null,

    currentWord: "",
    scrambledLetters: [],
    solutionProgress: [],
    isSubmitting: false,

    // AI-based difficulty system state
    difficultyTier: "easy",
    difficultyMetrics: null,
    sessionId: generateSessionId(),
    round: 0,
    lastRoundScore: 0,
    lastRoundTime: INITIAL_TIME,

    initializeGame: () => {
      set({
        gamePhase: "ready",
        score: 0,
        timeLeft: INITIAL_TIME,
        validWords: [],
        tutorialCompleted: false,
        selectedLetter: null,
        difficultyTier: "easy",
        difficultyMetrics: null,
        sessionId: generateSessionId(),
        round: 0,
        lastRoundScore: 0,
        lastRoundTime: INITIAL_TIME
      });
    },

    restartGame: () => {
      const { initializeGame } = get();
      initializeGame();
    },

    startTutorial: () => {
      const tutorialWord = TUTORIAL_WORDS[Math.floor(Math.random() * TUTORIAL_WORDS.length)];
      const scrambled = scrambleWordSimple(tutorialWord);

      set({
        gamePhase: "tutorial",
        tutorialWord,
        tutorialScrambled: scrambled,
        tutorialSolution: []
      });
    },

    clickTutorialLetter: (letter: string, index: number) => {
      const { tutorialSolution, tutorialScrambled, tutorialWord } = get();

      // Don't allow clicking already used letters
      if (tutorialSolution.includes(`${index}`)) return;

      const newSolution = [...tutorialSolution, `${index}`];
      set({ tutorialSolution: newSolution });

      // Check if tutorial is complete
      if (newSolution.length === tutorialWord.length) {
        const solutionWord = newSolution.map(idx => tutorialScrambled[parseInt(idx)]).join('');
        if (solutionWord === tutorialWord) {
          setTimeout(() => {
            const { finishTutorial } = get();
            finishTutorial();
          }, 1000);
        }
      }
    },

    clearTutorialProgress: () => {
      set({ tutorialSolution: [] });
    },

    finishTutorial: () => {
      set({ tutorialCompleted: true });
      const { startLetterSelection } = get();
      startLetterSelection();
    },

    startLetterSelection: () => {
      // Generate 6 random letters (the function already ensures good distribution)
      const letters = generateRandomLetters(6);
      
      set({
        gamePhase: "selecting",
        availableLetters: letters,
        selectedLetter: null
      });
    },

    selectStartingLetter: (letter: string) => {
      set({ selectedLetter: letter });
      const { startUnscrambling } = get();
      setTimeout(() => startUnscrambling(), 500);
    },

    startUnscrambling: () => {
      const { selectedLetter, difficultyTier, sessionId, round, score, timeLeft, lastRoundScore, lastRoundTime, benchmarkScore } = get();
      if (!selectedLetter) return;

      // Determine target difficulty tier based on performance
      const elapsedTime = lastRoundTime - timeLeft;
      const scoreGained = score - lastRoundScore;
      const adaptedTier = adaptDifficultyTier(
        difficultyTier,
        scoreGained,
        elapsedTime,
        benchmarkScore / 10, // Benchmark per round estimate
        10 // Expected time per round
      );

      try {
        // Get candidate words for the selected starting letter
        const candidateWords = getWordsByStartingLetter(selectedLetter);
        
        if (candidateWords.length === 0) {
          console.warn(`No words found for letter ${selectedLetter}, falling back to letter selection`);
          const { startLetterSelection } = get();
          startLetterSelection();
          return;
        }

        // Use AI-based difficulty engine to select word and generate scramble
        const wordWithDifficulty = selectWordAndScramble(
          candidateWords,
          selectedLetter,
          adaptedTier,
          sessionId,
          round
        );

        console.log('Selected word with difficulty:', {
          word: wordWithDifficulty.word,
          tier: wordWithDifficulty.tier,
          metrics: wordWithDifficulty.metrics
        });

        set({
          gamePhase: "unscrambling",
          currentWord: wordWithDifficulty.word,
          scrambledLetters: wordWithDifficulty.scrambledLetters,
          solutionProgress: [selectedLetter], // Initialize with the starting letter
          difficultyTier: wordWithDifficulty.tier,
          difficultyMetrics: wordWithDifficulty.metrics,
          round: round + 1,
          lastRoundScore: score,
          lastRoundTime: timeLeft
        });
      } catch (error) {
        console.error('Error in difficulty system:', error);
        // Fallback to simple mode if difficulty system fails
        const candidateWords = getWordsByStartingLetter(selectedLetter);
        if (candidateWords.length > 0) {
          const word = candidateWords[Math.floor(Math.random() * candidateWords.length)];
          // Follow the same contract as AI path: preserve first letter, scramble the rest
          const firstLetter = word[0].toUpperCase();
          const restOfWord = word.slice(1);
          const scrambledRest = scrambleWordSimple(restOfWord);
          const scrambled = [firstLetter, ...scrambledRest];
          
          set({
            gamePhase: "unscrambling",
            currentWord: word,
            scrambledLetters: scrambled,
            solutionProgress: [selectedLetter],
            difficultyTier: "easy",
            difficultyMetrics: null,
            round: round + 1,
            lastRoundScore: score,
            lastRoundTime: timeLeft
          });
        } else {
          const { startLetterSelection } = get();
          startLetterSelection();
        }
      }
    },

    clickLetter: (letter: string, index: number) => {
      const { solutionProgress } = get();

      // Don't allow clicking already used letters
      if (solutionProgress.includes(`${index}`)) return;

      const newProgress = [...solutionProgress, `${index}`];
      set({ solutionProgress: newProgress });
    },

    clearProgress: () => {
      const { selectedLetter } = get();
      set({ solutionProgress: selectedLetter ? [selectedLetter] : [] }); // Retain first letter
    },

    submitSolution: () => {
      const { solutionProgress, scrambledLetters, currentWord, addScore, addTime, validWords, selectedLetter, isSubmitting } = get();

      // Prevent multiple submissions
      if (isSubmitting) {
        console.log('Already submitting, ignoring duplicate click');
        return false;
      }

      set({ isSubmitting: true });

      console.log('Submit attempt:', {
        solutionProgress,
        scrambledLetters,
        selectedLetter,
        currentWord
      });

      // Must have at least 3 letters to be a valid word
      if (solutionProgress.length < 3) {
        console.log('Failed: too short', solutionProgress.length);
        set({ isSubmitting: false });
        return false;
      }

      // Handle mixed array: first element is the starting letter, rest are indices
      const solution = solutionProgress.map((item, index) => {
        return index === 0 ? item : scrambledLetters[parseInt(item)];
      }).join('');

      console.log('Formed solution word:', solution);

      // Check if this is a valid word (don't require it to match the target word)
      const isWordValid = isValidWord(solution);
      console.log('Is word valid?', isWordValid, 'for word:', solution);
      
      if (isWordValid) {
        // Verify the letters used are actually available
        const allAvailableLetters = [selectedLetter, ...scrambledLetters];
        const solutionLetters = solution.split('');
        const availableLettersCopy = [...allAvailableLetters];
        
        console.log('Available letters:', allAvailableLetters);
        console.log('Solution letters needed:', solutionLetters);
        
        // Check if we can form this word from available letters
        const canFormWord = solutionLetters.every(letter => {
          const index = availableLettersCopy.indexOf(letter);
          if (index !== -1) {
            availableLettersCopy.splice(index, 1); // Remove used letter
            return true;
          }
          console.log('Cannot find letter:', letter, 'in remaining:', availableLettersCopy);
          return false;
        });

        console.log('Can form word?', canFormWord);

        if (canFormWord) {
          console.log('SUCCESS: Valid word accepted!');
          // Valid solution using available letters with tier-based scoring!
          const { difficultyTier } = get();
          const basePoints = solution.length;
          const tierMultiplier = getTierMultiplier(difficultyTier);
          const tierTimeBonus = getTierTimeBonus(difficultyTier);
          
          const finalPoints = Math.round(basePoints * tierMultiplier);
          const finalTimeBonus = basePoints * tierTimeBonus;

          console.log('Tier-based scoring:', {
            tier: difficultyTier,
            basePoints,
            tierMultiplier,
            finalPoints,
            tierTimeBonus,
            finalTimeBonus
          });

          addScore(finalPoints);
          addTime(finalTimeBonus);

          set({ validWords: [...validWords, solution] });

          // Play success sound
          const { playSuccess } = useAudio.getState();
          playSuccess();

          // Generate next word and reset submission flag
          setTimeout(() => {
            const { generateNextWord } = get();
            generateNextWord();
            set({ isSubmitting: false });
          }, 1000);

          return true;
        } else {
          console.log('Failed: cannot form word from available letters');
        }
      } else {
        console.log('Failed: word not in dictionary');
      }

      set({ isSubmitting: false });
      return false;
    },

    generateNextWord: () => {
      const { startLetterSelection } = get();
      startLetterSelection();
    },

    tick: () => {
      const { timeLeft, endGame } = get();

      if (timeLeft <= 1) {
        endGame();
      } else {
        set({ timeLeft: timeLeft - 1 });
      }
    },

    addScore: (points: number) => {
      set(state => ({ score: state.score + points }));
    },

    addTime: (seconds: number) => {
      set(state => ({ 
        timeLeft: Math.min(state.timeLeft + seconds, INITIAL_TIME + 60) // Cap at 3 minutes
      }));
    },

    endGame: () => {
      set({ gamePhase: "ended" });
    }
  }))
);