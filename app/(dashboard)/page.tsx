import React from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { LevelMap } from "@/components/dashboard/LevelMap";
import { StreakCounter } from "@/components/dashboard/StreakCounter";
import { BookOpen } from "lucide-react";

function getGermanGreeting(name: string | null | undefined): string {
  const hour = new Date().getHours();
  const displayName = name || "Lernender";
  if (hour < 12) return `Guten Morgen, ${displayName}`;
  if (hour < 18) return `Guten Tag, ${displayName}`;
  return `Guten Abend, ${displayName}`;
}

function formatDate(): string {
  return new Date().toLocaleDateString("en-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) return <div className="p-8">Unauthorized</div>;

  const user = await db.user.findUnique({
    where: { clerkId: userId },
    include: {
      progress: true,
      vocabulary: { select: { id: true, nextReviewAt: true } },
    },
  });

  if (!user) return <div className="p-8">User not found</div>;

  const lessonsCompleted = user.progress.reduce(
    (sum, p) => sum + p.lessonsDone,
    0
  );
  const wordsInReview = user.vocabulary.filter(
    (v) => new Date(v.nextReviewAt) <= new Date()
  ).length;
  const totalVocab = user.vocabulary.length;

  const stats = [
    {
      label: "Current Level",
      value: user.currentLevel,
      accent: "border-l-teal-500",
    },
    {
      label: "Lessons Done",
      value: lessonsCompleted,
      accent: "border-l-stone-300",
    },
    {
      label: "Words Due",
      value: wordsInReview,
      accent: "border-l-amber-400",
    },
    {
      label: "Day Streak",
      value: user.streakDays,
      accent: "border-l-stone-300",
    },
  ];

  return (
    <div
      className="min-h-full px-8 py-10 max-w-4xl mx-auto space-y-8"
      style={{ background: "#FAFAF9" }}
    >
      {/* Section A — Top bar */}
      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-stone-950 tracking-tight">
            {getGermanGreeting(user.name)}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {formatDate()} &middot; Level {user.currentLevel}
          </p>
        </div>
        <div className="pt-1">
          <StreakCounter streak={user.streakDays} />
        </div>
      </header>

      {/* Section B — Stat strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`rounded-xl border border-stone-200 bg-white p-4 border-l-4 ${stat.accent}`}
          >
            <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
              {stat.label}
            </p>
            <p className="text-3xl font-bold text-stone-950 tabular-nums leading-none">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Section C — Two-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — Level progress */}
        <div className="lg:col-span-2 rounded-xl border border-stone-200 bg-white p-6">
          <LevelMap
            currentLevel={user.currentLevel}
            progressData={user.progress}
          />
        </div>

        {/* Right — Today card */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          {/* Today's lesson CTA */}
          <div className="rounded-xl border border-stone-200 bg-white p-6 flex flex-col gap-4">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Today
            </p>
            <div>
              <p className="text-sm font-semibold text-stone-800 mb-1">
                Continue Level {user.currentLevel}
              </p>
              <p className="text-sm text-gray-500">
                Keep your streak going with today&apos;s lesson.
              </p>
            </div>
            <Link
              href={`/levels?level=${user.currentLevel}`}
              className="block w-full text-center text-sm font-medium bg-teal-500 text-white rounded-lg py-2.5 hover:bg-teal-600 transition-colors"
            >
              Start Today&apos;s Lesson
            </Link>

            {wordsInReview > 0 && (
              <Link
                href="/vocabulary"
                className="flex items-center justify-center gap-1.5 text-sm text-teal-700 hover:text-teal-900 transition-colors font-medium"
              >
                <BookOpen size={14} />
                Review {wordsInReview} word{wordsInReview !== 1 ? "s" : ""} due
              </Link>
            )}
          </div>

          {/* Quick stats summary */}
          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-4">
              Vocabulary
            </p>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-bold text-stone-950 tabular-nums leading-none">
                {totalVocab}
              </p>
              <p className="text-sm text-gray-500 mb-0.5">words learned</p>
            </div>
            {wordsInReview > 0 && (
              <p className="text-xs text-amber-600 mt-2 font-medium">
                {wordsInReview} due for review
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
