import React from "react";

export const StreakCounter = ({ streak }: { streak: number }) => {
  return (
    <div className="flex items-center gap-2 p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-2xl">
      <span className="text-2xl">🔥</span>
      <div>
        <div className="text-xs text-orange-600 dark:text-orange-400 font-bold uppercase">Current Streak</div>
        <div className="text-xl font-bold text-orange-700 dark:text-orange-300">{streak} Days</div>
      </div>
    </div>
  );
};
