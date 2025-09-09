import { useEffect, useState } from "react";
import { useWordGame } from "../lib/stores/useWordGame";

interface CardRevealProps {
  cards: Array<{ id: string; letter: string }>;
  onComplete: () => void;
}

export function CardReveal({ cards, onComplete }: CardRevealProps) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [flippingCards, setFlippingCards] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (cards.length === 0) return;

    const interval = setInterval(() => {
      setRevealedCount(prev => {
        const next = prev + 1;
        
        // Add the card to flipping animation
        setFlippingCards(prev => new Set([...prev, next - 1]));
        
        // Remove from flipping after animation
        setTimeout(() => {
          setFlippingCards(prev => {
            const newSet = new Set(prev);
            newSet.delete(next - 1);
            return newSet;
          });
        }, 600);

        if (next >= cards.length) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 1000);
        }
        
        return next;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [cards.length, onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-8">
          Revealing Your Cards...
        </h2>
        
        <div className="grid grid-cols-7 gap-4 mb-8">
          {cards.map((card, index) => (
            <div
              key={card.id}
              className="relative w-16 h-20 mx-auto"
            >
              {/* Face-down card */}
              <div
                className={`
                  absolute inset-0 w-full h-full rounded-lg bg-gradient-to-br from-blue-600 to-blue-800
                  flex items-center justify-center text-white text-2xl transition-transform duration-600
                  backface-hidden transform-style-preserve-3d
                  ${flippingCards.has(index) ? 'rotateY-180' : 'rotateY-0'}
                  ${index < revealedCount ? 'opacity-0' : 'opacity-100'}
                `}
              >
                ?
              </div>
              
              {/* Face-up card */}
              <div
                className={`
                  absolute inset-0 w-full h-full rounded-lg bg-white border-2 border-gray-200
                  flex items-center justify-center text-gray-800 text-2xl font-bold transition-transform duration-600
                  shadow-lg backface-hidden transform-style-preserve-3d
                  ${flippingCards.has(index) ? 'rotateY-0' : 'rotateY-180'}
                  ${index < revealedCount ? 'opacity-100' : 'opacity-0'}
                `}
              >
                {card.letter}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg p-6 shadow-lg">
          <div className="text-2xl font-bold text-blue-600 mb-2">
            {revealedCount}/{cards.length} cards revealed
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${(revealedCount / cards.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}