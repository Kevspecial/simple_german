import Anthropic from "@anthropic-ai/sdk";
import { AIProvider, AIResponse, Message } from "./provider";

export class AnthropicAdapter implements AIProvider {
  name = "anthropic";
  private client: Anthropic;

  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }

  async chat(messages: Message[]): Promise<AIResponse> {
    const system = messages.find(m => m.role === "system")?.content || "";
    const userMessages = messages.filter(m => m.role !== "system");

    const response = await this.client.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 1024,
      system: system,
      messages: userMessages as any,
    });

    return {
      text: response.content[0].text as string,
      usage: {
        promptTokens: response.usage.input_tokens,
        completionTokens: response.usage.output_tokens,
      },
    };
  }

  async streamChat(messages: Message[]): Promise<AsyncIterable<string>> {
    const system = messages.find(m => m.role === "system")?.content || "";
    const userMessages = messages.filter(m => m.role !== "system");

    const stream = await this.client.messages.stream({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 1024,
      system: system,
      messages: userMessages as any,
    });

    return (async function* () {
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text") {
          yield event.delta.text;
        }
      }
    })();
  }
}
