// Main exports for difficulty evaluation system

export * from './types';
export * from './engine';
export { generateGameSeed, generateWordSeed } from './seededRng';

// Main API function for easy integration
export { selectWordAndScramble, adaptDifficultyTier, scoreWord, classifyTier } from './engine';