import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { generateRandomLetters } from "../letterGenerator";
import { isValidWord } from "../wordDictionary";
import { useAudio } from "./useAudio";

export type GamePhase = "ready" | "playing" | "ended";

interface LetterCard {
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
  
  // Cards
  availableCards: LetterCard[];
  selectedCards: LetterCard[];
  
  // Actions
  initializeGame: () => void;
  restartGame: () => void;
  selectCard: (cardId: string) => void;
  deselectCard: (cardId: string) => void;
  submitWord: (word: string) => Promise<boolean>;
  tick: () => void;
  addScore: (points: number) => void;
  addTime: (seconds: number) => void;
  endGame: () => void;
}

const INITIAL_TIME = 120; // 2 minutes
const INITIAL_BENCHMARK = 50; // Initial benchmark score
const CARD_POOL_SIZE = 100; // Total cards in the pool

export const useWordGame = create<WordGameState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    gamePhase: "ready",
    score: 0,
    timeLeft: INITIAL_TIME,
    benchmarkScore: INITIAL_BENCHMARK,
    validWords: [],
    availableCards: [],
    selectedCards: [],

    initializeGame: () => {
      const newCards = generateRandomLetters(CARD_POOL_SIZE);
      set({
        gamePhase: "playing",
        score: 0,
        timeLeft: INITIAL_TIME,
        validWords: [],
        availableCards: newCards,
        selectedCards: [],
        benchmarkScore: INITIAL_BENCHMARK
      });
    },

    restartGame: () => {
      const { initializeGame } = get();
      initializeGame();
    },

    selectCard: (cardId: string) => {
      const { availableCards, selectedCards } = get();
      
      if (selectedCards.length >= 14) return;
      
      const card = availableCards.find(c => c.id === cardId);
      if (!card) return;

      set({
        availableCards: availableCards.filter(c => c.id !== cardId),
        selectedCards: [...selectedCards, card]
      });
    },

    deselectCard: (cardId: string) => {
      const { selectedCards, availableCards } = get();
      
      const card = selectedCards.find(c => c.id === cardId);
      if (!card) return;

      set({
        selectedCards: selectedCards.filter(c => c.id !== cardId),
        availableCards: [...availableCards, card]
      });
    },

    submitWord: async (word: string) => {
      const { selectedCards, validWords, availableCards } = get();
      
      // Check if word can be formed from selected cards
      const wordLetters = word.split('');
      const usedCards: LetterCard[] = [];
      const remainingSelected = [...selectedCards];
      
      for (const letter of wordLetters) {
        const cardIndex = remainingSelected.findIndex(c => c.letter === letter);
        if (cardIndex === -1) {
          // Can't form this word with selected letters
          return false;
        }
        usedCards.push(remainingSelected[cardIndex]);
        remainingSelected.splice(cardIndex, 1);
      }

      // Validate word
      if (!isValidWord(word)) {
        return false;
      }

      // Word is valid! Update game state
      const points = word.length;
      const timeBonus = points * 5;
      
      // Generate new cards to replace used ones
      const newCards = generateRandomLetters(usedCards.length);
      
      set(state => ({
        score: state.score + points,
        timeLeft: Math.min(state.timeLeft + timeBonus, INITIAL_TIME + 60), // Cap at 3 minutes
        validWords: [...validWords, word],
        selectedCards: remainingSelected,
        availableCards: [...availableCards, ...newCards]
      }));

      // Play success sound
      const { playSuccess } = useAudio.getState();
      playSuccess();

      return true;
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
        timeLeft: Math.min(state.timeLeft + seconds, INITIAL_TIME + 60) 
      }));
    },

    endGame: () => {
      set({ gamePhase: "ended" });
    }
  }))
);
