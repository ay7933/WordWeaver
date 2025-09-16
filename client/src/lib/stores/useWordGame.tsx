import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { generateRandomLetters } from "../letterGenerator";
import { isValidWord } from "../wordDictionary";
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

  // Difficulty progression
  difficultyLevel: number; // Current difficulty level (1-5)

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

// Word dictionary organized by starting letter and difficulty
const WORD_DICTIONARY: Record<string, Record<number, string[]>> = {
  'A': {
    1: ['APPLE', 'ABOUT', 'AFTER', 'AGAIN', 'ALONE'],
    2: ['ANIMAL', 'AROUND', 'ALMOST', 'ALWAYS', 'ANSWER'],
    3: ['ANOTHER', 'AMAZING', 'AWESOME', 'ATTEMPT', 'ACADEMY'],
    4: ['ABSOLUTE', 'ADORABLE', 'ADVANCED', 'ABSTRACT', 'ACQUIRED'],
    5: ['ADVENTURE', 'ALGORITHM', 'ASTRONAUT', 'ADVANTAGE', 'AUTOMATIC']
  },
  'B': {
    1: ['BRAIN', 'BREAD', 'BRING', 'BUILD', 'BEACH'],
    2: ['BETTER', 'BEFORE', 'BECOME', 'BEHIND', 'BRANCH'],
    3: ['BROTHER', 'BETWEEN', 'BALANCE', 'BENEFIT', 'BREATHE'],
    4: ['BUSINESS', 'BIRTHDAY', 'TOGETHER', 'BREAKFAST', 'BEAUTIFUL'],
    5: ['BUTTERFLY', 'BREAKDOWN', 'BASKETBALL', 'BREAKTHROUGH', 'BLACKBOARD']
  },
  'C': {
    1: ['CHAIR', 'CHILD', 'CLOUD', 'CLEAN', 'CLOSE'],
    2: ['CHANGE', 'CHOOSE', 'CREATE', 'COUPLE', 'CORNER'],
    3: ['CHICKEN', 'COMPANY', 'CONTROL', 'COMPARE', 'COLLEGE'],
    4: ['COMPUTER', 'CONTINUE', 'CHILDREN', 'CALENDAR', 'CREATIVE'],
    5: ['CHOCOLATE', 'CHRISTMAS', 'CELEBRATE', 'CHALLENGE', 'COMMUNITY']
  },
  'D': {
    1: ['DANCE', 'DREAM', 'DRINK', 'DRIVE', 'DEATH'],
    2: ['DINNER', 'DOUBLE', 'DANGER', 'DECIDE', 'DIRECT'],
    3: ['DEVELOP', 'DISPLAY', 'DELIVER', 'DIVORCE', 'DESTROY'],
    4: ['DAUGHTER', 'DECISION', 'DISCOVER', 'DOWNLOAD', 'DELIVERY'],
    5: ['DANGEROUS', 'DEPARTMENT', 'DEVELOPMENT', 'DISCUSSION', 'DESCRIPTION']
  },
  'E': {
    1: ['EARLY', 'EARTH', 'ENJOY', 'EVERY', 'EXTRA'],
    2: ['ENERGY', 'ENOUGH', 'ELEVEN', 'EXPERT', 'ESCAPE'],
    3: ['EVENING', 'EXAMPLE', 'EXPLAIN', 'EXPLORE', 'EMOTION'],
    4: ['ELEPHANT', 'ELEVATOR', 'ELECTION', 'EXERCISE', 'EVERYONE'],
    5: ['EDUCATION', 'EMERGENCY', 'EQUIPMENT', 'EXCELLENT', 'EVERYTHING']
  },
  'F': {
    1: ['FRUIT', 'FRESH', 'FRONT', 'FIRST', 'FIGHT'],
    2: ['FAMILY', 'FINGER', 'FOLLOW', 'FRIEND', 'FROZEN'],
    3: ['FREEDOM', 'FISHING', 'FASHION', 'FEATURE', 'FOREIGN'],
    4: ['FACEBOOK', 'FINISHED', 'FESTIVAL', 'FOOTBALL', 'FUNCTION'],
    5: ['FANTASTIC', 'FURNITURE', 'FORBIDDEN', 'FORMATION', 'FORTABLE']
  },
  'G': {
    1: ['GLASS', 'GREEN', 'GREAT', 'GROUP', 'GUESS'],
    2: ['GARDEN', 'GROUND', 'GOLDEN', 'GUITAR', 'GLOBAL'],
    3: ['GENERAL', 'GROWING', 'GEORGIA', 'GALLERY', 'GROCERY'],
    4: ['GENERATE', 'GRAPHICS', 'GRADUATE', 'GEOMETRY', 'GRACEFUL'],
    5: ['GEOGRAPHY', 'GUARANTEE', 'GATHERING', 'GOVERNMENT', 'GENERATOR']
  },
  'H': {
    1: ['HAPPY', 'HOUSE', 'HEART', 'HORSE', 'HEAVY'],
    2: ['HEALTH', 'HAPPEN', 'HUNGRY', 'HONEST', 'HIDDEN'],
    3: ['HISTORY', 'HOLIDAY', 'HELPFUL', 'HARMONY', 'HARVEST'],
    4: ['HOSPITAL', 'HOMEWORK', 'HARDWARE', 'HEADLINE', 'HUMANITY'],
    5: ['HAPPINESS', 'HAMBURGER', 'HALLOWEEN', 'HIGHLIGHT', 'HISTOGRAM']
  },
  'I': {
    1: ['INDIA', 'IMAGE', 'ISSUE', 'IDEAL', 'INNER'],
    2: ['INDEED', 'ISLAND', 'INCOME', 'INSIDE', 'IMPACT'],
    3: ['IMPROVE', 'INITIAL', 'INSTEAD', 'IMAGINE', 'INVOLVE'],
    4: ['INTERNET', 'INCREASE', 'INTEREST', 'INNOCENT', 'INDUSTRY'],
    5: ['IMPORTANT', 'INTERVIEW', 'INFLUENCE', 'INVISIBLE', 'IMMEDIATE']
  },
  'J': {
    1: ['JAPAN', 'JOINT', 'JUICE', 'JUDGE', 'JEANS'],
    2: ['JUNIOR', 'JUNGLE', 'JERSEY', 'JEWISH', 'JACKET'],
    3: ['JOURNEY', 'JUSTICE', 'JEALOUS', 'JACKSON', 'JANUARY'],
    4: ['JAPANESE', 'JUDGMENT', 'JEWELLERY', 'JOKINGLY', 'JUVENILE'],
    5: ['JURISDICTION', 'JOURNALISM', 'JAVASCRIPT', 'JEOPARDIZE', 'JABBERWOCKY']
  },
  'K': {
    1: ['KEEPS', 'KNIFE', 'KNOCK', 'KNOWN', 'KENYA'],
    2: ['KILLED', 'KITCHEN', 'KOREAN', 'KIDNEY', 'KEEPER'],
    3: ['KEYBOARD', 'KINGDOM', 'KNOWING', 'KINDRED', 'KANSAS'],
    4: ['KNOWLEDGE', 'KINDHEART', 'KINDERGARTEN'],
    5: ['KALEIDOSCOPE', 'KNOWLEDGEABLE']
  },
  'L': {
    1: ['LIGHT', 'LEARN', 'LARGE', 'LEVEL', 'LOCAL'],
    2: ['LISTEN', 'LETTER', 'LITTLE', 'LIVING', 'LEADER'],
    3: ['LIBRARY', 'LEATHER', 'LOOKING', 'LOGICAL', 'LAPTOP'],
    4: ['LANGUAGE', 'LOCATION', 'LEARNING', 'LABORATORY', 'LIFETIME'],
    5: ['LITERATURE', 'LEADERSHIP', 'LOCOMOTIVE', 'LIGHTHOUSE', 'LEGISLATION']
  },
  'M': {
    1: ['MUSIC', 'MONEY', 'MOUSE', 'MONTH', 'MAGIC'],
    2: ['MARKET', 'MOMENT', 'MOTHER', 'MOVING', 'MENTAL'],
    3: ['MACHINE', 'MESSAGE', 'MEETING', 'MANAGER', 'MEDICAL'],
    4: ['MAGAZINE', 'MORNING', 'MATERIAL', 'MEMORIAL', 'MOUNTAIN'],
    5: ['MAGNIFICENT', 'MANAGEMENT', 'MATHEMATICS', 'MECHANICAL', 'METROPOLIS']
  },
  'N': {
    1: ['NIGHT', 'NORTH', 'NEVER', 'NEEDS', 'NOISE'],
    2: ['NATURE', 'NORMAL', 'NOTICE', 'NEARBY', 'NOBODY'],
    3: ['NETWORK', 'NOTHING', 'NUCLEAR', 'NATURAL', 'NERVOUS'],
    4: ['NATIONAL', 'NEGATIVE', 'NOTEBOOK', 'NEIGHBOR', 'NUMEROUS'],
    5: ['NECESSARY', 'NIGHTMARE', 'NEWSPAPER', 'NUTRITION', 'NAVIGATION']
  },
  'O': {
    1: ['OTHER', 'OFTEN', 'OCEAN', 'OWNER', 'ORDER'],
    2: ['OFFICE', 'ONLINE', 'ORANGE', 'OBJECT', 'OUTPUT'],
    3: ['OPERATE', 'OUTDOOR', 'OPINION', 'OBVIOUS', 'OFFICER'],
    4: ['ORIGINAL', 'ORDINARY', 'ORGANIZE', 'OFFICIAL', 'OPPOSITE'],
    5: ['OPERATION', 'OBJECTIVE', 'OTHERWISE', 'OPERATION', 'ORCHESTRA']
  },
  'P': {
    1: ['PARTY', 'PHONE', 'PLACE', 'PLANT', 'POWER'],
    2: ['PEOPLE', 'PICTURE', 'PLEASE', 'POLICY', 'PARENT'],
    3: ['PROGRAM', 'PERFECT', 'PROBLEM', 'PROJECT', 'PRIVATE'],
    4: ['POSITION', 'POSSIBLE', 'PERSONAL', 'PHYSICAL', 'PRACTICE'],
    5: ['POLITICAL', 'PRESIDENT', 'PROFESSOR', 'PRINCIPAL', 'PURCHASED']
  },
  'Q': {
    1: ['QUICK', 'QUIET', 'QUOTE', 'QUEEN', 'QUEST'],
    2: ['QUES', 'QUALITY', 'QUARTER', 'QUILTED', 'QUIVER'],
    3: ['QUESTION', 'QUICKLY', 'QUANTUM', 'QUALIFY', 'QUARREL'],
    4: ['QUANTITY', 'QUARTERS', 'QUENCHED', 'QUOTIENT', 'QUIETUDE'],
    5: ['QUESTIONS', 'QUARTERLY', 'QUADRATIC', 'QUOTATION', 'QUINTUPLE']
  },
  'R': {
    1: ['RIGHT', 'RADIO', 'READY', 'REACH', 'ROUND'],
    2: ['RECENT', 'RATHER', 'REASON', 'RESULT', 'RETURN'],
    3: ['RESPOND', 'RESPECT', 'REQUIRE', 'REGULAR', 'RECEIVE'],
    4: ['RESEARCH', 'REMEMBER', 'REGISTER', 'REPUBLIC', 'RESPONSE'],
    5: ['REPRESENT', 'RECOGNIZE', 'RECOMMEND', 'REFERENCE', 'RECEPTION']
  },
  'S': {
    1: ['SMALL', 'SORRY', 'STONE', 'SLEEP', 'SMILE'],
    2: ['SCHOOL', 'SHOULD', 'SYSTEM', 'SECOND', 'SIMPLE'],
    3: ['SUPPORT', 'SPECIAL', 'SERVICE', 'SUGGEST', 'SUBJECT'],
    4: ['STANDARD', 'STRATEGY', 'SECURITY', 'SHOULDER', 'SOFTWARE'],
    5: ['SOMETHING', 'SOMETIMES', 'STRUCTURE', 'SITUATION', 'STATEMENT']
  },
  'T': {
    1: ['TODAY', 'THINK', 'TABLE', 'TRADE', 'TRIAL'],
    2: ['THOUGH', 'TRAVEL', 'TRYING', 'TURKEY', 'TURNED'],
    3: ['THROUGH', 'THOUGHT', 'TEACHER', 'TONIGHT', 'TROUBLE'],
    4: ['TOGETHER', 'TRAINING', 'TERMINAL', 'TRANSFER', 'THINKING'],
    5: ['TECHNOLOGY', 'TREATMENT', 'TELEPHONE', 'TRADITION', 'THEREFORE']
  },
  'U': {
    1: ['UNDER', 'UNTIL', 'USING', 'UPPER', 'UNION'],
    2: ['UNLESS', 'UNIQUE', 'UPDATE', 'USEFUL', 'UNITED'],
    3: ['USUALLY', 'UNKNOWN', 'UPGRADE', 'ULTIMATE', 'UNUSUAL'],
    4: ['UNIVERSE', 'UMBRELLA', 'UNSIGNED', 'ULTIMATE', 'UPCOMING'],
    5: ['UNDERSTAND', 'UNIVERSITY', 'UNLIMITED', 'UNDERLYING', 'UNEXPECTED']
  },
  'V': {
    1: ['VALUE', 'VIDEO', 'VISIT', 'VOICE', 'VIRUS'],
    2: ['VISUAL', 'VOLUME', 'VARIES', 'VIEWER', 'VALLEY'],
    3: ['VERSION', 'VEHICLE', 'VIRTUAL', 'VILLAGE', 'VAMPIRE'],
    4: ['VACATION', 'VACATION', 'VALUABLE', 'VERTICAL', 'VICINITY'],
    5: ['VEGETABLE', 'VOCABULARY', 'VOLUNTEER', 'VERSATILE', 'VENEZUELA']
  },
  'W': {
    1: ['WATER', 'WORLD', 'WHITE', 'WATCH', 'WOMEN'],
    2: ['WINDOW', 'WINTER', 'WEIGHT', 'WONDER', 'WIZARD'],
    3: ['WEBSITE', 'WESTERN', 'WARNING', 'WELCOME', 'WITHOUT'],
    4: ['WHATEVER', 'WITHDRAW', 'WORKSHOP', 'WONDERFUL', 'WONDERFUL'],
    5: ['WATERMELON', 'WONDERFUL', 'WISCONSIN', 'WAREHOUSE', 'WALLPAPER']
  },
  'X': {
    1: ['XEROX'],
    2: ['XYLEM', 'XENON'],
    3: ['XYLOPHONE'],
    4: ['XEROGRAPHY'],
    5: ['XANTHOPHYLL']
  },
  'Y': {
    1: ['YOUNG', 'YEARS', 'YACHT', 'YOUTH', 'YIELD'],
    2: ['YELLOW', 'YONDER', 'YEARLY', 'YOGURT', 'YAWNED'],
    3: ['YOURSELF', 'YESTERDAY', 'YEARNING', 'YOUTHFUL'],
    4: ['YELLOWISH', 'YODELLING'],
    5: ['YELLOWSTONE']
  },
  'Z': {
    1: ['ZEBRA', 'ZEROS', 'ZONES'],
    2: ['ZIPPER', 'ZOMBIE', 'ZAPPED'],
    3: ['ZEALAND', 'ZESTFUL', 'ZOOLOGY'],
    4: ['ZEPPELIN', 'ZUCCHINI'],
    5: ['ZIMBABWE', 'ZOOLOGICAL']
  }
};

// Get words for a given starting letter and difficulty
function getWordsForLetter(letter: string, difficulty: number): string[] {
  const letterDict = WORD_DICTIONARY[letter.toUpperCase()];
  if (!letterDict) return [];

  const words = letterDict[difficulty] || [];
  return words.length > 0 ? words : (letterDict[1] || []);
}

// Scramble a word's letters
function scrambleWord(word: string): string[] {
  const letters = word.split('');
  // Fisher-Yates shuffle
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  return letters;
}

// Get difficulty level based on score
function getDifficultyLevel(score: number): number {
  if (score < 10) return 1;
  if (score < 25) return 2;
  if (score < 45) return 3;
  if (score < 70) return 4;
  return 5;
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

    difficultyLevel: 1,

    initializeGame: () => {
      set({
        gamePhase: "ready",
        score: 0,
        timeLeft: INITIAL_TIME,
        validWords: [],
        tutorialCompleted: false,
        selectedLetter: null,
        difficultyLevel: 1
      });
    },

    restartGame: () => {
      const { initializeGame } = get();
      initializeGame();
    },

    startTutorial: () => {
      const tutorialWord = TUTORIAL_WORDS[Math.floor(Math.random() * TUTORIAL_WORDS.length)];
      const scrambled = scrambleWord(tutorialWord);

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
      const { selectedLetter, score } = get();
      if (!selectedLetter) return;

      const difficulty = getDifficultyLevel(score);
      const words = getWordsForLetter(selectedLetter, difficulty);

      if (words.length === 0) {
        // Fallback to basic words if none found
        const fallback = getWordsForLetter(selectedLetter, 1);
        if (fallback.length === 0) {
          const { startLetterSelection } = get();
          startLetterSelection();
          return;
        }
      }

      const availableWords = words.length > 0 ? words : getWordsForLetter(selectedLetter, 1);
      const word = availableWords[Math.floor(Math.random() * availableWords.length)];
      const scrambled = scrambleWord(word);

      set({
        gamePhase: "unscrambling",
        currentWord: word,
        scrambledLetters: scrambled,
        solutionProgress: [selectedLetter], // Initialize with the starting letter
        difficultyLevel: difficulty
      });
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
          // Valid solution using available letters!
          const points = solution.length;
          const timeBonus = points * 3; // Slightly reduced bonus since any word works

          addScore(points);
          addTime(timeBonus);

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