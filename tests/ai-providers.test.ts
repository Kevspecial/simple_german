import { describe, it, expect, vi } from "vitest";
import { aiGateway, AIProvider, AIError } from "../lib/ai/provider";

describe("AIGateway", () => {
  class MockProvider implements AIProvider {
    name: string;
    constructor(name: string, public shouldFail = false, public fatal = false) {
      this.name = name;
    }

    async chat(messages: any[], options: any) {
      if (this.shouldFail) {
        throw new AIError("Mock Failure", !this.fatal, this.fatal ? 401 : 500);
      }
      return { content: `Success from ${this.name}`, usage: { promptTokens: 0, completionTokens: 0 } };
    }

    async streamChat() { return new ReadableStream(); }
  }

  it("should switch to fallback when primary fails with retryable error", async () => {
    const primary = new MockProvider("anthropic", true); // Retryable fail
    const secondary = new MockProvider("openrouter", false); // Success

    aiGateway.registerProvider("anthropic", primary);
    aiGateway.registerProvider("openrouter", secondary);
    process.env.AI_PROVIDER = "anthropic";

    const result = await aiGateway.executeWithFallback(async (p) => p.chat([], {}));
    expect(result.content).toBe("Success from openrouter");
  });

  it("should fail immediately when primary fails with fatal error", async () => {
    const primary = new MockProvider("anthropic", true, true); // Fatal fail (401)
    const secondary = new MockProvider("openrouter", false);

    aiGateway.registerProvider("anthropic", primary);
    aiGateway.registerProvider("openrouter", secondary);
    process.env.AI_PROVIDER = "anthropic";

    await expect(aiGateway.executeWithFallback(async (p) => p.chat([], {})))
      .rejects.toThrow("Mock Failure");
    // The error should not have fallen back to openrouter
  });

  it("should resolve to the provider specified in AI_PROVIDER", () => {
    aiGateway.registerProvider("ollama", new MockProvider("ollama"));
    process.env.AI_PROVIDER = "ollama";
    expect(aiGateway.getProvider().name).toBe("ollama");
  });
});
