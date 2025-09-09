import { useEffect } from "react";
import { LetterCard } from "./LetterCard";
import { WordForming } from "./WordForming";
import { useWordGame } from "../lib/stores/useWordGame";

export function GameBoard() {
  const {
    availableCards,
    selectedCards,
    timeLeft,
    addLetterToWord,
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

      {/* Word Formation */}
      <WordForming />


      {/* Available Letters */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Your Letters - Click to Add to Word
        </h3>
        <div className="grid grid-cols-7 md:grid-cols-10 lg:grid-cols-14 gap-3">
          {availableCards.map((card) => (
            <LetterCard
              key={card.id}
              card={card}
              onClick={() => addLetterToWord(card.id)}
              disabled={false}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
