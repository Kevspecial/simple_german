import { AnthropicAdapter } from "./anthropic";
import { OpenRouterAdapter } from "./openrouter";
import { OllamaAdapter } from "./ollama";

export class AIError extends Error {
// ...
  constructor(public message: string, public retryable: boolean = false, public status?: number) {
    super(message);
    this.name = "AIError";
  }
}

export type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

export interface ChatOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface ChatResponse {
  content: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
  };
}

export interface AIProvider {
  name: string;
  chat(messages: Message[], options: ChatOptions): Promise<ChatResponse>;
  streamChat(messages: Message[], options: ChatOptions): Promise<ReadableStream>;
}

class AIGateway {
  private static instance: AIGateway;
  private providers: Map<string, AIProvider> = new Map();
  private readonly fallbackChain = ["anthropic", "openrouter", "ollama"];

  private constructor() {}

  public static getInstance(): AIGateway {
    if (!AIGateway.instance) AIGateway.instance = new AIGateway();
    return AIGateway.instance;
  }

  public registerProvider(name: string, provider: AIProvider) {
    this.providers.set(name, provider);
  }

  public getProvider(name?: string): AIProvider {
    const providerName = name || process.env.AI_PROVIDER || "anthropic";
    const provider = this.providers.get(providerName);
    if (!provider) throw new Error(`AI Provider ${providerName} not registered`);
    return provider;
  }

  public async executeWithFallback<T>(action: (p: AIProvider) => Promise<T>): Promise<T> {
    const primaryName = process.env.AI_PROVIDER || "anthropic";
    let lastError: Error | null = null;

    for (const name of this.fallbackChain) {
      try {
        const provider = this.getProvider(name);
        return await action(provider);
      } catch (e) {
        lastError = e;
        if (e instanceof AIError && !e.retryable) throw e;
        console.warn(`Provider ${name} failed, trying next fallback...`);
      }
    }
    throw lastError || new Error("All AI providers failed");
  }
}

export const aiGateway = AIGateway.getInstance();

// Register default providers
aiGateway.registerProvider("anthropic", new AnthropicAdapter());
aiGateway.registerProvider("openrouter", new OpenRouterAdapter());
aiGateway.registerProvider("ollama", new OllamaAdapter());

