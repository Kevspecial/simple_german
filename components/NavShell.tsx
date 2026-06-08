import React from "react";
import Link from "next/link";

export const NavShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Sidebar */}
      <aside className="w-64 border-r dark:border-gray-800 flex flex-col p-4 gap-6 hidden md:flex">
        <div className="px-2 py-4">
          <h1 className="text-xl font-black tracking-tighter text-blue-600">GERMAN AI</h1>
        </div>
        
        <nav className="flex flex-col gap-1">
          <Link href="/dashboard" className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium">
            Dashboard
          </Link>
          <Link href="/levels" className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium">
            Curriculum
          </Link>
          <Link href="/vocabulary" className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium">
            Vocabulary
          </Link>
          <Link href="/profile" className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium">
            Profile
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative">
        {children}
      </main>
    </div>
  );
};
