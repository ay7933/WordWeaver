import { useEffect } from "react";
import { useWordGame } from "../lib/stores/useWordGame";
import { TutorialPhase } from "./TutorialPhase";
import { LetterSelection } from "./LetterSelection";
import { WordUnscramble } from "./WordUnscramble";

export function GameBoard() {
  const {
    gamePhase,
    timeLeft,
    tick
  } = useWordGame();

  // Timer effect - only run during active gameplay phases
  useEffect(() => {
    if (timeLeft <= 0) return;
    if (gamePhase === "ready" || gamePhase === "ended") return;

    const timer = setInterval(() => {
      tick();
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, tick, gamePhase]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      {/* Timer - Show during active gameplay */}
      {(gamePhase === "selecting" || gamePhase === "unscrambling") && (
        <div className="text-center">
          <div className={`text-6xl font-bold ${timeLeft <= 30 ? 'text-red-500 animate-pulse' : 'text-blue-600'}`}>
            {formatTime(timeLeft)}
          </div>
          <p className="text-gray-600 mt-2">Time remaining</p>
        </div>
      )}

      {/* Render appropriate component based on game phase */}
      {gamePhase === "tutorial" && <TutorialPhase />}
      {gamePhase === "selecting" && <LetterSelection />}
      {gamePhase === "unscrambling" && <WordUnscramble />}
    </div>
  );
}