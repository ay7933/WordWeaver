import { useWordGame } from "../lib/stores/useWordGame";
import { useAudio } from "../lib/stores/useAudio";

export function CardPicking() {
  const { faceDownCards, pickedCards, pickFaceDownCard } = useWordGame();
  const { playHit } = useAudio();
  
  // Debug logging
  console.log("Face down cards:", faceDownCards.length);
  console.log("Picked cards:", pickedCards.length);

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
              disabled={pickedCards.length >= 14}
              className="w-16 h-20 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center text-white text-2xl font-bold shadow-lg transition-all duration-200 hover:scale-105"
            >
              ?
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Showing {faceDownCards.length} cards available to pick from
        </p>
      </div>

      {/* Picked cards with letters visible */}
      {pickedCards.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Cards You've Picked
          </h3>
          <div className="flex flex-wrap gap-2">
            {pickedCards.map((card, index) => (
              <div
                key={card.id}
                className="w-16 h-20 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg text-2xl"
              >
                {card.letter}
              </div>
            ))}
          </div>
          <p className="text-gray-600 mt-2 text-sm">
            These are your picked letters - you'll play with these once you have 14
          </p>
        </div>
      )}
    </div>
  );
}