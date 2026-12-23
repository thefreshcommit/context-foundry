export type MessageRole = "system" | "user" | "assistant";

export interface ChatMessage {
  role: MessageRole;
  content: string;
}

export interface GenerateRequest {
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  responseFormat?: "text" | "json";
}

export interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface GenerateResponse {
  content: string;
  model: string;
  usage?: TokenUsage;
  finishReason?: string;
}

export interface GenerateChunk {
  content: string;
  done: boolean;
}

export interface LLMProvider {
  readonly providerName: string;

  generate(request: GenerateRequest): Promise<GenerateResponse>;

  stream(
    request: GenerateRequest,
  ): AsyncIterable<GenerateChunk>;
}
