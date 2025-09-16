// Deterministic random number generator for fair, reproducible difficulty

/**
 * Simple hash function to convert strings to numbers
 */
export function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

/**
 * Mulberry32 seeded random number generator
 * Provides deterministic random numbers from a seed
 */
export class SeededRng {
  private state: number;

  constructor(seed: number) {
    this.state = seed;
  }

  /**
   * Generate next random number between 0 and 1
   */
  next(): number {
    this.state |= 0;
    this.state = this.state + 0x6D2B79F5 | 0;
    let t = Math.imul(this.state ^ this.state >>> 15, 1 | this.state);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  /**
   * Generate random integer between min (inclusive) and max (exclusive)
   */
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min)) + min;
  }

  /**
   * Shuffle array in-place using Fisher-Yates algorithm
   */
  shuffle<T>(array: T[]): T[] {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = this.nextInt(0, i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
}

/**
 * Generate a deterministic seed for a game session
 */
export function generateGameSeed(sessionId: string, round: number, letter: string): number {
  const seedString = `${sessionId}-${round}-${letter}`;
  return hashString(seedString);
}

/**
 * Generate a deterministic seed based on word and tier
 * Ensures the same word with same tier always produces the same scramble
 */
export function generateWordSeed(word: string, tier: string): number {
  const seedString = `word:${word.toUpperCase()}-tier:${tier}`;
  return hashString(seedString);
}