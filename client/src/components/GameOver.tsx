import { useWordGame } from "../lib/stores/useWordGame";
import { Button } from "./ui/button";

export function GameOver() {
  const { score, benchmarkScore, validWords, restartGame } = useWordGame();

  const reachedBenchmark = score >= benchmarkScore;
  const efficiency = benchmarkScore > 0 ? ((score / benchmarkScore) * 100).toFixed(1) : "0";

  return (
    <div className="bg-white rounded-lg p-8 shadow-xl text-center max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Game Over!</h2>
        <p className="text-gray-600">Time's up! Here's how you did:</p>
      </div>

      {/* Final Score */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-4xl font-bold text-blue-600">{score}</div>
          <div className="text-blue-700 font-medium">Final Score</div>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-4xl font-bold text-green-600">{validWords.length}</div>
          <div className="text-green-700 font-medium">Words Found</div>
        </div>

        <div className={`${reachedBenchmark ? 'bg-green-50' : 'bg-yellow-50'} rounded-lg p-4`}>
          <div className={`text-4xl font-bold ${reachedBenchmark ? 'text-green-600' : 'text-yellow-600'}`}>
            {efficiency}%
          </div>
          <div className={`${reachedBenchmark ? 'text-green-700' : 'text-yellow-700'} font-medium`}>
            of Benchmark
          </div>
        </div>
      </div>

      {/* Performance Message */}
      <div className="mb-6">
        {reachedBenchmark ? (
          <div className="bg-green-100 border border-green-300 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-green-800">🎉 Excellent Performance!</h3>
            <p className="text-green-700">You reached the top 50% benchmark! Great job!</p>
          </div>
        ) : (
          <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-yellow-800">Good Effort!</h3>
            <p className="text-yellow-700">
              You scored {score} out of {benchmarkScore} benchmark points. Try again to reach the top 50%!
            </p>
          </div>
        )}
      </div>

      {/* All Words Found */}
      {validWords.length > 0 && (
        <div className="mb-6 text-left">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Words You Found:</h4>
          <div className="flex flex-wrap gap-2">
            {validWords.map((word, index) => (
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

      {/* Restart Button */}
      <Button
        onClick={restartGame}
        className="px-8 py-3 text-lg"
        size="lg"
      >
        Play Again
      </Button>
    </div>
  );
}
