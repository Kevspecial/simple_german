import React, { useState, useEffect } from "react";
import { VocabCard } from "./VocabCard";

export const FlashcardDeck = ({ items, onRate }: { 
  items: any[], 
  onRate: (id: string, rating: number) => void 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (items.length === 0) {
    return (
      <div className="text-center p-12 bg-gray-50 dark:bg-gray-900 rounded-2xl border dark:border-gray-800">
        <div className="text-4xl mb-4">🎉</div>
        <h3 className="text-xl font-bold mb-2">All caught up!</h3>
        <p className="text-gray-500">No words due for review right now.</p>
      </div>
    );
  }

  const currentItem = items[currentIndex];

  const handleRate = (rating: number) => {
    onRate(currentItem.id, rating);
    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <div className="space-y-6 max-w-md mx-auto w-full">
      <div className="flex justify-between items-center px-2">
        <span className="text-sm font-medium text-gray-500">
          Reviewing {currentIndex + 1} of {items.length}
        </span>
        <div className="w-32 h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all" 
            style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
          />
        </div>
      </div-div>
      
      <VocabCard item={currentItem} onRate={handleRate} />
    </div>
  );
};
