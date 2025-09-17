// Types for the difficulty evaluation system

export type DifficultyTier = "easy" | "medium" | "hard" | "insane";

export interface DifficultyMetrics {
  lengthScore: number;
  rarityScore: number; 
  patternScore: number;
  scrambleScore: number;
  totalScore: number;
}

export interface ScrambleMetrics {
  complexity: number;
  preservedBigrams: number;
  derangementDistance: number;
}

export interface WordWithDifficulty {
  word: string;
  scrambledLetters: string[];
  tier: DifficultyTier;
  metrics: DifficultyMetrics;
  scrambleMetrics: ScrambleMetrics;
}

export interface TierThresholds {
  easy: { min: number; max: number };
  medium: { min: number; max: number };
  hard: { min: number; max: number };
  insane: { min: number; max: number };
}