export class AIError extends Error {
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
