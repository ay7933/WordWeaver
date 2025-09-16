// English letter frequencies and common patterns for difficulty scoring

// Letter frequencies in English (from corpus analysis)
export const LETTER_FREQUENCIES: Record<string, number> = {
  'E': 0.1202, 'T': 0.0910, 'A': 0.0812, 'O': 0.0768, 'I': 0.0731, 
  'N': 0.0695, 'S': 0.0628, 'R': 0.0602, 'H': 0.0592, 'D': 0.0432,
  'L': 0.0398, 'U': 0.0288, 'C': 0.0271, 'M': 0.0261, 'F': 0.0230,
  'Y': 0.0211, 'W': 0.0209, 'G': 0.0203, 'P': 0.0182, 'B': 0.0149,
  'V': 0.0111, 'K': 0.0069, 'X': 0.0017, 'Q': 0.0011, 'J': 0.0010, 'Z': 0.0007
};

// Common English bigrams (two-letter combinations)
export const COMMON_BIGRAMS: Set<string> = new Set([
  'TH', 'HE', 'IN', 'ER', 'AN', 'RE', 'ED', 'ND', 'ON', 'EN',
  'AT', 'OU', 'IT', 'IS', 'OR', 'TI', 'HI', 'AS', 'TO', 'NG'
]);

// Common English trigrams (three-letter combinations)  
export const COMMON_TRIGRAMS: Set<string> = new Set([
  'THE', 'AND', 'ING', 'HER', 'HAT', 'HIS', 'THA', 'ERE', 'FOR', 'ENT',
  'ION', 'TER', 'HAS', 'YOU', 'ITH', 'VER', 'ALL', 'WIT', 'THI', 'TIO'
]);

/**
 * Calculate rarity score for a letter (1 - frequency)
 * Higher score = rarer letter = more difficult
 */
export function getLetterRarityScore(letter: string): number {
  const freq = LETTER_FREQUENCIES[letter.toUpperCase()] || 0.0001;
  return 1 - freq;
}

/**
 * Calculate pattern complexity based on bigrams and trigrams
 * Higher score = more uncommon patterns = more difficult
 */
export function getPatternComplexity(word: string): number {
  const upperWord = word.toUpperCase();
  let complexity = 0;
  let patterns = 0;

  // Check bigrams
  for (let i = 0; i < upperWord.length - 1; i++) {
    const bigram = upperWord.substring(i, i + 2);
    patterns++;
    if (!COMMON_BIGRAMS.has(bigram)) {
      complexity += 0.5; // Uncommon bigram adds difficulty
    }
  }

  // Check trigrams
  for (let i = 0; i < upperWord.length - 2; i++) {
    const trigram = upperWord.substring(i, i + 3);
    patterns++;
    if (!COMMON_TRIGRAMS.has(trigram)) {
      complexity += 0.3; // Uncommon trigram adds difficulty
    }
  }

  // Check for repeated letters (increases difficulty)
  const letterCounts = new Map<string, number>();
  for (const letter of upperWord) {
    letterCounts.set(letter, (letterCounts.get(letter) || 0) + 1);
  }
  
  for (const count of Array.from(letterCounts.values())) {
    if (count > 1) {
      complexity += (count - 1) * 0.2; // Each repeat adds difficulty
    }
  }

  return patterns > 0 ? complexity / patterns : 0;
}