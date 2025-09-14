import { useWordGame } from "../lib/stores/useWordGame";
import { Button } from "./ui/button";

export function TutorialPhase() {
  const { 
    tutorialWord, 
    tutorialScrambled, 
    tutorialSolution, 
    clickTutorialLetter, 
    clearTutorialProgress 
  } = useWordGame();

  const handleLetterClick = (letter: string, index: number) => {
    clickTutorialLetter(letter, index);
  };

  const handleClear = () => {
    clearTutorialProgress();
  };

  const currentSolution = tutorialSolution.map(idx => 
    tutorialScrambled[parseInt(idx)]
  ).join('');

  const isComplete = currentSolution === tutorialWord && tutorialSolution.length === tutorialWord.length;

  return (
    <div className="space-y-8">
      {/* Tutorial Instructions */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Learn to Play WordWeaver</h2>
        <p className="text-gray-600 text-lg">
          Click the letters below in the correct order to spell: <span className="font-bold text-blue-600">{tutorialWord}</span>
        </p>
      </div>

      {/* Progress Display */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Your Progress</h3>
        <div className="min-h-[80px] bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300 flex items-center justify-center">
          {tutorialSolution.length === 0 ? (
            <p className="text-gray-500 text-center">Click the letters below to build the word "{tutorialWord}"</p>
          ) : (
            <div className="flex flex-wrap gap-2 justify-center">
              {tutorialSolution.map((letterIndex, index) => {
                const letter = tutorialScrambled[parseInt(letterIndex)];
                return (
                  <div
                    key={index}
                    className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-lg shadow-md"
                  >
                    {letter}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Current word: <span className="font-bold">{currentSolution}</span>
            {isComplete && (
              <span className="text-green-600 font-bold ml-2">✓ Correct!</span>
            )}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Progress: {tutorialSolution.length}/{tutorialWord.length} letters
          </p>
        </div>
      </div>

      {/* Scrambled Letters */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
          Scrambled Letters - Click in Order to Spell "{tutorialWord}"
        </h3>
        <div className="flex flex-wrap gap-4 justify-center">
          {tutorialScrambled.map((letter, index) => {
            const isUsed = tutorialSolution.includes(`${index}`);
            return (
              <button
                key={index}
                onClick={() => handleLetterClick(letter, index)}
                disabled={isUsed}
                className={`
                  w-16 h-16 rounded-lg font-bold text-xl transition-all duration-200 shadow-lg
                  ${isUsed 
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
        
        <div className="mt-6 text-center">
          <Button
            onClick={handleClear}
            disabled={tutorialSolution.length === 0}
            variant="outline"
            className="mr-4"
          >
            Clear Progress
          </Button>
          <p className="text-sm text-gray-600 mt-4">
            💡 <strong>Tip:</strong> Click each letter in the correct order to spell the word. 
            Used letters will be grayed out.
          </p>
        </div>
      </div>

      {/* Completion Message */}
      {isComplete && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-green-800 mb-2">🎉 Great Job!</h3>
          <p className="text-green-700 mb-4">
            You successfully spelled "<strong>{tutorialWord}</strong>"! 
            The game will now begin automatically.
          </p>
          <div className="text-sm text-green-600">
            <p>• Click letters in order to unscramble words</p>
            <p>• Earn points equal to word length</p>
            <p>• Get +5 seconds per letter when you solve a word</p>
            <p>• Choose your starting letter to control difficulty</p>
          </div>
        </div>
      )}

      {/* Instructions */}
      {!isComplete && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
          <h4 className="font-semibold mb-2">How to Play:</h4>
          <ul className="space-y-1">
            <li>• Click the scrambled letters in the correct order to spell "{tutorialWord}"</li>
            <li>• Used letters will become gray and can't be clicked again</li>
            <li>• Use "Clear Progress" to start over if you make a mistake</li>
            <li>• Complete this tutorial to start the real game!</li>
          </ul>
        </div>
      )}
    </div>
  );
}