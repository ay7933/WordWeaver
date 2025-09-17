// Power-up definitions organized by rarity

import { PowerUp } from "./types";

export const POWER_UPS: PowerUp[] = [
  // ===== COMMON POWER-UPS =====
  {
    id: "extra_time_small",
    name: "Extra Time",
    description: "Adds 5-10 seconds to the timer",
    rarity: "common",
    icon: "⏰",
    effect: {
      type: "extra_time",
      value: 8 // seconds
    }
  },
  {
    id: "shuffle_assistance",
    name: "Shuffle Assistance", 
    description: "Re-shuffles scrambled letters to make spotting words easier",
    rarity: "common",
    icon: "🔀",
    effect: {
      type: "shuffle_letters"
    }
  },
  {
    id: "undo_letter",
    name: "Undo Letter",
    description: "Undo one wrong letter click in the current word",
    rarity: "common", 
    icon: "↩️",
    effect: {
      type: "undo_letter"
    }
  },
  {
    id: "combo_saver",
    name: "Combo Saver",
    description: "Maintains streak even if a word is missed",
    rarity: "common",
    icon: "🛡️",
    effect: {
      type: "combo_saver",
      duration: 1 // rounds
    }
  },

  // ===== UNCOMMON POWER-UPS =====
  {
    id: "letter_hint",
    name: "Letter Reveal",
    description: "Reveals 1-2 letters of the current word",
    rarity: "uncommon",
    icon: "💡",
    effect: {
      type: "letter_hint",
      value: 2 // letters to reveal
    }
  },
  {
    id: "time_extension_bonus",
    name: "Time Extension Bonus",
    description: "Each letter gives +7 seconds instead of +5 for next few words",
    rarity: "uncommon",
    icon: "⚡",
    effect: {
      type: "time_per_letter_bonus",
      value: 2, // extra seconds per letter
      duration: 3 // rounds
    }
  },
  {
    id: "skip_word",
    name: "Skip Word",
    description: "Skip a particularly hard word without penalty",
    rarity: "uncommon",
    icon: "⏭️",
    effect: {
      type: "skip_word"
    }
  },
  {
    id: "freeze_timer",
    name: "Freeze Timer",
    description: "Pause the timer for 8 seconds",
    rarity: "uncommon",
    icon: "❄️",
    effect: {
      type: "freeze_timer",
      value: 8 // seconds
    }
  },

  // ===== RARE POWER-UPS =====
  {
    id: "score_multiplier",
    name: "Score Multiplier",
    description: "Temporary x1.5 score for next 3 words",
    rarity: "rare",
    icon: "✨",
    effect: {
      type: "score_multiplier",
      value: 1.5,
      duration: 3 // rounds
    }
  },
  {
    id: "double_xp",
    name: "Double XP",
    description: "Next word earns double XP, accelerating leveling",
    rarity: "rare",
    icon: "⬆️",
    effect: {
      type: "double_xp",
      duration: 1 // rounds
    }
  },
  {
    id: "rare_letter_multiplier",
    name: "Rare Letter Multiplier",
    description: "Words with rare letters (Q, X, Z, J) give +50% points next round",
    rarity: "rare",
    icon: "💎",
    effect: {
      type: "rare_letter_bonus",
      value: 0.5, // 50% bonus
      duration: 3 // rounds
    }
  },
  {
    id: "letter_grouping",
    name: "Automatic Letter Grouping",
    description: "Highlights potential letter clusters for easier word recognition",
    rarity: "rare",
    icon: "🔗",
    effect: {
      type: "letter_grouping",
      duration: 2 // rounds
    }
  },

  // ===== EPIC POWER-UPS =====
  {
    id: "word_preview",
    name: "Word Preview",
    description: "Briefly shows correct scrambled arrangement for 2 seconds",
    rarity: "epic",
    icon: "👁️",
    effect: {
      type: "word_preview",
      value: 2 // seconds to show
    }
  },
  {
    id: "powerup_refresh",
    name: "Instant Power-Up Refresh",
    description: "Resets all power-up cooldowns, allowing immediate reuse",
    rarity: "epic",
    icon: "🔄",
    effect: {
      type: "refresh_powerups"
    }
  },
  {
    id: "score_shield",
    name: "Score Shield",
    description: "Protects current score streak from being broken by a missed word",
    rarity: "epic",
    icon: "🛡️",
    effect: {
      type: "score_shield",
      duration: 2 // rounds
    }
  },
  {
    id: "bonus_word",
    name: "Bonus Word Challenge",
    description: "Temporarily spawns a high-value bonus word for extra points",
    rarity: "epic",
    icon: "🎁",
    effect: {
      type: "bonus_word"
    }
  },

  // ===== LEGENDARY POWER-UPS =====
  {
    id: "mega_time_boost",
    name: "Mega Time Boost",
    description: "Large time bonus (+20s) for critical situations",
    rarity: "legendary",
    icon: "⏳",
    effect: {
      type: "mega_time_boost",
      value: 20 // seconds
    }
  },
  {
    id: "ultimate_combo",
    name: "Ultimate Combo Multiplier",
    description: "Temporarily multiplies score by 3x for next few words",
    rarity: "legendary",
    icon: "🌟",
    effect: {
      type: "ultimate_combo",
      value: 3.0,
      duration: 3 // rounds
    }
  },
  {
    id: "powerup_amplifier",
    name: "Power-Up Amplifier",
    description: "Enhances all other active power-ups for next 3 words",
    rarity: "legendary",
    icon: "🔥",
    effect: {
      type: "powerup_amplifier",
      duration: 3 // rounds
    }
  },
  {
    id: "guaranteed_rare",
    name: "Guaranteed Rare Word",
    description: "Next word is guaranteed to contain rare letters for high scoring",
    rarity: "legendary",
    icon: "💰",
    effect: {
      type: "guaranteed_rare",
      duration: 1 // rounds
    }
  }
];

// Helper functions
export function getPowerUpsByRarity(rarity: string) {
  return POWER_UPS.filter(powerUp => powerUp.rarity === rarity);
}

export function getPowerUpById(id: string) {
  return POWER_UPS.find(powerUp => powerUp.id === id);
}

export function getAvailablePowerUps(level: number) {
  return POWER_UPS.filter(powerUp => {
    const unlockLevel = {
      common: 1,
      uncommon: 3,
      rare: 6,
      epic: 10,
      legendary: 15
    }[powerUp.rarity];
    return level >= unlockLevel;
  });
}