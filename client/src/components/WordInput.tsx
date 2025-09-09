import { useState } from "react";
import { useWordGame } from "../lib/stores/useWordGame";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function WordInput() {
  const [word, setWord] = useState("");
  const { submitWord, selectedCards } = useWordGame();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim()) return;

    const success = await submitWord(word.toUpperCase());
    if (success) {
      setWord("");
    }
  };

  const canSubmitWord = word.length >= 2 && selectedCards.length > 0;

  return (
    <div className="bg-white rounded-lg p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Form a Word</h3>
      <form onSubmit={handleSubmit} className="flex gap-4">
        <Input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value.toUpperCase())}
          placeholder="Type your word here..."
          className="flex-1 text-lg"
          maxLength={14}
        />
        <Button
          type="submit"
          disabled={!canSubmitWord}
          className="px-8"
        >
          Submit Word
        </Button>
      </form>
      <p className="text-sm text-gray-600 mt-2">
        Use the letters you've selected to form words. Minimum 2 letters required.
      </p>
    </div>
  );
}
