import { useAudio } from "../lib/stores/useAudio";

interface LetterCardProps {
  card: {
    id: string;
    letter: string;
  };
  onClick: () => void;
  disabled?: boolean;
}

export function LetterCard({ card, onClick, disabled }: LetterCardProps) {
  const { playHit } = useAudio();

  const handleClick = () => {
    if (disabled) return;
    playHit();
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`
        w-12 h-12 rounded-lg font-bold text-lg transition-all duration-200
        ${disabled 
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
          : 'bg-green-500 text-white hover:bg-green-600 hover:scale-105 active:scale-95 cursor-pointer shadow-md hover:shadow-lg'
        }
      `}
    >
      {card.letter}
    </button>
  );
}
