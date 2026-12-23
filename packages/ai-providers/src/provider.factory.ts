
import type { LLMProvider } from "@context-foundry/ai-core";

import { OpenAILLMProvider } from "./openai/openai-llm.provider.js";
import { loadOpenAIConfig } from "./openai/openai.config.js";

import { GroqLLMProvider } from "./groq/groq-llm.provider.js";
import { loadGroqConfig } from "./groq/groq.config.js";

export type LLMProviderName = "openai" | "groq";

export function createLLMProvider(): LLMProvider {
  const provider = process.env.LLM_PROVIDER ?? "groq";

  switch (provider) {
    case "openai": {
      const config = loadOpenAIConfig();

      return new OpenAILLMProvider(
        config,
      );
    }

    case "groq": {
      const config = loadGroqConfig();

      return new GroqLLMProvider(config);
    }

    default:
      throw new Error(
        `Unsupported LLM provider: ${provider}`,
      );
  }
}
