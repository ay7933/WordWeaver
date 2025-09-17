import { useWordGame } from "../lib/stores/useWordGame";

// XP benchmark helper functions
function getXpRequiredForLevel(level: number): number {
  if (level <= 1) return 0;
  const BASE_XP = 100;
  const GROWTH_FACTOR = 1.2;
  return Math.floor(BASE_XP * Math.pow(GROWTH_FACTOR, level - 2));
}

function getTotalXpRequiredForLevel(level: number): number {
  let total = 0;
  for (let i = 2; i <= level; i++) {
    total += getXpRequiredForLevel(i);
  }
  return total;
}

export function ProgressionDisplay() {
  const { 
    level, 
    experience, 
    totalExperience,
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
  
  // Calculate level milestones
  const levelMilestones = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
  const nextMilestone = levelMilestones.find(milestone => milestone > level);
  const currentMilestoneIndex = levelMilestones.findIndex(milestone => milestone > level);
  const previousMilestone = currentMilestoneIndex > 0 ? levelMilestones[currentMilestoneIndex - 1] : 1;
  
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
            {experience}/{xpRequiredForNextLevel} XP to Level {level + 1}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-1">
            <div
              className="bg-gradient-to-r from-purple-400 to-purple-600 h-3 rounded-full transition-all duration-300 flex items-center justify-end pr-1"
              style={{ width: `${Math.min(xpProgress, 100)}%` }}
            >
              {xpProgress > 20 && (
                <span className="text-xs text-white font-bold">
                  {xpProgress.toFixed(0)}%
                </span>
              )}
            </div>
          </div>
          <div className="text-xs text-gray-500">
            Total XP: {totalExperience.toLocaleString()}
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

      {/* XP Benchmarks & Milestones */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-4 mb-6">
        <h4 className="text-sm font-semibold text-purple-800 mb-3 flex items-center gap-2">
          📊 Level Benchmarks
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Current Progress */}
          <div className="space-y-2">
            <div className="text-sm text-purple-700">
              <strong>Current Level:</strong> {level}
            </div>
            <div className="text-sm text-purple-600">
              Next level requires: <strong>{getXpRequiredForLevel(level + 1)} XP</strong>
            </div>
            {nextMilestone && (
              <div className="text-sm text-indigo-600">
                Next milestone: <strong>Level {nextMilestone}</strong> 
                ({getTotalXpRequiredForLevel(nextMilestone) - totalExperience} XP away)
              </div>
            )}
          </div>
          
          {/* Milestone Progress */}
          <div className="space-y-2">
            <div className="text-sm text-purple-700">
              <strong>Milestone Progress:</strong>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-purple-600">Lvl {previousMilestone}</span>
              <div className="flex-1 bg-purple-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-400 to-indigo-500 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: nextMilestone 
                      ? `${((level - previousMilestone) / (nextMilestone - previousMilestone)) * 100}%`
                      : "100%"
                  }}
                />
              </div>
              {nextMilestone && <span className="text-xs text-purple-600">Lvl {nextMilestone}</span>}
            </div>
            <div className="text-xs text-purple-500">
              {nextMilestone ? 
                `${level - previousMilestone}/${nextMilestone - previousMilestone} levels to milestone` :
                "🎉 Max milestone reached!"
              }
            </div>
          </div>
        </div>
        
        {/* Quick XP Reference */}
        <div className="mt-3 pt-3 border-t border-purple-200">
          <div className="text-xs text-purple-600 grid grid-cols-2 md:grid-cols-4 gap-2">
            <div>Lvl 5: {getTotalXpRequiredForLevel(5)} XP</div>
            <div>Lvl 10: {getTotalXpRequiredForLevel(10)} XP</div>
            <div>Lvl 20: {getTotalXpRequiredForLevel(20)} XP</div>
            <div>Lvl 50: {getTotalXpRequiredForLevel(50)} XP</div>
          </div>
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