export type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

export interface AIResponse {
  text: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
  };
}

export interface AIProvider {
  name: string;
  chat(messages: Message[]): Promise<AIResponse>;
  streamChat(messages: Message[]): Promise<AsyncIterable<string>>;
}

export class AIGateway {
  private static provider: AIProvider;

  static async getProvider(): Promise<AIProvider> {
    if (this.provider) return this.provider;

    const providerName = process.env.AI_PROVIDER || "anthropic";
    
    switch (providerName) {
      case "anthropic":
        const { AnthropicAdapter } = await import("./anthropic");
        this.provider = new AnthropicAdapter();
        break;
      case "openrouter":
        const { OpenRouterAdapter } = await import("./openrouter");
        this.provider = new OpenRouterAdapter();
        break;
      case "ollama":
        const { OllamaAdapter } = await import("./ollama");
        this.provider = new OllamaAdapter();
        break;
      default:
        throw new Error(`Unsupported AI provider: ${providerName}`);
    }

    return this.provider;
  }
}
