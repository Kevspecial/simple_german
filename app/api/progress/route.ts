import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { LESSONS } from "@/lib/prompts";

export async function GET(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const progress = await db.levelProgress.findMany({
      where: {
        user: { clerkId: userId },
      },
      orderBy: { level: "asc" },
    });

    return Response.json(progress);
  } catch (error) {
    console.error("Progress GET Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const { lessonId, level } = await req.json();
    if (!lessonId || !level) {
      return new Response("Missing lessonId or level", { status: 400 });
    }

    const user = await db.user.findUnique({
      where: { clerkId: userId }
    });

    if (!user) return new Response("User not found", { status: 404 });

    // Mark lesson as complete: increment lessonsDone for the level
    const progress = await db.levelProgress.upsert({
      where: {
        // We use a simple unique constraint simulation if not defined in schema
        // Since schema.prisma doesn't have [userId, level] unique, we find it first
      },
      create: {
        userId: user.id,
        level: level as any,
        lessonsTotal: LESSONS[level as any]?.length || 5,
        lessonsDone: 1,
      },
    });

    // Actual logic since we can't use upsert easily without a unique constraint on [userId, level]
    let levelProgress = await db.levelProgress.findFirst({
      where: { userId: user.id, level: level as any }
    });

    if (!levelProgress) {
      levelProgress = await db.levelProgress.create({
        data: {
          userId: user.id,
          level: level as any,
          lessonsTotal: LESSONS[level as any]?.length || 5,
          lessonsDone: 1,
        }
      });
    } else {
      levelProgress = await db.levelProgress.update({
        where: { id: levelProgress.id },
        data: { lessonsDone: { increment: 1 } }
      });
    }

    // Check if level is completed to unlock/update user's current level
    if (levelProgress.lessonsDone >= levelProgress.lessonsTotal) {
      const levelsOrder = ["A1", "A2", "B1", "B2", "C1", "C2"];
      const currentIndex = levelsOrder.indexOf(level);
      if (currentIndex < levelsOrder.length - 1) {
        const nextLevel = levelsOrder[currentIndex + 1];
        await db.user.update({
          where: { id: user.id },
          data: { currentLevel: nextLevel as any }
        });
      }
    }

    return Response.json({ success: true, progress: levelProgress });
  } catch (error) {
    console.error("Progress POST Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
