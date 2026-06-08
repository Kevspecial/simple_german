import React from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { LevelMap } from "@/components/dashboard/LevelMap";
import { StreakCounter } from "@/components/dashboard/StreakCounter";

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) return <div className="p-8">Unauthorized</div>;

  const user = await db.user.findUnique({
    where: { clerkId: userId },
    include: { progress: true }
  });

  if (!user) return <div className="p-8">User not found</div>;

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold">Willkommen, {user.name || "Learner"}!</h1>
          <p className="text-gray-500">Let's continue your journey to German mastery.</p>
        </div>
        <StreakCounter streak={user.streakDays} />
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-2xl border dark:border-gray-800 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Your Progress</h2>
          <LevelMap 
            currentLevel={user.currentLevel} 
            progressData={user.progress} 
          />
        </div>
        
        <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold mb-2">Daily Goal</h2>
            <p className="text-blue-100 text-sm mb-4">Complete 1 lesson today to keep your streak alive!</p>
          </div>
          <Link 
            href={`/levels?level=${user.currentLevel}`}
            className="bg-white text-blue-600 text-center py-2 rounded-lg font-bold hover:bg-blue-50 transition-colors"
          >
            Start Learning
          </Link>
        </div>
      </section>
    </div>
  );
}
