import { useWordGame } from "../lib/stores/useWordGame";

export function ProgressionDisplay() {
  const { 
    level, 
    experience, 
    xpRequiredForNextLevel,
    streak, 
    maxStreak, 
    comboMultiplier, 
    achievements,
    difficultyTier,
    wordsThisSession,
    fastWords,
    longestWordLength
  } = useWordGame();

  const xpProgress = xpRequiredForNextLevel > 0 ? (experience / xpRequiredForNextLevel) * 100 : 100;
  const recentAchievements = achievements.filter(a => a.unlocked).slice(-3);
  
  // Get difficulty tier color
  const getTierColor = (tier: string) => {
    switch (tier) {
      case "easy": return "text-green-600 bg-green-100";
      case "medium": return "text-yellow-600 bg-yellow-100";
      case "hard": return "text-red-600 bg-red-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  // Get combo multiplier display color
  const getComboColor = (multiplier: number) => {
    if (multiplier >= 4) return "text-red-500";
    if (multiplier >= 3) return "text-orange-500";
    if (multiplier >= 2) return "text-yellow-500";
    return "text-gray-600";
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-lg mb-8">
      {/* Top Row: Level, Streak, Combo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Level Progress */}
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-1">
            Level {level}
          </div>
          <div className="text-gray-600 text-sm mb-2">
            {experience}/{xpRequiredForNextLevel} XP
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(xpProgress, 100)}%` }}
            />
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {xpProgress.toFixed(1)}% to next level
          </div>
        </div>

        {/* Current Streak */}
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-1">
            {streak} 🔥
          </div>
          <div className="text-gray-600 text-sm">Current Streak</div>
          <div className="text-xs text-gray-500 mt-1">
            Best: {maxStreak}
          </div>
        </div>

        {/* Combo Multiplier */}
        <div className="text-center">
          <div className={`text-3xl font-bold mb-1 ${getComboColor(comboMultiplier)}`}>
            {comboMultiplier.toFixed(1)}x
          </div>
          <div className="text-gray-600 text-sm">Combo Bonus</div>
          <div className="text-xs text-gray-500 mt-1">
            Every 3 words
          </div>
        </div>
      </div>

      {/* Performance Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <div className="text-lg font-bold text-blue-600">{wordsThisSession}</div>
          <div className="text-xs text-blue-700">Words Solved</div>
        </div>
        
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-lg font-bold text-green-600">{fastWords}</div>
          <div className="text-xs text-green-700">Fast Words</div>
        </div>
        
        <div className="text-center p-3 bg-yellow-50 rounded-lg">
          <div className="text-lg font-bold text-yellow-600">{longestWordLength}</div>
          <div className="text-xs text-yellow-700">Longest Word</div>
        </div>
        
        <div className="text-center p-3 rounded-lg">
          <div className={`text-lg font-bold px-2 py-1 rounded text-xs ${getTierColor(difficultyTier)}`}>
            {difficultyTier.toUpperCase()}
          </div>
          <div className="text-xs text-gray-700 mt-1">Difficulty</div>
        </div>
      </div>

      {/* Recent Achievements */}
      {recentAchievements.length > 0 && (
        <div className="border-t pt-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Recent Achievements:</h4>
          <div className="flex flex-wrap gap-2">
            {recentAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-full text-sm border border-yellow-300"
                title={achievement.description}
              >
                <span className="text-lg">{achievement.icon}</span>
                <span className="font-medium text-yellow-800">{achievement.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}