import Anthropic from "@anthropic-ai/sdk";
import { AIProvider, Message, ChatOptions, ChatResponse, AIError } from "./provider";

export class AnthropicAdapter implements AIProvider {
  name = "anthropic";
  private client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  async chat(messages: Message[], options: ChatOptions): Promise<ChatResponse> {
    try {
      const response = await this.client.messages.create({
        model: options.model || "claude-3-5-sonnet-20240620",
        max_tokens: options.maxTokens || 1024,
        messages: messages.filter(m => m.role !== 'system'),
        system: messages.find(m => m.role === 'system')?.content || "",
      });
      return {
        content: response.content[0].text,
        usage: { promptTokens: response.usage.input_tokens, completionTokens: response.usage.output_tokens }
      };
    } catch (e: any) {
      const isRetryable = e.status === 429 || e.status >= 500;
      throw new AIError(e.message, isRetryable, e.status);
    }
  }

  async streamChat(messages: Message[], options: ChatOptions): Promise<ReadableStream> {
    const stream = await this.client.messages.stream({
      model: options.model || "claude-3-5-sonnet-20240620",
      max_tokens: options.maxTokens || 1024,
      messages: messages.filter(m => m.role !== 'system'),
      system: messages.find(m => m.role === 'system')?.content || "",
    });

    const reader = stream.stream.getReader();
    const encoder = new TextEncoder();

    return new ReadableStream({
      async pull(controller) {
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
          return;
        }
        controller.enqueue(encoder.encode(value));
      },
    });
  }
}
