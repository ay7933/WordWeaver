import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { generateRandomLetters } from "../letterGenerator";
import { isValidWord } from "../wordDictionary";
import { useAudio } from "./useAudio";

export type GamePhase = "ready" | "picking" | "revealing" | "playing" | "ended";

interface LetterCard {
  id: string;
  letter: string;
}

interface FaceDownCard {
  id: string;
  letter: string; // Hidden until picked
  isPicked: boolean; // Whether this card has been picked
}

interface WordGameState {
  // Game state
  gamePhase: GamePhase;
  score: number;
  timeLeft: number;
  benchmarkScore: number;
  validWords: string[];
  
  // Cards
  faceDownCards: FaceDownCard[]; // Cards to pick from
  pickedCards: LetterCard[]; // Cards picked but not revealed
  availableCards: LetterCard[]; // Available for word formation
  selectedCards: LetterCard[]; // Selected for current word
  currentWord: string[]; // Current word being formed
  
  // Actions
  initializeGame: () => void;
  restartGame: () => void;
  pickFaceDownCard: (cardId: string) => void;
  startPlaying: () => void;
  selectCard: (cardId: string) => void;
  deselectCard: (cardId: string) => void;
  addLetterToWord: (cardId: string) => void;
  removeLetterFromWord: (index: number) => void;
  clearCurrentWord: () => void;
  submitCurrentWord: () => Promise<boolean>;
  submitWord: (word: string) => Promise<boolean>;
  tick: () => void;
  addScore: (points: number) => void;
  addTime: (seconds: number) => void;
  endGame: () => void;
}

const INITIAL_TIME = 120; // 2 minutes
const INITIAL_BENCHMARK = 50; // Initial benchmark score
const FACE_DOWN_POOL_SIZE = 50; // Total face-down cards to pick from
const HAND_SIZE = 14; // Cards in hand

export const useWordGame = create<WordGameState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    gamePhase: "ready",
    score: 0,
    timeLeft: INITIAL_TIME,
    benchmarkScore: INITIAL_BENCHMARK,
    validWords: [],
    faceDownCards: [],
    pickedCards: [],
    availableCards: [],
    selectedCards: [],
    currentWord: [],

    initializeGame: () => {
      const cards = generateRandomLetters(FACE_DOWN_POOL_SIZE);
      const faceDownCards = cards.map(card => ({
        ...card,
        isPicked: false
      }));
      set({
        gamePhase: "picking",
        score: 0,
        timeLeft: INITIAL_TIME,
        validWords: [],
        faceDownCards,
        pickedCards: [],
        availableCards: [],
        selectedCards: [],
        benchmarkScore: INITIAL_BENCHMARK
      });
    },

    restartGame: () => {
      const { initializeGame } = get();
      initializeGame();
    },

    pickFaceDownCard: (cardId: string) => {
      const { faceDownCards, pickedCards } = get();
      
      if (pickedCards.length >= HAND_SIZE) return;
      
      const card = faceDownCards.find(c => c.id === cardId);
      if (!card || card.isPicked) return;

      // Mark the card as picked in the grid
      const updatedFaceDownCards = faceDownCards.map(c => 
        c.id === cardId ? { ...c, isPicked: true } : c
      );
      
      // Add to picked cards list
      const newPickedCards = [...pickedCards, { id: card.id, letter: card.letter }];

      set({
        faceDownCards: updatedFaceDownCards,
        pickedCards: newPickedCards
      });

      // Automatically start playing when hand is full
      if (newPickedCards.length >= HAND_SIZE) {
        setTimeout(() => {
          const { startPlaying } = get();
          startPlaying();
        }, 500); // Small delay for animation
      }
    },

    startPlaying: () => {
      const { pickedCards } = get();
      set({
        gamePhase: "playing",
        availableCards: pickedCards,
        pickedCards: [],
        currentWord: []
      });
    },

    addLetterToWord: (cardId: string) => {
      const { availableCards, currentWord } = get();
      const card = availableCards.find(c => c.id === cardId);
      if (!card) return;

      set({
        currentWord: [...currentWord, card.letter]
      });
    },

    removeLetterFromWord: (index: number) => {
      const { currentWord } = get();
      set({
        currentWord: currentWord.filter((_, i) => i !== index)
      });
    },

    clearCurrentWord: () => {
      set({ currentWord: [] });
    },

    submitCurrentWord: async () => {
      const { currentWord, submitWord } = get();
      const word = currentWord.join('');
      const success = await submitWord(word);
      if (success) {
        set({ currentWord: [] });
      }
      return success;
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
      const { validWords, availableCards } = get();
      
      console.log(`Attempting to submit word: "${word}"`);
      console.log(`Available cards:`, availableCards.map(c => c.letter));
      
      // Check if word can be formed from available cards
      const wordLetters = word.split('');
      const usedCards: LetterCard[] = [];
      const remainingAvailable = [...availableCards];
      
      for (const letter of wordLetters) {
        const cardIndex = remainingAvailable.findIndex(c => c.letter === letter);
        if (cardIndex === -1) {
          console.log(`❌ Word "${word}" REJECTED: Missing letter "${letter}"`);
          console.log(`Available letters: ${remainingAvailable.map(c => c.letter).join(', ')}`);
          return false;
        }
        usedCards.push(remainingAvailable[cardIndex]);
        remainingAvailable.splice(cardIndex, 1);
      }

      console.log(`✓ All letters available for word "${word}"`);
      
      // Validate word
      const isWordValid = isValidWord(word);
      console.log(`Dictionary check for "${word}": ${isWordValid ? '✓ VALID' : '❌ NOT FOUND'}`);
      
      if (!isWordValid) {
        return false;
      }

      // Word is valid! Update game state
      console.log(`🎉 Word "${word}" ACCEPTED! Score: ${word.length} points, Time bonus: ${word.length * 5} seconds`);
      
      const points = word.length;
      const timeBonus = points * 5;
      
      // Generate new cards to replace used ones
      const newCards = generateRandomLetters(usedCards.length);
      
      set(state => ({
        score: state.score + points,
        timeLeft: Math.min(state.timeLeft + timeBonus, INITIAL_TIME + 60), // Cap at 3 minutes
        validWords: [...validWords, word],
        availableCards: [...remainingAvailable, ...newCards]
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
