import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { PLACEMENT_PROMPT } from "@/lib/prompts";
import { AIGateway } from "@/lib/ai/provider";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new Response("Unauthorized", { status: 401 });
    }

    const { messages } = await req.json();
    if (!messages) {
      return new Response("Missing messages", { status: 400 });
    }

    const aiMessages = [
      { role: "system", content: PLACEMENT_PROMPT },
      ...messages,
    ];

    const provider = await AIGateway.getProvider();
    const stream = await provider.streamChat(aiMessages);

    const streamResponse = new TransformStream();
    const writer = streamResponse.writable.getWriter();

    (async () => {
      let fullResponse = "";
      try {
        for await (const chunk of stream) {
          fullResponse += chunk;
          await writer.write(new TextEncoder().encode(chunk));
        }
        
        // Parse [LEVEL:XX] from the full response and update the user
        const levelMatch = fullResponse.match(/\[LEVEL:(A1|A2|B1|B2|C1|C2)\]/);
        if (levelMatch) {
          const detectedLevel = levelMatch[1];
          
          // We need the internal DB userId, not just the clerkId
          const user = await db.user.findUnique({
            where: { clerkId: userId }
          });

          if (user) {
            await db.user.update({
              where: { id: user.id },
              data: { currentLevel: detectedLevel as any }
            });
          }
        }
      } catch (error) {
        console.error("Placement streaming error:", error);
      } finally {
        await writer.close();
      }
    })();

    return new Response(streamResponse.readable, {
      headers: { 
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        "Connection": "keep-alive",
      },
    });

  } catch (error) {
    console.error("Placement API error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
