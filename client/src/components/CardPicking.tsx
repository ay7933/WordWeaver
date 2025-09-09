import { useWordGame } from "../lib/stores/useWordGame";
import { useAudio } from "../lib/stores/useAudio";

export function CardPicking() {
  const { faceDownCards, pickedCards, pickFaceDownCard } = useWordGame();
  const { playHit } = useAudio();
  

  const handleCardClick = (cardId: string) => {
    playHit();
    pickFaceDownCard(cardId);
  };

  const remainingPicks = 14 - pickedCards.length;

  return (
    <div className="space-y-8">
      {/* Instructions */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Pick Your Cards</h2>
        <p className="text-gray-600 text-lg">
          Click on {remainingPicks} face-down cards to build your hand
        </p>
        <div className="mt-4">
          <div className="text-2xl font-bold text-blue-600">
            {pickedCards.length}/14 cards selected
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-blue-500 h-4 rounded-full transition-all duration-300"
            style={{ width: `${(pickedCards.length / 14) * 100}%` }}
          />
        </div>
        <p className="text-center text-gray-600 mt-2">
          Pick {remainingPicks} more cards to continue
        </p>
      </div>

      {/* Face-down card grid */}
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Available Cards - Click to Pick
        </h3>
        <div className="grid grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
          {faceDownCards.length === 0 && (
            <div className="col-span-full text-center text-red-500">
              No face-down cards available!
            </div>
          )}
          {faceDownCards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              disabled={pickedCards.length >= 14 || card.isPicked}
              className={`
                w-16 h-20 rounded-lg flex items-center justify-center text-white text-2xl font-bold shadow-lg transition-all duration-300
                ${
                  card.isPicked 
                    ? 'bg-green-500 border-2 border-green-300 transform scale-105' 
                    : pickedCards.length >= 14
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 hover:scale-105 cursor-pointer'
                }
              `}
            >
              {card.isPicked ? card.letter : '?'}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Showing {faceDownCards.length} cards available to pick from
        </p>
      </div>

      {/* Instructions for picked cards */}
      {pickedCards.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800 text-center">
            ✓ Picked cards are highlighted in <span className="font-bold">green</span> and show their letters. 
            Pick {14 - pickedCards.length} more to continue!
          </p>
        </div>
      )}
    </div>
  );
}