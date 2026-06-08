import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const { searchParams } = new URL(req.url);
    const level = searchParams.get("level");

    const words = await db.vocabularyItem.findMany({
      where: {
        user: { clerkId: userId },
        ...(level ? { level: level as any } : {}),
      },
      orderBy: { createdAt: "desc" },
    });

    return Response.json(words);
  } catch (error) {
    console.error("Get Vocabulary Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const body = await req.json();
    const { word, translation, article, level, lessonId } = body;

    if (!word || !translation) {
      return new Response("Missing word or translation", { status: 400 });
    }

    const user = await db.user.findUnique({
      where: { clerkId: userId }
    });

    if (!user) return new Response("User not found", { status: 404 });

    const item = await db.vocabularyItem.upsert({
      where: {
        // Custom composite key simulation since Prisma doesn't have unique on non-IDs easily without schema changes
        // We use a simple create for now or a custom findFirst’
      },
      // For now, simple create to avoid complex unique constraints without schema update
      // In a real scenario, we'd use a unique index on [userId, german]
    });

    // Using create instead of upsert because we haven't defined a unique constraint for vocab items
    const newItem = await db.vocabularyItem.create({
      data: {
        userId: user.id,
        german: word,
        english: translation,
        article: article,
        level: level as any,
        lessonId: lessonId || "unknown",
      },
    });

    return Response.json(newItem);
  } catch (error) {
    console.error("Save Vocabulary Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
