import { useEffect } from "react";
import { LetterCard } from "./LetterCard";
import { WordInput } from "./WordInput";
import { useWordGame } from "../lib/stores/useWordGame";

export function GameBoard() {
  const {
    availableCards,
    selectedCards,
    timeLeft,
    selectCard,
    deselectCard,
    tick
  } = useWordGame();

  // Timer effect
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      tick();
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, tick]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      {/* Timer */}
      <div className="text-center">
        <div className={`text-6xl font-bold ${timeLeft <= 30 ? 'text-red-500' : 'text-blue-600'}`}>
          {formatTime(timeLeft)}
        </div>
        <p className="text-gray-600 mt-2">Time remaining</p>
      </div>

      {/* Word Input */}
      <WordInput />

      {/* Selected Cards Display */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Selected Letters ({selectedCards.length}/14)
        </h3>
        <div className="flex flex-wrap gap-2 min-h-[80px] p-4 bg-gray-50 rounded-lg">
          {selectedCards.map((card) => (
            <div
              key={card.id}
              onClick={() => deselectCard(card.id)}
              className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-lg cursor-pointer hover:bg-blue-600 transition-colors"
            >
              {card.letter}
            </div>
          ))}
        </div>
      </div>

      {/* Available Cards */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Available Letters
        </h3>
        <div className="grid grid-cols-8 md:grid-cols-12 lg:grid-cols-16 gap-3">
          {availableCards.map((card) => (
            <LetterCard
              key={card.id}
              card={card}
              onClick={() => selectCard(card.id)}
              disabled={selectedCards.length >= 14}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
