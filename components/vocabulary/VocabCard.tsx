import React, { useState } from "react";

export const VocabCard = ({ item, onRate }: { 
  item: { german: string; english: string; article?: string }, 
  onRate: (rating: number) => void 
}) => {
  const [showTranslation, setShowTranslation] = useState(false);

  return (
    <div className="w-full max-w-md mx-auto p-8 bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-3xl shadow-xl text-center space-y-6 min-h-[300px] flex flex-col justify-center">
      <div className="space-y-2">
        <div className="text-sm text-gray-400 uppercase font-bold tracking-wider">German</div>
        <div className="text-4xl font-bold text-gray-900 dark:text-white">
          {item.article && `${item.article} `}
          {item.german}
        </div>
      </div>

      <div className={`transition-all duration-300 overflow-hidden ${showTranslation ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="space-y-2 py-4 border-t dark:border-gray-800">
          <div className="text-sm text-gray-400 uppercase font-bold tracking-wider">English</div>
          <div className="text-2xl font-medium text-gray-700 dark:text-gray-300">{item.english}</div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {!showTranslation ? (
          <button 
            onClick={() => setShowTranslation(true)}
            className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
          >
            Show Translation
          </button>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((rating) => (
              <button
                key={rating}
                onClick={() => onRate(rating)}
                className="py-2 bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg text-sm font-bold transition-colors"
              >
                {rating === 1 ? "Again" : rating === 2 ? "Hard" : rating === 3 ? "Good" : "Easy"}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
