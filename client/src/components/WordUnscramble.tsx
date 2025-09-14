import { useWordGame } from "../lib/stores/useWordGame";
import { useAudio } from "../lib/stores/useAudio";
import { Button } from "./ui/button";

export function WordUnscramble() {
  const { 
    currentWord,
    scrambledLetters,
    solutionProgress,
    selectedLetter,
    score,
    difficultyLevel,
    clickLetter,
    clearProgress,
    submitSolution
  } = useWordGame();
  const { playHit } = useAudio();

  const handleLetterClick = (letter: string, index: number) => {
    playHit();
    clickLetter(letter, index);
  };

  const handleClear = () => {
    clearProgress();
  };

  const handleSubmit = () => {
    const success = submitSolution();
    if (!success) {
      // Optional: could add error feedback here
    }
  };

  const currentSolution = solutionProgress.map(idx => 
    scrambledLetters[parseInt(idx)]
  ).join('');

  const isComplete = solutionProgress.length === currentWord.length;
  const canSubmit = isComplete;

  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Unscramble the Word</h2>
        <p className="text-gray-600 text-lg">
          Starts with: <span className="font-bold text-blue-600 text-xl">{selectedLetter}</span>
        </p>
        <div className="mt-4 flex justify-center gap-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{score}</div>
            <div className="text-sm text-gray-600">Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">Level {difficultyLevel}</div>
            <div className="text-sm text-gray-600">Difficulty</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{currentWord.length}</div>
            <div className="text-sm text-gray-600">Letters</div>
          </div>
        </div>
      </div>

      {/* Solution Progress */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Your Solution</h3>
        <div className="min-h-[80px] bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300 flex items-center justify-center">
          {solutionProgress.length === 0 ? (
            <p className="text-gray-500 text-center">Click the letters below in order to unscramble the word</p>
          ) : (
            <div className="flex flex-wrap gap-2 justify-center">
              {solutionProgress.map((letterIndex, index) => {
                const letter = scrambledLetters[parseInt(letterIndex)];
                return (
                  <div
                    key={index}
                    className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-lg shadow-md animate-in"
                  >
                    {letter}
                  </div>
                );
              })}
              
              {/* Empty slots */}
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
        
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Current word: <span className="font-bold text-lg">{currentSolution}</span>
            {isComplete && (
              <span className="text-green-600 font-bold ml-2">✓ Complete! Click Submit</span>
            )}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Progress: {solutionProgress.length}/{currentWord.length} letters
          </p>
        </div>
      </div>

      {/* Scrambled Letters */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
          Scrambled Letters - Click in Order
        </h3>
        <div className="flex flex-wrap gap-4 justify-center">
          {scrambledLetters.map((letter, index) => {
            const isUsed = solutionProgress.includes(`${index}`);
            const usedOrder = isUsed ? solutionProgress.indexOf(`${index}`) + 1 : null;
            
            return (
              <button
                key={index}
                onClick={() => handleLetterClick(letter, index)}
                disabled={isUsed}
                className={`
                  relative w-16 h-16 rounded-lg font-bold text-xl transition-all duration-200 shadow-lg
                  ${isUsed 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed transform scale-95' 
                    : 'bg-green-500 text-white hover:bg-green-600 hover:scale-105 active:scale-95 cursor-pointer'
                  }
                `}
              >
                {letter}
                
                {/* Used order indicator */}
                {isUsed && usedOrder && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {usedOrder}
                  </div>
                )}
              </button>
            );
          })}
        </div>
        
        <div className="mt-6 flex justify-center gap-4">
          <Button
            onClick={handleClear}
            disabled={solutionProgress.length === 0}
            variant="outline"
          >
            Clear Progress
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="px-8"
          >
            Submit Solution
          </Button>
        </div>
        
        <p className="text-sm text-gray-600 mt-4 text-center">
          💡 <strong>Tip:</strong> Used letters show their order number and are grayed out.
        </p>
      </div>

      {/* Scoring Information */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-4">
        <h4 className="font-semibold text-green-800 mb-2">🎯 Scoring:</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-green-700">
            <strong>Word Value:</strong> {currentWord.length} points<br/>
            <span className="text-xs text-green-600">Equal to word length</span>
          </div>
          <div className="text-blue-700">
            <strong>Time Bonus:</strong> +{currentWord.length * 5} seconds<br/>
            <span className="text-xs text-blue-600">+5 seconds per letter</span>
          </div>
          <div className="text-purple-700">
            <strong>Difficulty:</strong> Level {difficultyLevel}<br/>
            <span className="text-xs text-purple-600">Based on your score</span>
          </div>
        </div>
      </div>

      {/* Game Hints */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h4 className="font-semibold text-yellow-800 mb-2">💭 Solving Tips:</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Look for common word patterns and endings</li>
          <li>• Start with vowels or common consonants</li>
          <li>• Think of words that start with "{selectedLetter}"</li>
          <li>• The word has {currentWord.length} letters total</li>
        </ul>
      </div>
    </div>
  );
}