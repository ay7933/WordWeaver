import { useWordGame } from "../lib/stores/useWordGame";
import { Button } from "./ui/button";

export function WordForming() {
  const { 
    availableCards, 
    currentWord, 
    addLetterToWord, 
    removeLetterFromWord, 
    clearCurrentWord, 
    submitCurrentWord 
  } = useWordGame();

  const handleLetterClick = (cardId: string) => {
    addLetterToWord(cardId);
  };

  const handleRemoveLetter = (index: number) => {
    removeLetterFromWord(index);
  };

  const handleSubmit = async () => {
    if (currentWord.length >= 2) {
      const word = currentWord.join('');
      console.log(`UI: Submitting word "${word}"`);
      const success = await submitCurrentWord();
      if (!success) {
        console.log(`UI: Word "${word}" was rejected`);
      } else {
        console.log(`UI: Word "${word}" was accepted!`);
      }
    }
  };

  const handleClear = () => {
    clearCurrentWord();
  };

  const canSubmit = currentWord.length >= 2;

  return (
    <div className="bg-white rounded-lg p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Form a Word</h3>
      
      {/* Current word display */}
      <div className="mb-6">
        <div className="min-h-[60px] bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300">
          {currentWord.length === 0 ? (
            <p className="text-gray-500 text-center">Click letters below to form a word</p>
          ) : (
            <div className="flex flex-wrap gap-2 justify-center">
              {currentWord.map((letter, index) => (
                <button
                  key={index}
                  onClick={() => handleRemoveLetter(index)}
                  className="w-12 h-12 bg-purple-500 text-white rounded-lg flex items-center justify-center font-bold text-lg hover:bg-purple-600 transition-colors cursor-pointer"
                >
                  {letter}
                </button>
              ))}
            </div>
          )}
        </div>
        <p className="text-sm text-gray-600 mt-2 text-center">
          Current word: <span className="font-bold">{currentWord.join('')}</span> 
          {currentWord.length > 0 && <span className="text-gray-500"> (click letters to remove)</span>}
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 justify-center mb-6">
        <Button
          onClick={handleClear}
          disabled={currentWord.length === 0}
          variant="outline"
        >
          Clear Word
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="px-8"
        >
          Submit Word ({currentWord.length} letters)
        </Button>
      </div>

      <p className="text-sm text-gray-600 text-center">
        Click on your letters below to add them to your word. Minimum 2 letters required.
      </p>
    </div>
  );
}