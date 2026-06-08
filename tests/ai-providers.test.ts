import { describe, it, expect, vi } from "vitest";
import { AIGateway } from "../lib/ai/provider";
import { AnthropicAdapter } from "../lib/ai/anthropic";
import { OpenRouterAdapter } from "../lib/ai/openrouter";
import { OllamaAdapter } from "../lib/ai/ollama";

vi.mock("../lib/ai/anthropic");
vi.mock("../lib/ai/openrouter");
vi.mock("../lib/ai/ollama");

describe("AIGateway", () => {
  it("should return AnthropicAdapter when AI_PROVIDER is anthropic", async () => {
    process.env.AI_PROVIDER = "anthropic";
    // Clear internal cache
    (AIGateway as any).provider = undefined;
    
    const provider = await AIGateway.getProvider();
    expect(provider).toBeInstanceOf(AnthropicAdapter);
  });

  it("should return OpenRouterAdapter when AI_PROVIDER is openrouter", async () => {
    process.env.AI_PROVIDER = "openrouter";
    (AIGateway as any).provider = undefined;
    
    const provider = await AIGateway.getProvider();
    expect(provider).toBeInstanceOf(OpenRouterAdapter);
  });

  it("should return OllamaAdapter when AI_PROVIDER is ollama", async () => {
    process.env.AI_PROVIDER = "ollama";
    (AIGateway as any).provider = undefined;
    
    const provider = await AIGateway.getProvider();
    expect(provider).toBeInstanceOf(OllamaAdapter);
  });

  it("should throw error for unsupported provider", async () => {
    process.env.AI_PROVIDER = "unknown";
    (AIGateway as any).provider = undefined;
    
    await expect(AIGateway.getProvider()).rejects.toThrow("Unsupported AI provider: unknown");
  });
});
