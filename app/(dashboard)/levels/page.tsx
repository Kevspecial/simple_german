import React from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { LESSONS } from "@/lib/prompts";

export default async function LevelsPage({ searchParams }: { searchParams: { level?: string } }) {
  const { userId } = await auth();
  if (!userId) return <div className="p-8">Unauthorized</div>;

  const targetLevel = searchParams.level || "A1";
  const lessons = LESSONS[targetLevel as keyof typeof LESSONS] || LESSONS.A1;

  const user = await db.user.findUnique({
    where: { clerkId: userId },
    include: { 
      progress: {
        where: { level: targetLevel as any }
      }
    }
  });

  if (!user) return <div className="p-8">User not found</div>;

  const levelProgress = user.progress[0];

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Level {targetLevel}</h1>
          <p className="text-gray-500">Master the foundations of this level to advance.</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold text-gray-400 uppercase">Progress</div>
          <div className="text-xl font-bold">{levelProgress?.lessonsDone || 0} / {lessons.length} Lessons</div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {lessons.map((lesson) => {
          const isCompleted = levelProgress?.lessonsDone > 0 && 
            (LESSONS[targetLevel as keyof typeof LESSONS].indexOf(lesson)) < (levelProgress?.lessonsDone || 0);

          return (
            <Link 
              key={lesson.id} 
              href={`/lesson/${lesson.id}`}
              className={`
                p-6 rounded-2xl border transition-all flex items-center justify-between
                ${isCompleted 
                  ? "bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800" 
                  : "bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800 hover:border-blue-400"}
              `}
            >
              <div className="flex items-center gap-4">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold
                  ${isCompleted ? "bg-green-500 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-500"}
                `}>
                  {lesson.badge.replace("Lesson ", "")}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{lesson.title}</h3>
                  <p className="text-sm text-gray-500">{lesson.objective}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {isCompleted ? (
                  <span className="text-green-600 text-sm font-bold">Completed ✓</span>
                ) : (
                  <span className="text-blue-600 text-sm font-bold">Start →</span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
