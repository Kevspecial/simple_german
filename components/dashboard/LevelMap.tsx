import React from "react";
import Link from "next/link";
import { Check, Lock } from "lucide-react";

const LEVEL_DESCRIPTIONS: Record<string, string> = {
  A1: "Beginner — greetings, basics",
  A2: "Elementary — everyday situations",
  B1: "Intermediate — travel & opinions",
  B2: "Upper Intermediate — complex topics",
  C1: "Advanced — fluent expression",
  C2: "Mastery — near-native proficiency",
};

export const LevelMap = ({
  currentLevel,
  progressData,
}: {
  currentLevel: string;
  progressData: any[];
}) => {
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const currentIndex = levels.indexOf(currentLevel);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
          Your Progress
        </p>
      </div>

      <div className="divide-y divide-stone-100">
        {levels.map((level, index) => {
          const levelProgress = progressData.find((p) => p.level === level);
          const done = levelProgress?.lessonsDone ?? 0;
          const total = levelProgress?.lessonsTotal ?? 5;
          const isCompleted = done >= total && total > 0;
          const isCurrent = currentLevel === level;
          const isLocked = currentIndex < index;
          const progressPct = total > 0 ? Math.round((done / total) * 100) : 0;

          return (
            <div
              key={level}
              className={`flex items-center gap-3 py-3 ${
                isCurrent ? "border-l-2 border-teal-500 pl-3 -ml-px" : "pl-0"
              }`}
            >
              {/* Level badge */}
              <span
                className={`inline-flex items-center justify-center text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${
                  isCurrent
                    ? "bg-teal-500 text-white"
                    : isCompleted
                    ? "bg-teal-50 text-teal-700"
                    : isLocked
                    ? "bg-gray-100 text-gray-400"
                    : "bg-stone-100 text-stone-600"
                }`}
              >
                {level}
              </span>

              {/* Description */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <span
                    className={`text-sm font-semibold ${
                      isLocked ? "text-gray-300" : "text-stone-800"
                    }`}
                  >
                    {LEVEL_DESCRIPTIONS[level]}
                  </span>
                  {isCompleted && (
                    <Check
                      size={13}
                      className="text-teal-500 shrink-0"
                      strokeWidth={2.5}
                    />
                  )}
                  {isLocked && (
                    <Lock size={11} className="text-gray-300 shrink-0" />
                  )}
                </div>

                {/* Progress bar */}
                {!isLocked && (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 rounded-full bg-stone-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isCompleted ? "bg-teal-400" : "bg-teal-500"
                        }`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 tabular-nums shrink-0">
                      {done}/{total}
                    </span>
                  </div>
                )}
              </div>

              {/* Action */}
              {!isLocked && !isCompleted && isCurrent && (
                <Link
                  href={`/levels?level=${level}`}
                  className="text-xs font-medium text-teal-600 hover:text-teal-800 transition-colors shrink-0"
                >
                  Continue
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
