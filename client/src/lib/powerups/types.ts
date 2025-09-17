// Power-up system types and definitions

export type PowerUpRarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export interface PowerUp {
  id: string;
  name: string;
  description: string;
  rarity: PowerUpRarity;
  icon: string;
  effect: PowerUpEffect;
}

export interface PowerUpEffect {
  type: PowerUpEffectType;
  duration?: number; // Duration in rounds or seconds
  value?: number;    // Numeric value for the effect
  target?: string;   // Target for the effect
}

export type PowerUpEffectType = 
  | "extra_time"           // Add time to timer
  | "shuffle_letters"      // Re-shuffle current letters
  | "undo_letter"          // Undo last letter selection
  | "combo_saver"          // Prevent combo break once
  | "letter_hint"          // Reveal 1-2 letters
  | "time_per_letter_bonus" // Bonus time per letter found
  | "skip_word"            // Skip current word without penalty
  | "freeze_timer"         // Pause timer temporarily
  | "score_multiplier"     // Multiply score for next words
  | "double_xp"            // Double XP for next word
  | "rare_letter_bonus"    // Bonus for rare letters
  | "letter_grouping"      // Highlight letter clusters
  | "word_preview"         // Show correct arrangement briefly
  | "refresh_powerups"     // Reset all cooldowns
  | "score_shield"         // Protect score streak
  | "bonus_word"           // Spawn bonus word
  | "mega_time_boost"      // Large time bonus
  | "ultimate_combo"       // High score multiplier
  | "powerup_amplifier"    // Enhance other power-ups
  | "guaranteed_rare"      // Next word has rare letters
;

export interface ActivePowerUp {
  powerUp: PowerUp;
  remainingDuration: number;
  activated: boolean;
}

// Rarity weights for random selection
export const RARITY_WEIGHTS: Record<PowerUpRarity, number> = {
  common: 50,
  uncommon: 25,
  rare: 15,
  epic: 7,
  legendary: 3
};

// Rarity colors for UI
export const RARITY_COLORS: Record<PowerUpRarity, string> = {
  common: "#9CA3AF",     // Gray
  uncommon: "#10B981",   // Green  
  rare: "#3B82F6",       // Blue
  epic: "#8B5CF6",       // Purple
  legendary: "#F59E0B"   // Orange/Gold
};

// XP level to unlock rarity tiers (adjusted for max level 11)
export const RARITY_UNLOCK_LEVELS: Record<PowerUpRarity, number> = {
  common: 1,
  uncommon: 3,
  rare: 5,
  epic: 8,
  legendary: 10
};