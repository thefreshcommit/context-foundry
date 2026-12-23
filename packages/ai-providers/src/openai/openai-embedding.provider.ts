
import OpenAI from "openai";

import type {
  EmbeddingProvider,
  EmbeddingRequest,
  EmbeddingResponse,
} from "@context-foundry/ai-core";
import { OpenAIProviderConfig } from "../index.js";

export class OpenAIEmbeddingProvider
  implements EmbeddingProvider {
  readonly providerName = "openai";
  private readonly client: OpenAI;
  constructor(private readonly config: OpenAIProviderConfig) {
    this.client = new OpenAI({
      apiKey: config.apiKey,
      timeout: config.timeoutMs,
      maxRetries: config.maxRetries,
    });
  }

  async embedDocuments(
    request: EmbeddingRequest,
  ): Promise<EmbeddingResponse> {
    return this.createEmbeddings(request);
  }

  async embedQuery(
    request: EmbeddingRequest,
  ): Promise<EmbeddingResponse> {
    return this.createEmbeddings(request);
  }

  private async createEmbeddings(
    request: EmbeddingRequest,
  ): Promise<EmbeddingResponse> {
    if (request.texts.length === 0) {
      throw new Error("Embedding input cannot be empty.");
    }

    const response = await this.client.embeddings.create({
      model: request.model,
      input: request.texts,
    });

    const embeddings = response.data.map(
      (item) => item.embedding,
    );

    const dimensions = embeddings[0]?.length;

    if (dimensions === undefined) {
      throw new Error("OpenAI returned empty embeddings.");
    }

    if (embeddings.some((vector) => vector.length !== dimensions)) {
      throw new Error("Inconsistent embedding dimensions returned.");
    }

    return {
      model: response.model,
      embeddings,
      dimensions,
      ...(response.usage && {
        usage: {
          totalTokens: response.usage.total_tokens,
        },
      }),
    };
  }
}
