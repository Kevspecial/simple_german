import React from "react";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import FlashcardSession from "@/components/vocabulary/FlashcardSession";

export default async function VocabularyPage() {
  const { userId } = await auth();
  if (!userId) return <div className="p-8">Unauthorized</div>;

  const vocabItems = await db.vocabularyItem.findMany({
    where: {
      user: { clerkId: userId },
      nextReviewAt: { lte: new Date() },
    },
    orderBy: { nextReviewAt: "asc" },
  });

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold">Vocabulary Review</h1>
          <p className="text-gray-500">Spaced repetition to lock in your German words.</p>
        </div>
        <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-medium">
          {vocabItems.length} words due
        </div>
      </header>

      <div className="flex flex-col items-center justify-center py-12">
        <FlashcardSession initialItems={vocabItems} />
      </div>
    </div>
  );
}
