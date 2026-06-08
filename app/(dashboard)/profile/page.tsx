import React from "react";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export default async function ProfilePage() {
  const { userId } = await auth();
  if (!userId) return <div className="p-8">Unauthorized</div>;

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) return <div className="p-8">User not found</div>;

  return (
    <div className="p-8 max-w-3xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Profile Settings</h1>
        <p className="text-gray-500">Manage your learning preferences and account.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Account Section */}
        <section className="p-6 bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl space-y-4">
          <h2 className="text-lg font-semibold mb-4">Account Information</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase">Email</label>
              <div className="text-gray-900 dark:text-gray-100">{user.email}</div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase">Current Level</label>
              <div className="text-lg font-bold text-blue-600">{user.currentLevel}</div>
            </div>
          </div>
        </section>

        {/* Learning Settings */}
        <section className="p-6 bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl space-y-4">
          <h2 className="text-lg font-semibold mb-4">Learning Settings</h2>
          <form action={updateLevel} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Manual Level Override</label>
              <select 
                name="level"
                className="w-full p-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="A1">A1 (Beginner)</option>
                <option value="A2">A2 (Elementary)</option>
                <option value="B1">B1 (Intermediate)</option>
                <option value="B2">B2 (Upper Intermediate)</option>
                <option value="C1">C1 (Advanced)</option>
                <option value="C2">C2 (Mastery)</option>
              </select>
            </div>
            <button 
              type="submit"
              className="w-full py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              Update Level
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

async function updateLevel(formData: FormData) {
  "use server";
  const { userId } = await auth();
  if (!userId) return;

  const level = formData.get("level");
  const user = await db.user.findUnique({ where: { clerkId: userId } });
  
  if (user) {
    await db.user.update({
      where: { id: user.id },
      data: { currentLevel: level as any }
    });
  }
}
