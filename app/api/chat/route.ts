import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { buildSystemPrompt } from "@/lib/prompts";
import { AIGateway } from "@/lib/ai/provider";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new Response("Unauthorized", { status: 401 });
    }

    const { messages, lessonId, level, lessonTitle, lessonObjective } = await req.json();

    if (!messages || !lessonId) {
      return new Response("Missing required parameters", { status: 400 });
    }

    const systemPrompt = buildSystemPrompt({ level, lessonTitle, lessonObjective });
    
    // Construct the messages array for the AI provider, including the system prompt
    const aiMessages = [
      { role: "system", content: systemPrompt },
      ...messages,
    ];

    const provider = await AIGateway.getProvider();
    const stream = await provider.streamChat(aiMessages);

    // We use a TransformStream to handle the response
    const streamResponse = new TransformStream();
    const writer = streamResponse.writable.getWriter();
    const reader = streamResponse.readable.getReader();

    // This is the part that actually streams from the AI provider to the client
    (async () => {
      try {
        for await (const chunk of stream) {
          await writer.write(new TextEncoder().encode(chunk));
        }
      } catch (error) {
        console.error("Streaming error:", error);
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
    console.error("Chat API error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
