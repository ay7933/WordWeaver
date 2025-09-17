import React from 'react';
import { useWordGame } from '../lib/stores/useWordGame';
import { PowerUp, RARITY_COLORS } from '../lib/powerups';

export function LevelUpModal() {
  const { 
    showLevelUpModal,
    pendingLevelUpChoice,
    levelUpRarity,
    level,
    selectLevelUpPowerUp,
    closeLevelUpModal
  } = useWordGame();

  if (!showLevelUpModal || !pendingLevelUpChoice || !levelUpRarity) {
    return null;
  }

  const rarityColor = RARITY_COLORS[levelUpRarity];

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 text-center">
        {/* Level Up Header */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Level {level}!</h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-lg font-semibold text-gray-600">Rarity Tier:</span>
            <span 
              className="px-3 py-1 rounded-full text-white font-bold capitalize text-lg"
              style={{ backgroundColor: rarityColor }}
            >
              {levelUpRarity}
            </span>
          </div>
          <p className="text-gray-600">Choose your power-up:</p>
        </div>

        {/* Power-up Choices */}
        <div className="space-y-3 mb-6">
          {pendingLevelUpChoice.map((powerUp) => (
            <PowerUpCard
              key={powerUp.id}
              powerUp={powerUp}
              onSelect={() => selectLevelUpPowerUp(powerUp)}
            />
          ))}
        </div>

        {/* Skip Button */}
        <button
          onClick={closeLevelUpModal}
          className="px-4 py-2 text-gray-500 hover:text-gray-700 underline text-sm"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}

interface PowerUpCardProps {
  powerUp: PowerUp;
  onSelect: () => void;
}

function PowerUpCard({ powerUp, onSelect }: PowerUpCardProps) {
  const rarityColor = RARITY_COLORS[powerUp.rarity];

  return (
    <button
      onClick={onSelect}
      className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 text-left group"
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="text-2xl flex-shrink-0 mt-1">
          {powerUp.icon}
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-gray-800 group-hover:text-blue-600">
              {powerUp.name}
            </h3>
            <span 
              className="px-2 py-0.5 rounded text-xs text-white font-medium capitalize"
              style={{ backgroundColor: rarityColor }}
            >
              {powerUp.rarity}
            </span>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {powerUp.description}
          </p>
        </div>
      </div>
    </button>
  );
}