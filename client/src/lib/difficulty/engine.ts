// Main difficulty evaluation engine

import { DifficultyTier, DifficultyMetrics, WordWithDifficulty, TierThresholds } from './types';
import { getLetterRarityScore, getPatternComplexity } from './frequency';
import { SeededRng, generateGameSeed, generateWordSeed } from './seededRng';
import { scrambleWord, estimateScramblePotential } from './scrambler';

/**
 * Score a word across multiple difficulty factors
 * Returns normalized score between 0 and 1
 */
export function scoreWord(word: string): DifficultyMetrics {
  const upperWord = word.toUpperCase();
  
  // Length score: normalized to target range 4-7 letters
  const lengthScore = Math.min(1, Math.max(0, (word.length - 3) / 7));
  
  // Rarity score: average letter rarity
  const rarityScore = upperWord
    .split('')
    .reduce((sum, letter) => sum + getLetterRarityScore(letter), 0) / word.length;
  
  // Pattern complexity score
  const patternScore = getPatternComplexity(word);
  
  // Scramble potential score
  const scrambleScore = estimateScramblePotential(word);
  
  // Weighted total score - adjusted to emphasize factors that make words more challenging
  const totalScore = (
    lengthScore * 0.30 +    // Increased weight for length (longer words = harder)
    rarityScore * 0.40 +    // Increased weight for rare letters 
    patternScore * 0.20 +   // Reduced pattern weight 
    scrambleScore * 0.10    // Reduced scramble weight (less important than word complexity)
  );

  return {
    lengthScore,
    rarityScore,
    patternScore,
    scrambleScore,
    totalScore: Math.min(1, Math.max(0, totalScore))
  };
}

/**
 * Get fixed global tier thresholds for deterministic classification
 * Same word will always get same tier across all sessions
 * Adjusted for better tier distribution and more challenging medium tier
 */
export function getFixedTierThresholds(): TierThresholds {
  return {
    easy: { min: 0, max: 0.3 },      // Reduced easy range to 30%
    medium: { min: 0.3, max: 0.65 }, // Expanded medium range, higher floor
    hard: { min: 0.65, max: 0.85 },  // High threshold for hard
    insane: { min: 0.85, max: 1 }    // Extremely difficult words
  };
}

/**
 * Classify word into difficulty tier based on score using fixed thresholds
 * Ensures deterministic classification - same word always gets same tier
 * Updated thresholds for better tier distribution
 */
export function classifyTier(score: number): DifficultyTier {
  if (score <= 0.3) return "easy";   // Tighter easy threshold
  if (score <= 0.65) return "medium"; // Higher medium threshold  
  if (score <= 0.85) return "hard";  // High threshold for hard
  return "insane";  // Extremely difficult words
}

/**
 * Filter words by target tier using fixed thresholds
 */
function filterWordsByTier(
  candidates: Array<{ word: string; score: number }>,
  targetTier: DifficultyTier
): Array<{ word: string; score: number }> {
  const thresholds = getFixedTierThresholds();
  const tierRange = thresholds[targetTier];
  return candidates.filter(({ score }) => 
    score >= tierRange.min && score <= tierRange.max
  );
}

/**
 * Select word near tier median for consistent difficulty
 */
function selectWordNearMedian(
  candidates: Array<{ word: string; score: number }>,
  rng: SeededRng
): { word: string; score: number } {
  if (candidates.length === 0) {
    throw new Error("No candidates available");
  }

  // Sort by score and pick from middle range
  const sorted = candidates.sort((a, b) => a.score - b.score);
  const medianStart = Math.floor(sorted.length * 0.4);
  const medianEnd = Math.floor(sorted.length * 0.6);
  const medianCandidates = sorted.slice(medianStart, medianEnd + 1);
  
  if (medianCandidates.length === 0) {
    return sorted[Math.floor(sorted.length / 2)];
  }

  const index = rng.nextInt(0, medianCandidates.length);
  return medianCandidates[index];
}

/**
 * Main function: select word and generate scramble for given starting letter
 */
export function selectWordAndScramble(
  candidateWords: string[],
  startingLetter: string,
  targetTier: DifficultyTier,
  sessionId: string,
  round: number
): WordWithDifficulty {
  const upperLetter = startingLetter.toUpperCase();
  
  // Filter words by starting letter
  const letterWords = candidateWords.filter(word => 
    word.toUpperCase().startsWith(upperLetter) && word.length >= 3
  );

  if (letterWords.length === 0) {
    throw new Error(`No words found starting with ${upperLetter}`);
  }

  // Score all candidate words
  const scoredWords = letterWords.map(word => ({
    word,
    score: scoreWord(word).totalScore
  }));

  // Filter by target tier using fixed thresholds
  let tierCandidates = filterWordsByTier(scoredWords, targetTier);
  
  // Fallback: if no words in target tier, use all words
  if (tierCandidates.length === 0) {
    tierCandidates = scoredWords;
  }

  // Generate deterministic seed and RNG for word selection
  const selectionSeed = generateGameSeed(sessionId, round, upperLetter);
  const selectionRng = new SeededRng(selectionSeed);

  // Select word near tier median
  const selected = selectWordNearMedian(tierCandidates, selectionRng);
  
  // Generate detailed metrics
  const metrics = scoreWord(selected.word);
  
  // Classify actual tier using fixed thresholds
  const actualTier = classifyTier(selected.score);
  
  // Generate word-specific seed for scrambling to ensure deterministic scrambles
  const scrambleSeed = generateWordSeed(selected.word, actualTier);
  const scrambleRng = new SeededRng(scrambleSeed);
  
  // Generate scramble with word-specific seeding
  const { letters, scrambleMetrics } = scrambleWord(selected.word, actualTier, scrambleRng);

  return {
    word: selected.word,
    scrambledLetters: letters,
    tier: actualTier,
    metrics,
    scrambleMetrics
  };
}

/**
 * Determine next difficulty tier based on player performance
 */
export function adaptDifficultyTier(
  currentTier: DifficultyTier,
  playerScore: number,
  timeElapsed: number,
  benchmarkScore: number,
  benchmarkTime: number
): DifficultyTier {
  const performanceRatio = (playerScore / Math.max(1, benchmarkScore)) * 
                          (benchmarkTime / Math.max(1, timeElapsed));

  // Adjust tier based on performance vs benchmark
  if (performanceRatio > 1.2) {
    // Player performing well above benchmark - increase difficulty
    if (currentTier === "easy") return "medium";
    if (currentTier === "medium") return "hard";
    return "hard";
  } else if (performanceRatio < 0.8) {
    // Player performing below benchmark - decrease difficulty
    if (currentTier === "hard") return "medium";
    if (currentTier === "medium") return "easy";
    return "easy";
  }

  // Keep current tier if performance is within normal range
  return currentTier;
}

/**
 * Test function to verify deterministic behavior
 * Can be called from browser console for verification
 */
export function testDeterminism() {
  console.log('=== Testing Deterministic Difficulty System ===');
  
  const testWords = ['HOUSE', 'CAT', 'EXTRAORDINARY', 'RHYTHM'];
  const testLetter = 'H';
  
  // Test 1: Same word always gets same tier
  console.log('\\n1. Testing deterministic tier classification:');
  testWords.forEach(word => {
    const score1 = scoreWord(word).totalScore;
    const score2 = scoreWord(word).totalScore;
    const tier1 = classifyTier(score1);
    const tier2 = classifyTier(score2);
    
    console.log(`${word}: Score=${score1.toFixed(3)}, Tier=${tier1}, Consistent=${score1 === score2 && tier1 === tier2}`);
  });
  
  // Test 2: Same word+tier produces same scramble
  console.log('\\n2. Testing deterministic scrambling:');
  const testWord = 'HOUSE';
  const score = scoreWord(testWord).totalScore;
  const tier = classifyTier(score);
  
  console.log(`Testing word: ${testWord}, Tier: ${tier}`);
  
  // Generate multiple scrambles with same seed
  const scrambles: string[] = [];
  for (let i = 0; i < 3; i++) {
    const seed = generateWordSeed(testWord, tier);
    const rng = new SeededRng(seed);
    const { letters } = scrambleWord(testWord, tier, rng);
    scrambles.push(letters.join(''));
  }
  
  const allSame = scrambles.every(s => s === scrambles[0]);
  console.log(`Scrambles: ${scrambles.join(', ')}`);
  console.log(`All scrambles identical: ${allSame}`);
  
  // Test 3: Hard tier derangement
  console.log('\\n3. Testing hard tier derangement:');
  const hardTestWord = 'COMPLEX';
  const hardSeed = generateWordSeed(hardTestWord, 'hard');
  const hardRng = new SeededRng(hardSeed);
  const { letters: hardScrambled } = scrambleWord(hardTestWord, 'hard', hardRng);
  
  const original = hardTestWord.split('');
  console.log(`Original: ${original.join('')}`);
  console.log(`Scrambled: ${hardScrambled.join('')}`);
  
  // Check derangement (no letter except first in original position)
  let isDerangement = true;
  for (let i = 1; i < original.length; i++) {
    if (hardScrambled[i] === original[i]) {
      isDerangement = false;
      console.log(`Failed derangement at position ${i}: ${hardScrambled[i]} === ${original[i]}`);
    }
  }
  
  console.log(`First letter preserved: ${hardScrambled[0] === original[0]}`);
  console.log(`True derangement (rest): ${isDerangement}`);
  
  console.log('\\n=== Test Complete ===');
  return { testWords, scrambles, isDerangement };
}