// Word scrambling logic with tier-appropriate complexity

import { DifficultyTier, ScrambleMetrics } from './types';
import { SeededRng } from './seededRng';
import { COMMON_BIGRAMS } from './frequency';

/**
 * Calculate derangement distance - how far letters moved from original positions
 */
function calculateDerangementDistance(original: string[], scrambled: string[]): number {
  let totalDistance = 0;
  for (let i = 0; i < original.length; i++) {
    const originalLetter = original[i];
    const newIndex = scrambled.indexOf(originalLetter);
    if (newIndex !== -1) {
      totalDistance += Math.abs(i - newIndex);
    }
  }
  return totalDistance / original.length;
}

/**
 * Count preserved bigrams between original and scrambled
 */
function countPreservedBigrams(original: string, scrambled: string): number {
  let preserved = 0;
  const originalUpper = original.toUpperCase();
  const scrambledUpper = scrambled.toUpperCase();
  
  for (let i = 0; i < originalUpper.length - 1; i++) {
    const bigram = originalUpper.substring(i, i + 2);
    if (scrambledUpper.includes(bigram)) {
      preserved++;
    }
  }
  return preserved;
}

/**
 * Generate a true derangement where no letter stays in its original position
 * Uses deterministic algorithm for consistent results
 */
function generateDerangement(letters: string[], rng: SeededRng): string[] {
  if (letters.length <= 1) return [...letters];
  if (letters.length === 2) {
    // For 2 letters, swap them
    return [letters[1], letters[0]];
  }

  // Use a deterministic derangement algorithm
  const result = [...letters];
  const n = letters.length;
  
  // Start with a cycle that ensures no fixed points
  for (let i = 0; i < n; i++) {
    result[i] = letters[(i + 1) % n];
  }
  
  // Apply additional random swaps to increase complexity while maintaining derangement
  const swapCount = Math.floor(n / 2);
  for (let i = 0; i < swapCount; i++) {
    const pos1 = rng.nextInt(0, n);
    const pos2 = rng.nextInt(0, n);
    if (pos1 !== pos2) {
      [result[pos1], result[pos2]] = [result[pos2], result[pos1]];
    }
  }
  
  // Verify it's still a derangement and fix if needed
  for (let i = 0; i < n; i++) {
    if (result[i] === letters[i]) {
      // Find another position to swap with
      for (let j = 0; j < n; j++) {
        if (j !== i && result[j] !== letters[j] && result[i] !== letters[j] && result[j] !== letters[i]) {
          [result[i], result[j]] = [result[j], result[i]];
          break;
        }
      }
    }
  }
  
  return result;
}

/**
 * Generate scramble with specific complexity target
 */
function generateTargetedScramble(
  letters: string[],
  targetComplexity: number,
  maxAttempts: number,
  rng: SeededRng,
  enforceDerangement: boolean = false
): { scrambled: string[]; metrics: ScrambleMetrics } {
  let bestScramble = [...letters];
  let bestMetrics: ScrambleMetrics = {
    complexity: 0,
    preservedBigrams: 0,
    derangementDistance: 0
  };

  // For derangement enforcement, use specialized algorithm
  if (enforceDerangement) {
    const deranged = generateDerangement(letters, rng);
    const derangementDistance = calculateDerangementDistance(letters, deranged);
    const preservedBigrams = countPreservedBigrams(letters.join(''), deranged.join(''));
    const complexity = derangementDistance * 0.7 + (1 - preservedBigrams / Math.max(1, letters.length - 1)) * 0.3;

    return {
      scrambled: deranged,
      metrics: {
        complexity,
        preservedBigrams,
        derangementDistance
      }
    };
  }

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const candidate = rng.shuffle([...letters]);
    const derangementDistance = calculateDerangementDistance(letters, candidate);
    const preservedBigrams = countPreservedBigrams(letters.join(''), candidate.join(''));
    const complexity = derangementDistance * 0.7 + (1 - preservedBigrams / Math.max(1, letters.length - 1)) * 0.3;

    const metrics: ScrambleMetrics = {
      complexity,
      preservedBigrams,
      derangementDistance
    };

    // Check if this scramble is closer to target complexity
    if (Math.abs(complexity - targetComplexity) < Math.abs(bestMetrics.complexity - targetComplexity)) {
      bestScramble = candidate;
      bestMetrics = metrics;
    }

    // Early exit if we hit the target closely
    if (Math.abs(complexity - targetComplexity) < 0.1) {
      break;
    }
  }

  return { scrambled: bestScramble, metrics: bestMetrics };
}

/**
 * Scramble word according to difficulty tier
 * First letter stays in place, rest are scrambled with tier-appropriate complexity
 */
export function scrambleWord(
  word: string,
  tier: DifficultyTier,
  rng: SeededRng
): { letters: string[]; scrambleMetrics: ScrambleMetrics } {
  if (word.length <= 1) {
    return {
      letters: word.split(''),
      scrambleMetrics: { complexity: 0, preservedBigrams: 0, derangementDistance: 0 }
    };
  }

  const letters = word.toUpperCase().split('');
  const firstLetter = letters[0];
  const restLetters = letters.slice(1);

  // Define complexity targets for each tier
  const complexityTargets = {
    easy: 0.3,    // Minimal shuffling
    medium: 0.6,  // Moderate shuffling  
    hard: 0.9     // Maximum shuffling
  };

  const targetComplexity = complexityTargets[tier];
  
  // Generate scramble for the rest of the letters
  // For hard tier, enforce true derangement (no letter in original position)
  const enforceDerangement = tier === "hard";
  const { scrambled, metrics } = generateTargetedScramble(
    restLetters,
    targetComplexity,
    20, // max attempts
    rng,
    enforceDerangement
  );

  // Combine first letter with scrambled rest
  const finalScramble = [firstLetter, ...scrambled];

  return {
    letters: finalScramble,
    scrambleMetrics: metrics
  };
}

/**
 * Estimate scramble complexity potential for a word
 * Used in difficulty scoring before actual scrambling
 */
export function estimateScramblePotential(word: string): number {
  if (word.length <= 2) return 0;

  const letters = word.toUpperCase().split('').slice(1); // Exclude first letter
  const uniqueLetters = new Set(letters).size;
  const totalLetters = letters.length;
  
  // Words with more unique letters have higher scramble potential
  const uniquenessRatio = uniqueLetters / totalLetters;
  
  // Count common bigrams that might make unscrambling easier
  let commonBigrams = 0;
  for (let i = 0; i < word.length - 1; i++) {
    const bigram = word.substring(i, i + 2).toUpperCase();
    if (COMMON_BIGRAMS.has(bigram)) {
      commonBigrams++;
    }
  }
  
  const bigramComplexity = 1 - (commonBigrams / Math.max(1, word.length - 1));
  
  // Combine factors
  return (uniquenessRatio * 0.6 + bigramComplexity * 0.4);
}