import { AIProvider, Message, ChatOptions, ChatResponse, AIError } from "./provider";

export class OllamaAdapter implements AIProvider {
  name = "ollama";
  private baseUrl = process.env.OLLAMA_BASE_URL || "http://localhost:11434";

  async chat(messages: Message[], options: ChatOptions): Promise<ChatResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: options.model || "llama3",
          messages: messages,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new AIError(`Ollama error: ${response.statusText}`, true, response.status);
      }

      const data = await response.json();
      return {
        content: data.message.content,
        usage: { promptTokens: 0, completionTokens: 0 } // Ollama partial support for usage
      };
    } catch (e: any) {
      if (e instanceof AIError) throw e;
      throw new AIError(e.message, true);
    }
  }

  async streamChat(messages: Message[], options: ChatOptions): Promise<ReadableStream> {
    const response = await fetch(`${this.baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: options.model || "llama3",
        messages: messages,
        stream: true,
      }),
    });

    if (!response.ok) throw new Error(`Ollama stream failed: ${response.status}`);
    return response.body as ReadableStream;
  }
}
