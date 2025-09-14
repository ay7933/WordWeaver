// Letter frequency based on English language usage
const LETTER_FREQUENCIES = {
  'A': 8.12, 'B': 1.49, 'C': 2.78, 'D': 4.25, 'E': 12.70, 'F': 2.23,
  'G': 2.02, 'H': 6.09, 'I': 6.97, 'J': 0.15, 'K': 0.77, 'L': 4.03,
  'M': 2.41, 'N': 6.75, 'O': 7.51, 'P': 1.93, 'Q': 0.10, 'R': 5.99,
  'S': 6.33, 'T': 9.06, 'U': 2.76, 'V': 0.98, 'W': 2.36, 'X': 0.15,
  'Y': 1.97, 'Z': 0.07
};

// Create a weighted array for random selection
const WEIGHTED_LETTERS: string[] = [];
Object.entries(LETTER_FREQUENCIES).forEach(([letter, frequency]) => {
  const count = Math.round(frequency * 10); // Scale up for better distribution
  for (let i = 0; i < count; i++) {
    WEIGHTED_LETTERS.push(letter);
  }
});

export interface LetterCard {
  id: string;
  letter: string;
}

export function generateRandomLetters(count: number): LetterCard[] {
  const letters: Set<string> = new Set(); // Use a Set to store unique letters

  while (letters.size < count) {
    const randomIndex = Math.floor(Math.random() * WEIGHTED_LETTERS.length);
    const letter = WEIGHTED_LETTERS[randomIndex];

    if (!letters.has(letter)) { // Ensure no duplicates
      letters.add(letter);
    }
  }

  // Convert the Set to an array of LetterCard objects
  return Array.from(letters).map((letter, i) => ({
    id: `${Date.now()}-${i}-${Math.random()}`,
    letter
  }));
}

export function getRandomLetter(): string {
  const randomIndex = Math.floor(Math.random() * WEIGHTED_LETTERS.length);
  return WEIGHTED_LETTERS[randomIndex];
}