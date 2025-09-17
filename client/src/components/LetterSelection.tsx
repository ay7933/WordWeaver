import { useWordGame } from "../lib/stores/useWordGame";
import { useAudio } from "../lib/stores/useAudio";

export function LetterSelection() {
  const { 
    availableLetters, 
    selectedLetter, 
    selectStartingLetter,
    score,
    difficultyTier
  } = useWordGame();
  const { playHit } = useAudio();

  const handleLetterSelect = (letter: string) => {
    playHit();
    selectStartingLetter(letter);
  };

  return (
    <div className="space-y-8">
      {/* Instructions */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Choose Your Starting Letter</h2>
        <p className="text-gray-600 text-lg">
          Select a letter to determine your next word challenge
        </p>
        <div className="mt-4 flex justify-center gap-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{score}</div>
            <div className="text-sm text-gray-600">Current Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 capitalize">{difficultyTier}</div>
            <div className="text-sm text-gray-600">Difficulty</div>
          </div>
        </div>
      </div>

      {/* Letter Selection Cards */}
      <div className="bg-white rounded-lg p-8 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center">
          Pick a Starting Letter
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-md mx-auto">
          {availableLetters.map((letterCard) => (
            <button
              key={letterCard.id}
              onClick={() => handleLetterSelect(letterCard.letter)}
              disabled={!!selectedLetter}
              className={`
                relative w-20 h-24 rounded-xl font-bold text-2xl transition-all duration-300 shadow-lg
                ${selectedLetter === letterCard.letter
                  ? 'bg-blue-600 text-white transform scale-110 shadow-xl ring-4 ring-blue-300'
                  : selectedLetter
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-br from-green-400 to-green-600 text-white hover:from-green-500 hover:to-green-700 hover:scale-105 active:scale-95 cursor-pointer'
                }
              `}
            >
              {letterCard.letter}
              
              {/* Selection indicator */}
              {selectedLetter === letterCard.letter && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-xs text-yellow-900">✓</span>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Selection Status */}
        <div className="mt-6 text-center">
          {selectedLetter ? (
            <div className="space-y-2">
              <p className="text-lg font-semibold text-blue-600">
                Selected: <span className="text-2xl font-bold">{selectedLetter}</span>
              </p>
              <p className="text-sm text-gray-600">
                Preparing your word challenge...
              </p>
              <div className="animate-pulse flex justify-center">
                <div className="w-2 h-2 bg-blue-400 rounded-full mx-1"></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full mx-1 animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full mx-1 animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
            </div>
          ) : (
            <p className="text-gray-600">
              Click on any letter above to continue
            </p>
          )}
        </div>
      </div>

      {/* Strategy Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-800 mb-2">💡 Strategy Tips:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• <strong>Common letters</strong> (A, E, S, T) usually have easier words</li>
          <li>• <strong>Rare letters</strong> (Q, X, Z) are harder but may have fewer options</li>
          <li>• Higher difficulty levels = longer, more complex words</li>
          <li>• Each solved word gives you +5 seconds per letter!</li>
        </ul>
      </div>

      {/* Difficulty Indicator */}
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Current Difficulty</span>
          <span className={`text-sm font-bold capitalize px-2 py-1 rounded ${
            difficultyTier === 'easy' ? 'text-green-600 bg-green-100' :
            difficultyTier === 'medium' ? 'text-yellow-600 bg-yellow-100' :
            'text-red-600 bg-red-100'
          }`}>
            {difficultyTier}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              difficultyTier === 'easy' ? 'bg-green-500 w-1/3' :
              difficultyTier === 'medium' ? 'bg-yellow-500 w-2/3' :
              'bg-red-500 w-full'
            }`}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Easy</span>
          <span>Medium</span>
          <span>Hard</span>
        </div>
      </div>
    </div>
  );
}