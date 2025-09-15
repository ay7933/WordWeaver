
import React from "react";
import { useWordGame } from "../lib/stores/useWordGame";

function WordUnscramble() {
  const {
    currentWord,
    scrambledLetters,
    solutionProgress,
    selectedLetter,
    clickLetter,
    clearProgress,
    submitSolution
  } = useWordGame();

  const handleLetterClick = (letter: string, index: number) => {
    clickLetter(letter, index);
  };

  const handleClear = () => {
    clearProgress();
  };

  const handleSubmit = () => {
    submitSolution();
  };


  return (
    <div className="space-y-8">
      {/* Current Solution Progress */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Your Solution</h3>
        <div className="min-h-[80px] bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300 flex items-center justify-center">
          {solutionProgress.length === 0 ? (
            <p className="text-gray-500 text-center">Click the letters below to unscramble the word</p>
          ) : (
            <div className="flex flex-wrap gap-2 justify-center">
              {solutionProgress.map((item, index) => {
                // First element is the starting letter (actual letter), rest are indices
                const letter = index === 0 ? item : scrambledLetters[parseInt(item)];
                return (
                  <div
                    key={index}
                    className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-lg shadow-md animate-in"
                  >
                    {letter}
                  </div>
                );
              })}
              {Array.from({ length: currentWord.length - solutionProgress.length }).map((_, index) => (
                <div
                  key={`empty-${index}`}
                  className="w-12 h-12 bg-gray-200 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center"
                >
                  <span className="text-gray-400 text-lg">?</span>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="flex justify-center gap-4 mt-4">
          <button onClick={handleClear} className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg">
            Clear Progress
          </button>
          <button onClick={handleSubmit} className="bg-green-500 text-white px-4 py-2 rounded-lg">
            Submit Solution
          </button>
        </div>
      </div>

      {/* Scrambled Letters to Click */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
          Scrambled Letters - Click to Build Your Word
        </h3>
        <div className="flex flex-wrap gap-4 justify-center">
          {scrambledLetters.map((letter, index) => {
            const isUsed = solutionProgress.includes(`${index}`);
            // Disable the first occurrence of the starting letter (since it's already placed)
            const isStartingLetterFirstOccurrence = letter === selectedLetter && 
              scrambledLetters.findIndex(l => l === selectedLetter) === index;
            const isDisabled = isUsed || isStartingLetterFirstOccurrence;
            
            return (
              <button
                key={index}
                onClick={() => handleLetterClick(letter, index)}
                disabled={isDisabled}
                className={`
                  w-16 h-16 rounded-lg font-bold text-xl transition-all duration-200 shadow-lg
                  ${isDisabled 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed transform scale-95' 
                    : 'bg-green-500 text-white hover:bg-green-600 hover:scale-105 active:scale-95 cursor-pointer'
                  }
                `}
              >
                {letter}
              </button>
            );
          })}
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Target word length: <span className="font-bold">{currentWord.length} letters</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Progress: {solutionProgress.length}/{currentWord.length} letters
          </p>
        </div>
      </div>
    </div>
  );
}

export { WordUnscramble };
