import { AIProvider, AIResponse, Message } from "./provider";

export class OllamaAdapter implements AIProvider {
  name = "ollama";
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
  }

  async chat(messages: Message[]): Promise<AIResponse> {
    const response = await fetch(`${this.baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL || "llama3",
        messages: messages,
        stream: false,
      }),
    });

    const data = await response.json();
    return {
      text: data.message.content,
      usage: {
        promptTokens: data.prompt_eval_count,
        completionTokens: data.eval_count,
      },
    };
  }

  async streamChat(messages: Message[]): Promise<AsyncIterable<string>> {
    const response = await fetch(`${this.baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL || "llama3",
        messages: messages,
        stream: true,
      }),
    });

    return (async function* () {
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) return;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");
        
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const data = JSON.parse(line);
            if (data.message?.content) yield data.message.content;
            if (data.done) return;
          } catch (e) {
            // Skip partial JSON
          }
        }
      }
    })();
  }
}
