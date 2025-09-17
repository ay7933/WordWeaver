import { useEffect } from "react";
import { GameBoard } from "./components/GameBoard";
import { GameStats } from "./components/GameStats";
import { GameOver } from "./components/GameOver";
import { AchievementNotificationSystem } from "./components/AchievementNotification";
import { LevelUpModal } from "./components/LevelUpModal";
import { useWordGame } from "./lib/stores/useWordGame";
import { useAudio } from "./lib/stores/useAudio";
import "@fontsource/inter";

function App() {
  const { gamePhase, initializeGame, startTutorial } = useWordGame();
  const { setHitSound, setSuccessSound } = useAudio();

  useEffect(() => {
    // Initialize audio
    const hitAudio = new Audio("/sounds/hit.mp3");
    const successAudio = new Audio("/sounds/success.mp3");
    
    setHitSound(hitAudio);
    setSuccessSound(successAudio);
  }, [setHitSound, setSuccessSound]);

  const handleStartGame = () => {
    initializeGame();
    startTutorial();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      {/* Achievement notifications - positioned absolutely */}
      <AchievementNotificationSystem />
      
      {/* Level-up power-up selection modal */}
      <LevelUpModal />
      
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">WordWeaver</h1>
          <p className="text-gray-600">Unscramble words and beat the clock!</p>
        </header>

        {/* Show game stats during active gameplay */}
        {(gamePhase === "selecting" || gamePhase === "unscrambling") && <GameStats />}
        
        {/* Ready Screen */}
        {gamePhase === "ready" && (
          <div className="text-center">
            <div className="bg-white rounded-lg p-8 shadow-lg max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Ready to Play WordWeaver?</h2>
              <p className="text-gray-600 mb-6">
                Unscramble words by clicking letters in the correct order. Solve words quickly to earn time bonuses!
              </p>
              <div className="mb-6 bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-blue-800 mb-2">How to Play:</h3>
                <ul className="text-sm text-blue-700 space-y-1 text-left">
                  <li>• Start with a tutorial word to learn the mechanics</li>
                  <li>• Choose starting letters to control difficulty</li>
                  <li>• Click scrambled letters in order to solve words</li>
                  <li>• Earn points equal to word length</li>
                  <li>• Get +5 seconds per letter solved!</li>
                </ul>
              </div>
              <button
                onClick={handleStartGame}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Start Tutorial
              </button>
            </div>
          </div>
        )}
        
        {/* Active Gameplay */}
        {(gamePhase === "tutorial" || gamePhase === "selecting" || gamePhase === "unscrambling") && (
          <GameBoard />
        )}
        
        {/* Game Over */}
        {gamePhase === "ended" && <GameOver />}
      </div>
    </div>
  );
}

export default App;