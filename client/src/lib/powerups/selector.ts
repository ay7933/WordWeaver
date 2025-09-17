// Power-up selection and weighting logic

import { PowerUp, PowerUpRarity, RARITY_WEIGHTS, RARITY_UNLOCK_LEVELS } from "./types";
import { POWER_UPS, getAvailablePowerUps } from "./definitions";

export function selectRandomPowerUps(level: number, count: number = 2): PowerUp[] {
  const availablePowerUps = getAvailablePowerUps(level);
  
  if (availablePowerUps.length === 0) {
    return [];
  }

  const selectedPowerUps: PowerUp[] = [];
  const usedIds = new Set<string>();

  for (let i = 0; i < count && i < availablePowerUps.length; i++) {
    const powerUp = selectWeightedRandomPowerUp(availablePowerUps, usedIds);
    if (powerUp) {
      selectedPowerUps.push(powerUp);
      usedIds.add(powerUp.id);
    }
  }

  return selectedPowerUps;
}

function selectWeightedRandomPowerUp(availablePowerUps: PowerUp[], excludeIds: Set<string>): PowerUp | null {
  const filteredPowerUps = availablePowerUps.filter(p => !excludeIds.has(p.id));
  
  if (filteredPowerUps.length === 0) {
    return null;
  }

  // Calculate total weight
  const totalWeight = filteredPowerUps.reduce((sum, powerUp) => {
    return sum + RARITY_WEIGHTS[powerUp.rarity];
  }, 0);

  // Generate random number
  const random = Math.random() * totalWeight;
  
  // Select power-up based on weight
  let currentWeight = 0;
  for (const powerUp of filteredPowerUps) {
    currentWeight += RARITY_WEIGHTS[powerUp.rarity];
    if (random <= currentWeight) {
      return powerUp;
    }
  }

  // Fallback to last power-up
  return filteredPowerUps[filteredPowerUps.length - 1];
}

export function getRarityTierName(level: number): PowerUpRarity | "max" {
  if (level >= RARITY_UNLOCK_LEVELS.legendary) return "legendary";
  if (level >= RARITY_UNLOCK_LEVELS.epic) return "epic";
  if (level >= RARITY_UNLOCK_LEVELS.rare) return "rare";
  if (level >= RARITY_UNLOCK_LEVELS.uncommon) return "uncommon";
  if (level >= RARITY_UNLOCK_LEVELS.common) return "common";
  return "max";
}

export function getUnlockedRarities(level: number): PowerUpRarity[] {
  const rarities: PowerUpRarity[] = [];
  
  if (level >= RARITY_UNLOCK_LEVELS.common) rarities.push("common");
  if (level >= RARITY_UNLOCK_LEVELS.uncommon) rarities.push("uncommon");
  if (level >= RARITY_UNLOCK_LEVELS.rare) rarities.push("rare");
  if (level >= RARITY_UNLOCK_LEVELS.epic) rarities.push("epic");
  if (level >= RARITY_UNLOCK_LEVELS.legendary) rarities.push("legendary");
  
  return rarities;
}