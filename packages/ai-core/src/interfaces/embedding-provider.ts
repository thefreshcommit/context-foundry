export interface EmbeddingRequest {
  model: string;
  texts: string[];
}

export interface EmbeddingResponse {
  model: string;
  embeddings: number[][];
  dimensions: number;
  usage?: {
    totalTokens: number;
  };
}

export interface EmbeddingProvider {
  readonly providerName: string;

  embedDocuments(
    request: EmbeddingRequest,
  ): Promise<EmbeddingResponse>;

  embedQuery(
    request: EmbeddingRequest,
  ): Promise<EmbeddingResponse>;
}
