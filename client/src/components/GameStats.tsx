import { useWordGame } from "../lib/stores/useWordGame";
import { ProgressionDisplay } from "./ProgressionDisplay";

export function GameStats() {
  const { score, highScore, benchmarkScore, validWords } = useWordGame();

  const progressPercentage = benchmarkScore > 0 ? Math.min((score / benchmarkScore) * 100, 100) : 0;

  return (
    <div className="space-y-4">
      {/* New Progression Display */}
      <ProgressionDisplay />
      
      {/* Original Game Stats */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Current Score */}
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">{score}</div>
          <div className="text-gray-600">Current Score</div>
        </div>

        {/* High Score */}
        <div className="text-center">
          <div className="text-3xl font-bold text-amber-600">{highScore}</div>
          <div className="text-gray-600">High Score</div>
          {score > 0 && score === highScore && (
            <div className="text-xs text-amber-500 font-semibold mt-1">🏆 New Record!</div>
          )}
        </div>

        {/* Benchmark Progress */}
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600">{benchmarkScore}</div>
          <div className="text-gray-600">50% Benchmark</div>
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="text-sm text-gray-500 mt-1">
              {progressPercentage.toFixed(1)}% of benchmark
            </div>
          </div>
        </div>

        {/* Words Found */}
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600">{validWords.length}</div>
          <div className="text-gray-600">Words Found</div>
        </div>
      </div>

      {/* Recent Words */}
      {validWords.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Recent Words:</h4>
          <div className="flex flex-wrap gap-2">
            {validWords.slice(-10).map((word, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
              >
                {word} ({word.length} pts)
              </span>
            ))}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
