# Design Spec: AI Provider Interface & Gateway
Date: 2026-06-08
Status: Approved

## Overview
Implement a flexible AI provider system using the Strategy and Gateway patterns. This allows the application to switch between different AI backends (Anthropic, OpenRouter, Ollama) via environment variables and provides automatic fallback capabilities to ensure high availability.

## Architecture

### 1. AI Provider Interface
An `AIProvider` interface defines the contract for all adapters.
- `chat(messages: Message[], options: ChatOptions): Promise<ChatResponse>`
- `streamChat(messages: Message[], options: ChatOptions): Promise<ReadableStream>`

### 2. AIGateway Singleton
The `AIGateway` manages the active provider and the fallback logic.
- **Primary Provider**: Determined by the `AI_PROVIDER` environment variable.
- **Fallback Chain**: `Anthropic` $\rightarrow$ `OpenRouter` $\rightarrow$ `Ollama`.
- **`executeWithFallback`**: A wrapper that identifies if a provider failure is "retryable" and iterates the chain if so.

## Data Flow & Fallback Logic

1. **Request**: API route calls `AIGateway.executeWithFallback`.
2. **Primary Attempt**: Gateway calls the provider specified in `AI_PROVIDER`.
3. **Error Analysis**:
   - **Retryable Errors**: HTTP 429 (Rate Limit), 5xx (Server Error), Network Timeouts. $\rightarrow$ Trigger Fallback.
   - **Fatal Errors**: HTTP 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden). $\rightarrow$ Throw immediately.
4. **Fallback**: Gateway attempts the next provider in the chain until success or all providers are exhausted.

## Error Handling & Testing

### Error Classification
A custom `AIError` class will be used to distinguish between retryable and fatal exceptions.

### Testing Strategy
Using Vitest mocks:
- **Fallback Test**: Mock a provider to fail twice and verify the Gateway recovers using the second/third provider.
- **Fatal Error Test**: Mock a 401 error and verify the Gateway does NOT attempt fallbacks.
- ** provider Selection**: Verify `AIGateway.getProvider()` returns the correct adapter based on `AI_PROVIDER`.

## Success Criteria
- [ ] `AIProvider` interface implemented.
- [ ] `AIGateway` singleton correctly switches providers based on env vars.
- [ ] `executeWithFallback` correctly handles retryable failures by moving through the chain.
- [ ] `executeWithFallback` correctly fails fast on fatal errors.
- [ ] Vitest tests verify the fallback sequence.
