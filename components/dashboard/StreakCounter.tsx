import React from "react";
import { Flame } from "lucide-react";

export const StreakCounter = ({ streak }: { streak: number }) => {
  return (
    <div className="flex items-center gap-1.5 text-sm font-medium text-amber-600">
      <Flame size={16} className="text-amber-500" />
      <span>{streak} day streak</span>
    </div>
  );
};
