# 🎮 WordWeaver

**A Nintendo-style word unscrambling game with comprehensive gamification, progression systems, achievements, and arcade-style gameplay.**

WordWeaver combines the classic challenge of word formation with modern gaming elements like power-ups, combo multipliers, achievements, and adaptive AI difficulty. Test your vocabulary skills while enjoying smooth progression through 11 levels of increasing difficulty!

## 🎯 How to Play

### Game Phases

**1. Tutorial Phase**
- Learn the basic mechanics with a guided word puzzle
- Practice letter selection and word formation

**2. Letter Selection**
- Choose from 6 available starting letters
- Each letter opens up different word possibilities
- Strategic selection affects your score potential

**3. Word Unscrambling** 
- Use your selected letter plus 5 additional scrambled letters
- Form valid English words by arranging the letters
- Submit your solution to score points

### Core Mechanics

- **Timer**: Start with 60 seconds, earn bonus time for each word
- **Scoring**: Earn points based on word length and difficulty
- **Experience**: Gain XP to level up and unlock power-ups
- **Combos**: Build streaks for score multipliers (up to 5x)
- **Achievements**: Unlock 10+ achievements for various milestones

## 🚀 Key Features

### 🎮 Gamification System
- **11 Levels**: Progress from beginner to Insane difficulty
- **Power-Up System**: 20 unique power-ups across 5 rarity tiers
- **Achievement System**: Track your accomplishments and milestones
- **Combo Multipliers**: Chain correct words for bonus points
- **High Score Tracking**: Persistent records across game sessions

### 🤖 AI-Powered Difficulty
- **Adaptive Difficulty**: Game adjusts based on your performance
- **4 Difficulty Tiers**: Easy, Medium, Hard, and Insane
- **Smart Word Selection**: AI picks words that match your skill level
- **Dynamic Scoring**: Higher difficulty = higher rewards

### ⚡ Power-Up System
**5 Rarity Tiers:**
- **Common** (Gray): Basic helpful effects
- **Uncommon** (Green): Useful gameplay enhancements  
- **Rare** (Blue): Significant advantages
- **Epic** (Purple): Powerful game-changing effects
- **Legendary** (Gold): Ultimate abilities

**Power-Up Categories:**
- Time manipulation (Extra Time, Time Freeze)
- Score boosters (Score Multiplier, Double Points)
- Letter assistance (Hint Letter, Undo Letter)
- Progression accelerators (Double XP, Level Skip)

### 🏆 Achievement System
- **Speedster**: Solve words quickly
- **Streak Master**: Build long chains
- **Word Explorer**: Use diverse vocabulary
- **Level Achievements**: Reach progression milestones
- **Perfect Games**: Complete flawless sessions

## 🎮 Difficulty Progression

| Level | Difficulty | XP Required | Features Unlocked |
|-------|------------|-------------|-------------------|
| 1-2   | Easy       | 50 XP       | Basic power-ups |
| 3-4   | Easy/Medium| 120 XP      | Uncommon power-ups |
| 5-6   | Medium     | 320 XP      | Rare power-ups |
| 7-8   | Medium/Hard| 600 XP      | Epic power-ups |
| 9-11  | Hard/Insane| 1400 XP     | Legendary power-ups |

## 🎨 Visual Design

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Smooth Animations**: Engaging transitions and effects
- **Color-Coded Difficulty**: Visual feedback for challenge levels
- **Progress Indicators**: Clear XP bars and achievement tracking
- **Mobile-Friendly**: Optimized for all screen sizes

## 🛠 Technical Stack

### Frontend
- **React 18** with TypeScript
- **Zustand** for state management
- **Tailwind CSS** for styling
- **Radix UI** components
- **Vite** for build tooling

### Backend
- **Node.js** with Express
- **TypeScript** throughout
- **PostgreSQL** with Drizzle ORM
- **Session management** for persistence

### Game Systems
- **AI Difficulty Engine**: Adaptive challenge scaling
- **Word Dictionary**: Comprehensive English word validation
- **Seeded RNG**: Deterministic gameplay for fairness
- **Power-Up Framework**: Modular effect system

## 🎯 Scoring System

**Base Points**: Word length (3-letter word = 3 points)

**Multipliers**:
- **Difficulty**: Easy ×1, Medium ×1.5, Hard ×2, Insane ×3
- **Combo**: Up to ×5 for consecutive correct words
- **Power-ups**: Various score multiplier effects

**Time Bonuses**:
- Easy: +3 seconds per letter
- Medium: +4 seconds per letter  
- Hard: +5 seconds per letter
- Insane: +6 seconds per letter

**Experience Rewards**:
- Easy: 5 XP + 1 per letter
- Medium: 8 XP + 2 per letter
- Hard: 12 XP + 3 per letter
- Insane: 20 XP + 5 per letter

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd wordweaver

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Setup
The game uses PostgreSQL for persistence. Configure your database connection in the environment variables.

## 🎮 Game Tips

1. **Strategic Letter Selection**: Choose letters that can form multiple words
2. **Build Combos**: Chain correct words together for massive score multipliers
3. **Time Management**: Balance speed with accuracy - time bonuses add up!
4. **Power-Up Strategy**: Save powerful effects for difficult words
5. **Difficulty Progression**: Let the AI adapt to challenge you appropriately

## 🤝 Contributing

WordWeaver is built with extensibility in mind:
- **Power-ups**: Easy to add new effects in the modular system
- **Achievements**: Simple configuration for new milestones
- **Word Dictionary**: Expandable vocabulary system
- **UI Components**: Reusable design system with Radix UI

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Ready to test your vocabulary skills? Start playing WordWeaver and become the ultimate word master!** 🏆