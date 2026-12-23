export interface OpenAIProviderConfig {
  apiKey: string;
  chatModel: string;
  embeddingModel: string;
  timeoutMs: number;
  maxRetries: number;
}

export function loadOpenAIConfig(): OpenAIProviderConfig {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY environment variable is required.");
  }

  return {
    apiKey,
    chatModel: process.env.OPENAI_CHAT_MODEL ?? "gpt-4.1-mini",
    embeddingModel:
      process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small",
    timeoutMs: Number(process.env.OPENAI_TIMEOUT_MS ?? 30000),
    maxRetries: Number(process.env.OPENAI_MAX_RETRIES ?? 2),
  };
}
