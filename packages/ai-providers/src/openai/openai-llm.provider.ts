
import OpenAI from "openai";

import type {
  GenerateChunk,
  GenerateRequest,
  GenerateResponse,
  LLMProvider,
} from "@context-foundry/ai-core";
import type { OpenAIProviderConfig } from "./openai.config.js";
export class OpenAILLMProvider implements LLMProvider {
  readonly providerName = "openai";
  private readonly client: OpenAI;

  constructor(private readonly config: OpenAIProviderConfig) {
    this.client = new OpenAI({
      apiKey: config.apiKey,
      timeout: config.timeoutMs,
      maxRetries: config.maxRetries,
    });
  }
  async generate(
    request: GenerateRequest,
  ): Promise<GenerateResponse> {
    const response = await this.client.chat.completions.create({
      model: request.model,
      messages: request.messages,
      ...(request.temperature !== undefined && {
        temperature: request.temperature,
      }),
      ...(request.maxTokens !== undefined && {
        max_completion_tokens: request.maxTokens,
      }),
      ...(request.responseFormat === "json" && {
        response_format: { type: "json_object" as const },
      }),
    });

    const choice = response.choices[0];

    if (!choice) {
      throw new Error("OpenAI returned an empty completion.");
    }

    return {
      content: choice.message.content ?? "",
      model: response.model,
      ...(response.usage && {
        usage: {
          promptTokens: response.usage.prompt_tokens,
          completionTokens: response.usage.completion_tokens,
          totalTokens: response.usage.total_tokens,
        },
      }),
      ...(choice.finish_reason && {
        finishReason: choice.finish_reason,
      }),
    };
  }

  async *stream(
    request: GenerateRequest,
  ): AsyncIterable<GenerateChunk> {
    const stream = await this.client.chat.completions.create({
      model: request.model,
      messages: request.messages,
      ...(request.temperature !== undefined && {
        temperature: request.temperature,
      }),
      ...(request.maxTokens !== undefined && {
        max_completion_tokens: request.maxTokens,
      }),
      ...(request.responseFormat === "json" && {
        response_format: { type: "json_object" as const },
      }),
      stream: true,
    });

    for await (const chunk of stream) {
      const choice = chunk.choices[0];

      if (!choice) continue;

      const content = choice.delta.content ?? "";

      if (content) {
        yield {
          content,
          done: false,
        };
      }

      if (choice.finish_reason) {
        yield {
          content: "",
          done: true,
        };
      }
    }
  }
}
