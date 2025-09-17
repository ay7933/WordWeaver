import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { generateRandomLetters } from "../letterGenerator";
import { isValidWord, getWordsByStartingLetter, getLettersWithMinWordCount } from "../wordDictionary";
import { selectWordAndScramble, adaptDifficultyTier, generateGameSeed } from "../difficulty";
import { DifficultyTier, DifficultyMetrics } from "../difficulty/types";
import { useAudio } from "./useAudio";
import { PowerUp, ActivePowerUp, PowerUpRarity, selectRandomPowerUps, getRarityTierName } from "../powerups";

export type GamePhase = "ready" | "tutorial" | "selecting" | "unscrambling" | "ended";

interface StartingLetter {
  id: string;
  letter: string;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  currentProgress: number;
  unlocked: boolean;
  unlockedAt?: Date;
}

interface WordGameState {
  // Game state
  gamePhase: GamePhase;
  score: number;
  highScore: number; // Persistent high score across sessions
  timeLeft: number;
  benchmarkScore: number;
  validWords: string[];

  // Progression system
  level: number;
  experience: number;
  totalExperience: number;
  maxLevel: number;
  xpRequiredForNextLevel: number; // XP needed to reach next level
  
  // Gamification features
  streak: number; // Consecutive correct words
  maxStreak: number; // Longest streak achieved
  comboMultiplier: number; // Current combo multiplier (1.0x - 5.0x)
  achievements: Achievement[];
  
  // Performance tracking for feedback
  wordsThisSession: number;
  perfectWords: number; // Words solved without mistakes
  fastWords: number; // Words solved quickly (< 5 seconds)
  longestWordLength: number;
  rareLettersUsed: Set<string>; // Track rare letters used

  // Power-up system
  activePowerUps: ActivePowerUp[]; // Currently active power-ups
  pendingLevelUpChoice: PowerUp[] | null; // Power-ups to choose from when leveling up
  showLevelUpModal: boolean; // Whether to show level-up power-up selection
  levelUpRarity: PowerUpRarity | null; // Rarity tier for current level-up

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
  wordStartTime: number; // Track when word was started for timing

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

  // Progression system actions
  addExperience: (xp: number) => void;
  levelUp: () => void;
  updateStreak: (success: boolean) => void;
  updateComboMultiplier: () => void;
  resetCombo: () => void;
  checkAchievements: () => void;
  unlockAchievement: (achievementId: string) => void;

  // Performance tracking actions
  trackWordSolveTime: (timeSpent: number) => void;
  trackWordComplexity: (wordLength: number, letters: string[]) => void;

  // Power-up system actions
  activatePowerUp: (powerUp: PowerUp) => void;
  usePowerUp: (powerUpId: string) => void;
  updatePowerUpDurations: () => void;
  triggerLevelUpChoice: () => void;
  selectLevelUpPowerUp: (powerUp: PowerUp) => void;
  closeLevelUpModal: () => void;
}

const INITIAL_TIME = 60; // 1 minute
const INITIAL_BENCHMARK = 50; // Initial benchmark score
const TUTORIAL_WORDS = ["HELP", "GAME", "PLAY", "WORD", "LEARN"];

// Arcade-style progression system constants
const MAX_LEVEL = 11; // Level 11 = Insane mode
const COMBO_MAX_MULTIPLIER = 5.0;
const RARE_LETTERS = ['Q', 'X', 'Z', 'J', 'K']; // Less common letters

// Slightly slower progression XP thresholds - just a little longer to level up
const LEVEL_XP_THRESHOLDS = [
  0,   // Level 1
  50,  // Level 2  (was 30, about 5 medium words)
  120, // Level 3  (was 70)
  210, // Level 4  (was 120)
  320, // Level 5  (was 180)
  450, // Level 6  (was 250)
  600, // Level 7  (was 330)
  770, // Level 8  (was 420)
  960, // Level 9  (was 520)
  1170,// Level 10 (was 650)
  1400 // Level 11 (was 800)
];

// Get XP required to reach a specific level
function getTotalXpRequiredForLevel(level: number): number {
  if (level <= 1) return 0;
  if (level >= MAX_LEVEL) return LEVEL_XP_THRESHOLDS[MAX_LEVEL - 1]; // Fix off-by-one error
  return LEVEL_XP_THRESHOLDS[level - 1];
}

// Get XP needed for next level from current level
function getXpRequiredForLevel(level: number): number {
  if (level >= MAX_LEVEL) return 0;
  const currentLevelXp = getTotalXpRequiredForLevel(level);
  const nextLevelXp = getTotalXpRequiredForLevel(level + 1);
  return nextLevelXp - currentLevelXp;
}

// Get current level from total XP
function getLevelFromTotalXp(totalXp: number): number {
  for (let level = MAX_LEVEL; level >= 1; level--) {
    if (totalXp >= getTotalXpRequiredForLevel(level)) {
      return level;
    }
  }
  return 1;
}

// Initialize achievements
function createInitialAchievements(): Achievement[] {
  return [
    {
      id: 'first_word',
      name: 'First Steps',
      description: 'Complete your first word',
      icon: '🌟',
      requirement: 1,
      currentProgress: 0,
      unlocked: false
    },
    {
      id: 'word_streak_5',
      name: 'On Fire',
      description: 'Get a 5-word streak',
      icon: '🔥',
      requirement: 5,
      currentProgress: 0,
      unlocked: false
    },
    {
      id: 'word_streak_10',
      name: 'Unstoppable',
      description: 'Get a 10-word streak',
      icon: '⚡',
      requirement: 10,
      currentProgress: 0,
      unlocked: false
    },
    {
      id: 'long_word_6',
      name: 'Word Builder',
      description: 'Form a 6+ letter word',
      icon: '📏',
      requirement: 6,
      currentProgress: 0,
      unlocked: false
    },
    {
      id: 'long_word_8',
      name: 'Wordsmith',
      description: 'Form an 8+ letter word',
      icon: '🏗️',
      requirement: 8,
      currentProgress: 0,
      unlocked: false
    },
    {
      id: 'fast_solver',
      name: 'Speed Demon',
      description: 'Solve 10 words in under 5 seconds each',
      icon: '💨',
      requirement: 10,
      currentProgress: 0,
      unlocked: false
    },
    {
      id: 'rare_letters',
      name: 'Letter Hunter',
      description: 'Use all rare letters (Q, X, Z, J, K)',
      icon: '💎',
      requirement: 5,
      currentProgress: 0,
      unlocked: false
    },
    {
      id: 'perfect_game',
      name: 'Perfectionist',
      description: 'Solve 20 words without any mistakes',
      icon: '👑',
      requirement: 20,
      currentProgress: 0,
      unlocked: false
    },
    {
      id: 'level_10',
      name: 'Rising Star',
      description: 'Reach level 10',
      icon: '⭐',
      requirement: 10,
      currentProgress: 0,
      unlocked: false
    },
    {
      id: 'level_11_insane',
      name: 'Insane Master',
      description: 'Reach level 11 (Insane Mode)',
      icon: '🎯',
      requirement: 11,
      currentProgress: 0,
      unlocked: false
    }
  ];
}

// Generate unique session ID for deterministic seeding
function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Arcade-style scoring multipliers  
function getTierMultiplier(tier: DifficultyTier): number {
  switch (tier) {
    case "easy": return 1.0;
    case "medium": return 1.5;
    case "hard": return 2.0;
    case "insane": return 3.0;  // New insane tier multiplier
    default: return 1.0;
  }
}

// Arcade-style time bonuses per letter
function getTierTimeBonus(tier: DifficultyTier): number {
  switch (tier) {
    case "easy": return 3;    // 3 seconds per letter
    case "medium": return 4;  // 4 seconds per letter
    case "hard": return 5;    // 5 seconds per letter
    case "insane": return 6;  // 6 seconds per letter
    default: return 3;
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

// Load high score from localStorage
function loadHighScore(): number {
  try {
    const saved = localStorage.getItem('wordweaver-highscore');
    const parsed = saved ? parseInt(saved, 10) : 0;
    return Number.isFinite(parsed) ? parsed : 0; // Guard against NaN
  } catch {
    return 0;
  }
}

// Save high score to localStorage
function saveHighScore(score: number): void {
  try {
    localStorage.setItem('wordweaver-highscore', score.toString());
  } catch {
    // Silently fail if localStorage is not available
  }
}

export const useWordGame = create<WordGameState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    gamePhase: "ready",
    score: 0,
    highScore: loadHighScore(),
    timeLeft: INITIAL_TIME,
    benchmarkScore: INITIAL_BENCHMARK,
    validWords: [],

    // Progression system state
    level: 1,
    experience: 0,
    totalExperience: 0,
    maxLevel: MAX_LEVEL,
    xpRequiredForNextLevel: getXpRequiredForLevel(1),
    
    // Gamification features state
    streak: 0,
    maxStreak: 0,
    comboMultiplier: 1.0,
    achievements: createInitialAchievements(),
    
    // Performance tracking state
    wordsThisSession: 0,
    perfectWords: 0,
    fastWords: 0,
    longestWordLength: 0,
    rareLettersUsed: new Set(),

    // Power-up system state
    activePowerUps: [],
    pendingLevelUpChoice: null,
    showLevelUpModal: false,
    levelUpRarity: null,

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
    wordStartTime: 0,

    // AI-based difficulty system state
    difficultyTier: "easy",
    difficultyMetrics: null,
    sessionId: generateSessionId(),
    round: 0,
    lastRoundScore: 0,
    lastRoundTime: INITIAL_TIME,

    initializeGame: () => {
      set(state => ({
        gamePhase: "ready",
        score: 0,
        highScore: state.highScore, // Preserve high score across game resets
        timeLeft: INITIAL_TIME,
        validWords: [],
        tutorialCompleted: false,
        selectedLetter: null,
        
        // Reset progression system - player starts fresh each game
        level: 1,
        experience: 0,
        totalExperience: 0,
        xpRequiredForNextLevel: getXpRequiredForLevel(1),
        
        // Reset session-based gamification
        streak: 0,
        maxStreak: 0, // Reset max streak too
        comboMultiplier: 1.0,
        wordsThisSession: 0,
        perfectWords: 0,
        fastWords: 0,
        longestWordLength: 0,
        rareLettersUsed: new Set(),
        
        // Reset achievements to initial state
        achievements: createInitialAchievements(),
        
        // Reset power-up system
        activePowerUps: [],
        pendingLevelUpChoice: null,
        showLevelUpModal: false,
        levelUpRarity: null,
        
        difficultyTier: "easy",
        difficultyMetrics: null,
        sessionId: generateSessionId(),
        round: 0,
        lastRoundScore: 0,
        lastRoundTime: INITIAL_TIME
      }));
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
      const { selectedLetter, difficultyTier, sessionId, round, score, timeLeft, lastRoundScore, lastRoundTime, benchmarkScore, updatePowerUpDurations } = get();
      if (!selectedLetter) return;

      // Update power-up durations at start of new round
      updatePowerUpDurations();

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
          lastRoundTime: timeLeft,
          wordStartTime: Date.now() // Track when word was started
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
          // Valid solution using available letters with comprehensive gamification scoring!
          const { 
            difficultyTier, comboMultiplier, wordStartTime,
            addExperience, updateStreak, trackWordSolveTime, trackWordComplexity,
            checkAchievements
          } = get();
          
          const basePoints = solution.length;
          const tierMultiplier = getTierMultiplier(difficultyTier);
          const tierTimeBonus = getTierTimeBonus(difficultyTier);
          
          // Apply combo multiplier to base points
          const comboPoints = Math.round(basePoints * tierMultiplier * comboMultiplier);
          const finalTimeBonus = basePoints * tierTimeBonus;

          console.log('Comprehensive gamification scoring:', {
            tier: difficultyTier,
            basePoints,
            tierMultiplier,
            comboMultiplier,
            comboPoints,
            tierTimeBonus,
            finalTimeBonus
          });

          // Track solve time for achievements
          const solveTime = wordStartTime > 0 ? (Date.now() - wordStartTime) / 1000 : 0;
          trackWordSolveTime(solveTime);
          
          // Track word complexity for achievements
          trackWordComplexity(solution.length, solution.split(''));
          
          // Arcade-style XP rewards per difficulty
          const getArcadeXpReward = (tier: DifficultyTier, wordLength: number): number => {
            switch (tier) {
              case "easy": return 5 + (1 * wordLength);     // 5 XP + 1 XP per letter
              case "medium": return 8 + (2 * wordLength);   // 8 XP + 2 XP per letter
              case "hard": return 12 + (3 * wordLength);    // 12 XP + 3 XP per letter
              case "insane": return 20 + (5 * wordLength);  // 20 XP + 5 XP per letter
              default: return 5 + wordLength;
            }
          };
          
          const experienceGained = getArcadeXpReward(difficultyTier, solution.length);
          addExperience(experienceGained);
          
          // Update streak and combo system
          updateStreak(true);
          
          // Increment session counters
          set(state => ({
            wordsThisSession: state.wordsThisSession + 1,
            perfectWords: state.perfectWords + (solveTime > 0 && solveTime < 10 ? 1 : 0)
          }));
          
          // Check for newly unlocked achievements
          checkAchievements();

          addScore(comboPoints);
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
          // Reset combo on letter formation failure
          const { updateStreak } = get();
          updateStreak(false);
        }
      } else {
        console.log('Failed: word not in dictionary');
        // Reset combo on invalid word failure
        const { updateStreak } = get();
        updateStreak(false);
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
      const { activePowerUps } = get();
      let multiplier = 1;
      
      // Apply score multiplier effects
      activePowerUps.forEach(powerUp => {
        if (powerUp.powerUp.effect.type === "score_multiplier" && powerUp.powerUp.effect.value) {
          multiplier *= powerUp.powerUp.effect.value;
        }
        if (powerUp.powerUp.effect.type === "ultimate_combo" && powerUp.powerUp.effect.value) {
          multiplier *= powerUp.powerUp.effect.value;
        }
      });
      
      const finalPoints = Math.floor(points * multiplier);
      console.log('Adding score with power-up multipliers:', { points, multiplier, finalPoints });
      
      set(state => {
        const newScore = state.score + finalPoints;
        let newHighScore = state.highScore;
        
        // Update high score if current score exceeds it
        if (newScore > state.highScore) {
          newHighScore = newScore;
          saveHighScore(newScore);
        }
        
        return { 
          score: newScore,
          highScore: newHighScore
        };
      });
    },

    addTime: (seconds: number) => {
      set(state => ({ 
        timeLeft: Math.min(state.timeLeft + seconds, 90) // Arcade-style 90 second cap
      }));
    },

    endGame: () => {
      set({ gamePhase: "ended" });
    },

    // Progression system implementation
    addExperience: (xp: number) => {
      const { totalExperience, level, activePowerUps } = get();
      let xpMultiplier = 1;
      
      // Apply XP multiplier effects
      activePowerUps.forEach(powerUp => {
        if (powerUp.powerUp.effect.type === "double_xp") {
          xpMultiplier *= 2;
        }
      });
      
      const finalXp = Math.floor(xp * xpMultiplier);
      const newTotalXp = totalExperience + finalXp;
      const newLevel = getLevelFromTotalXp(newTotalXp);
      
      console.log('Adding XP with power-up multipliers:', { xp, xpMultiplier, finalXp, totalExperience, newTotalXp, level, newLevel });
      
      const currentLevelXp = getTotalXpRequiredForLevel(level);
      const nextLevelXp = getTotalXpRequiredForLevel(level + 1);
      const currentExperience = Math.max(0, newTotalXp - currentLevelXp);
      const xpForNextLevel = getXpRequiredForLevel(level);
      
      set({
        experience: currentExperience,
        totalExperience: newTotalXp,
        xpRequiredForNextLevel: xpForNextLevel
      });
      
      // Check for level up
      if (newLevel > level) {
        const { levelUp } = get();
        levelUp();
      }
    },

    levelUp: () => {
      const { level, maxLevel } = get();
      if (level < maxLevel) {
        const newLevel = level + 1;
        console.log('Level up!', { oldLevel: level, newLevel });
        
        const xpForNextLevel = getXpRequiredForLevel(newLevel);
        set({ 
          level: newLevel,
          xpRequiredForNextLevel: xpForNextLevel
        });
        
        // Check achievements for level milestones
        const { checkAchievements, triggerLevelUpChoice } = get();
        checkAchievements();
        
        // Trigger power-up selection
        triggerLevelUpChoice();
        
        // Play level up sound (if implemented)
        // TODO: Add level up sound effect
      }
    },

    updateStreak: (success: boolean) => {
      const { streak, maxStreak } = get();
      
      if (success) {
        const newStreak = streak + 1;
        const newMaxStreak = Math.max(maxStreak, newStreak);
        
        console.log('Streak updated:', { oldStreak: streak, newStreak, maxStreak: newMaxStreak });
        
        set({ 
          streak: newStreak, 
          maxStreak: newMaxStreak 
        });
        
        const { updateComboMultiplier, checkAchievements } = get();
        updateComboMultiplier();
        checkAchievements();
      } else {
        console.log('Streak broken:', { oldStreak: streak });
        const { resetCombo } = get();
        resetCombo();
      }
    },

    updateComboMultiplier: () => {
      const { streak } = get();
      // Combo multiplier increases every 3 consecutive words, max 5.0x
      const newMultiplier = Math.min(
        COMBO_MAX_MULTIPLIER, 
        1.0 + Math.floor(streak / 3) * 0.5
      );
      
      console.log('Combo multiplier updated:', { streak, multiplier: newMultiplier });
      set({ comboMultiplier: newMultiplier });
    },

    resetCombo: () => {
      console.log('Resetting combo and streak');
      set({ 
        streak: 0, 
        comboMultiplier: 1.0 
      });
    },

    checkAchievements: () => {
      const { 
        achievements, level, streak, maxStreak, longestWordLength,
        wordsThisSession, fastWords, perfectWords, rareLettersUsed
      } = get();
      
      const updatedAchievements = achievements.map(achievement => {
        if (achievement.unlocked) return achievement;
        
        let currentProgress = achievement.currentProgress;
        let shouldUnlock = false;
        
        switch (achievement.id) {
          case 'first_word':
            currentProgress = wordsThisSession;
            shouldUnlock = wordsThisSession >= 1;
            break;
          case 'word_streak_5':
            currentProgress = maxStreak;
            shouldUnlock = maxStreak >= 5;
            break;
          case 'word_streak_10':
            currentProgress = maxStreak;
            shouldUnlock = maxStreak >= 10;
            break;
          case 'long_word_6':
            currentProgress = longestWordLength;
            shouldUnlock = longestWordLength >= 6;
            break;
          case 'long_word_8':
            currentProgress = longestWordLength;
            shouldUnlock = longestWordLength >= 8;
            break;
          case 'fast_solver':
            currentProgress = fastWords;
            shouldUnlock = fastWords >= 10;
            break;
          case 'rare_letters':
            currentProgress = rareLettersUsed.size;
            shouldUnlock = rareLettersUsed.size >= 5;
            break;
          case 'perfect_game':
            currentProgress = perfectWords;
            shouldUnlock = perfectWords >= 20;
            break;
          case 'level_10':
            currentProgress = level;
            shouldUnlock = level >= 10;
            break;
          case 'level_25':
            currentProgress = level;
            shouldUnlock = level >= 25;
            break;
        }
        
        if (shouldUnlock && !achievement.unlocked) {
          const { unlockAchievement } = get();
          setTimeout(() => unlockAchievement(achievement.id), 100);
          return {
            ...achievement,
            currentProgress,
            unlocked: true,
            unlockedAt: new Date()
          };
        }
        
        return {
          ...achievement,
          currentProgress
        };
      });
      
      set({ achievements: updatedAchievements });
    },

    unlockAchievement: (achievementId: string) => {
      const { achievements } = get();
      const achievement = achievements.find(a => a.id === achievementId);
      
      if (achievement && !achievement.unlocked) {
        console.log('Achievement unlocked!', achievement);
        // TODO: Show achievement notification/animation
        // This would trigger a visual notification in the UI
      }
    },

    trackWordSolveTime: (timeSpent: number) => {
      if (timeSpent < 5) {
        set(state => ({ fastWords: state.fastWords + 1 }));
        console.log('Fast word solved in', timeSpent, 'seconds');
      }
    },

    trackWordComplexity: (wordLength: number, letters: string[]) => {
      const { longestWordLength, rareLettersUsed } = get();
      
      // Track longest word
      const newLongestLength = Math.max(longestWordLength, wordLength);
      
      // Track rare letters
      const newRareLetters = new Set(rareLettersUsed);
      letters.forEach(letter => {
        if (RARE_LETTERS.includes(letter.toUpperCase())) {
          newRareLetters.add(letter.toUpperCase());
        }
      });
      
      console.log('Tracking word complexity:', { 
        wordLength, 
        longestWordLength: newLongestLength,
        rareLetters: Array.from(newRareLetters)
      });
      
      set({ 
        longestWordLength: newLongestLength,
        rareLettersUsed: newRareLetters
      });
    },

    // Power-up system methods
    activatePowerUp: (powerUp: PowerUp) => {
      const { activePowerUps } = get();
      const newActivePowerUp: ActivePowerUp = {
        powerUp,
        remainingDuration: powerUp.effect.duration || 1,
        activated: true
      };
      
      console.log('Activating power-up:', powerUp.name);
      set({ 
        activePowerUps: [...activePowerUps, newActivePowerUp]
      });
    },

    usePowerUp: (powerUpId: string) => {
      const { activePowerUps, addTime, addScore } = get();
      const powerUp = activePowerUps.find(ap => ap.powerUp.id === powerUpId);
      
      if (!powerUp) return;
      
      console.log('Using power-up:', powerUp.powerUp.name);
      
      // Apply power-up effects
      switch (powerUp.powerUp.effect.type) {
        case "extra_time":
          if (powerUp.powerUp.effect.value) {
            addTime(powerUp.powerUp.effect.value);
          }
          break;
        case "mega_time_boost":
          if (powerUp.powerUp.effect.value) {
            addTime(powerUp.powerUp.effect.value);
          }
          break;
        case "shuffle_letters":
          // This will be handled by the UI component
          break;
        case "freeze_timer":
          // This will be handled by the game timer
          break;
        // Add more effects as needed
      }
      
      // Remove one-time use power-ups
      if (!powerUp.powerUp.effect.duration) {
        const updatedPowerUps = activePowerUps.filter(ap => ap.powerUp.id !== powerUpId);
        set({ activePowerUps: updatedPowerUps });
      }
    },

    updatePowerUpDurations: () => {
      const { activePowerUps } = get();
      const updatedPowerUps = activePowerUps
        .map(powerUp => ({
          ...powerUp,
          remainingDuration: powerUp.remainingDuration - 1
        }))
        .filter(powerUp => powerUp.remainingDuration > 0);
      
      set({ activePowerUps: updatedPowerUps });
    },

    triggerLevelUpChoice: () => {
      const { level } = get();
      const rarity = getRarityTierName(level);
      const powerUpChoices = selectRandomPowerUps(level, 2);
      
      console.log('Triggering level-up choice:', { level, rarity, choices: powerUpChoices.map(p => p.name) });
      
      set({
        pendingLevelUpChoice: powerUpChoices,
        showLevelUpModal: true,
        levelUpRarity: rarity === "max" ? "legendary" : rarity
      });
    },

    selectLevelUpPowerUp: (powerUp: PowerUp) => {
      const { activatePowerUp } = get();
      
      console.log('Selected level-up power-up:', powerUp.name);
      
      // Activate the selected power-up
      activatePowerUp(powerUp);
      
      // Close the level-up modal
      set({
        pendingLevelUpChoice: null,
        showLevelUpModal: false,
        levelUpRarity: null
      });
    },

    closeLevelUpModal: () => {
      set({
        showLevelUpModal: false,
        pendingLevelUpChoice: null,
        levelUpRarity: null
      });
    }
  }))
);