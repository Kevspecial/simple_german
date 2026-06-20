"use client";

import React, { useEffect, useState } from "react";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { LESSONS } from "@/lib/prompts";
import { notFound } from "next/navigation";

export default function LessonPage({ params }: { params: { lessonId: string } }) {
  const { lessonId } = params;
  const [lesson, setLesson] = useState<any>(null);

  useEffect(() => {
    let foundLesson = null;
    for (const level in LESSONS) {
      const lessonData = LESSONS[level].find(l => l.id === lessonId);
      if (lessonData) {
        foundLesson = { ...lessonData, level };
        break;
      }
    }
    
    if (foundLesson) {
      setLesson(foundLesson);
    }
  }, [lessonId]);

  if (!lesson) {
    return <div className="flex items-center justify-center h-screen">Loading lesson...</div>;
  }

  return (
    <div className="flex flex-col h-screen">
      <header className="p-4 border-b dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-950">
        <div>
          <h1 className="text-xl font-bold">{lesson.title}</h1>
          <p className="text-sm text-gray-500">{lesson.objective}</p>
        </div>
        <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
          {lesson.level}
        </div>
      </header>
      
      <div className="flex-1 overflow-hidden">
        <ChatWindow 
          context={{
            lessonId: lesson.id,
            level: lesson.level,
            lessonTitle: lesson.title,
            lessonObjective: lesson.objective
          }} 
        />
      </div>
    </div>
  );
}
