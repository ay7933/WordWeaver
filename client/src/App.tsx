import { useEffect } from "react";
import { GameBoard } from "./components/GameBoard";
import { CardPicking } from "./components/CardPicking";
import { CardReveal } from "./components/CardReveal";
import { GameStats } from "./components/GameStats";
import { GameOver } from "./components/GameOver";
import { useWordGame } from "./lib/stores/useWordGame";
import { useAudio } from "./lib/stores/useAudio";
import "@fontsource/inter";

function App() {
  const { gamePhase, pickedCards, initializeGame, startPlaying } = useWordGame();
  const { setHitSound, setSuccessSound } = useAudio();

  useEffect(() => {
    // Initialize audio
    const hitAudio = new Audio("/sounds/hit.mp3");
    const successAudio = new Audio("/sounds/success.mp3");
    
    setHitSound(hitAudio);
    setSuccessSound(successAudio);
    
    // Initialize the game
    initializeGame();
  }, [setHitSound, setSuccessSound, initializeGame]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Word Formation</h1>
          <p className="text-gray-600">Collect letters and form words to score points!</p>
        </header>

        {gamePhase !== "ended" && gamePhase !== "ready" && gamePhase !== "revealing" && <GameStats />}
        
        {gamePhase === "picking" && <CardPicking />}
        
        {gamePhase === "revealing" && (
          <CardReveal 
            cards={pickedCards} 
            onComplete={startPlaying}
          />
        )}
        
        {gamePhase === "playing" && <GameBoard />}
        
        {gamePhase === "ended" && <GameOver />}
      </div>
    </div>
  );
}

export default App;
