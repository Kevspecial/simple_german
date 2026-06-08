import React from "react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

export const NavShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Sidebar */}
      <aside className="w-60 border-r border-stone-200 dark:border-gray-800 flex flex-col p-4 gap-4 hidden md:flex">
        <div className="px-2 py-3">
          <h1 className="text-base font-bold tracking-tight text-stone-950 dark:text-white">
            German AI
          </h1>
          <p className="text-xs text-gray-400 mt-0.5">Language Tutor</p>
        </div>

        <div className="border-t border-stone-100 dark:border-gray-800" />

        <nav className="flex flex-col gap-0.5">
          <Link
            href="/dashboard"
            className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/levels"
            className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
          >
            Curriculum
          </Link>
          <Link
            href="/vocabulary"
            className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
          >
            Vocabulary
          </Link>
          <Link
            href="/profile"
            className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
          >
            Profile
          </Link>
        </nav>

        <div className="mt-auto p-2 border-t border-stone-100 dark:border-gray-800 flex justify-center">
          <UserButton afterSignOutUrl="/" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative">{children}</main>
    </div>
  );
};
