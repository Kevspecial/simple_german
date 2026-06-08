import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const { id, rating } = await req.json();
    if (!id || !rating) return new Response("Missing id or rating", { status: 400 });

    const item = await db.vocabularyItem.findUnique({ where: { id } });
    if (!item) return new Response("Item not found", { status: 404 });

    // Simplified SM-2 Algorithm
    let { interval, easeFactor } = item;
    
    if (rating === 1) {
      interval = 1;
      easeFactor = Math.max(1.3, easeFactor - 0.2);
    } else {
      const multiplier = rating === 2 ? 1.2 : rating === 3 ? 2.5 : 4;
      interval = Math.ceil(interval * multiplier);
      easeFactor = easeFactor + (0.1 * (rating - 3));
    }

    const nextReviewAt = new Date();
    nextReviewAt.setDate(nextReviewAt.getDate() + interval);

    const updated = await db.vocabularyItem.update({
      where: { id },
      data: {
        interval,
        easeFactor,
        nextReviewAt,
        repetitions: { increment: 1 }
      },
    });

    return Response.json(updated);
  } catch (error) {
    console.error("Review Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
