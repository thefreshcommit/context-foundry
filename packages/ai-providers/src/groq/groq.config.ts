
export interface GroqProviderConfig {
  apiKey: string;
  baseURL: string;
  chatModel: string;
  timeoutMs: number;
  maxRetries: number;
}

export function loadGroqConfig(): GroqProviderConfig {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error(
      "GROQ_API_KEY environment variable is required.",
    );
  }

  return {
    apiKey,
    baseURL: "https://api.groq.com/openai/v1",
    chatModel: process.env.GROQ_CHAT_MODEL ?? "openai/gpt-oss-20b",
    timeoutMs: Number(process.env.GROQ_TIMEOUT_MS ?? 30000),
    maxRetries: Number(process.env.GROQ_MAX_RETRIES ?? 2),
  };
}
