import { AIProvider, Message, ChatOptions, ChatResponse, AIError } from "./provider";

export class OpenRouterAdapter implements AIProvider {
  name = "openrouter";
  private apiKey = process.env.OPENROUTER_API_KEY;

  async chat(messages: Message[], options: ChatOptions): Promise<ChatResponse> {
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: options.model || "anthropic/claude-3.5-sonnet",
          messages: messages.map(m => ({ role: m.role, content: m.content })),
          temperature: options.temperature ?? 0.7,
        }),
      });

      if (!response.ok) {
        throw new AIError(`OpenRouter error: ${response.statusText}`, response.status >= 500 || response.status === 429, response.status);
      }

      const data = await response.json();
      return {
        content: data.choices[0].message.content,
        usage: { 
          promptTokens: data.usage?.prompt_tokens || 0, 
          completionTokens: data.usage?.completion_tokens || 0 
        }
      };
    } catch (e: any) {
      if (e instanceof AIError) throw e;
      throw new AIError(e.message, true);
    }
  }

  async streamChat(messages: Message[], options: ChatOptions): Promise<ReadableStream> {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: options.model || "anthropic/claude-3.5-sonnet",
        messages: messages.map(m => ({ role: m.role, content: m.content })),
        stream: true,
      }),
    });

    if (!response.ok) throw new Error(`OpenRouter stream failed: ${response.status}`);
    return response.body as ReadableStream;
  }
}
