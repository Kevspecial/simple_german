import React from "react";
import Link from "next/link";

export const LevelMap = ({ 
  currentLevel, 
  progressData 
}: { 
  currentLevel: string, 
  progressData: any[] 
}) => {
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  
  return (
    <div className="relative flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border dark:border-gray-800">
      {/* Background Path Line */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300 dark:bg-gray-700 -translate-y-1/2 z-0" />
      
      {levels.map((level, index) => {
        const levelProgress = progressData.find(p => p.level === level);
        const isCompleted = levelProgress?.lessonsDone === levelProgress?.lessonsTotal;
        const isCurrent = currentLevel === level;
        const isLocked = levels.indexOf(currentLevel) < index;

        return (
          <div key={level} className="relative z-10 flex flex-col items-center gap-2">
            <Link 
              href={isLocked ? "#" : `/levels?level=${level}`} 
              className={`
                w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all
                ${isCurrent ? "bg-blue-600 text-white scale-110 ring-4 ring-blue-200 dark:ring-blue-900" : ""}
                ${isCompleted ? "bg-green-500 text-white" : "bg-white dark:bg-gray-800 text-gray-400 border dark:border-gray-700"}
                ${isLocked ? "opacity-50 cursor-not-allowed" : "hover:scale-105"}
              `}
            >
              {level}
            </Link>
            <span className="text-[10px] font-medium text-gray-500 uppercase">
              {isLocked ? "Locked" : `${levelProgress?.lessonsDone || 0}/${levelProgress?.lessonsTotal || 5}`}
            </span>
          </div>
        );
      })}
    </div>
  );
};
