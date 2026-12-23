import { afterEach, describe, expect, it, vi } from "vitest";

const { createMock } = vi.hoisted(() => ({
  createMock: vi.fn(),
}));

vi.mock("openai", () => ({
  default: class OpenAIMock {
    chat = {
      completions: {
        create: createMock,
      },
    };
  },
}));

import { GroqLLMProvider } from "./groq-llm.provider.js";

describe("GroqLLMProvider", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  const config = {
    apiKey: "test-api-key",
    baseURL: "https://api.groq.com/openai/v1",
    chatModel: "openai/gpt-oss-20b",
    timeoutMs: 30000,
    maxRetries: 2,
  };

  it("should generate a completion successfully", async () => {
    createMock.mockResolvedValue({
      model: "openai/gpt-oss-20b",
      choices: [
        {
          message: {
            content: "RAG combines retrieval and generation.",
          },
          finish_reason: "stop",
        },
      ],
      usage: {
        prompt_tokens: 20,
        completion_tokens: 15,
        total_tokens: 35,
      },
    });

    const provider = new GroqLLMProvider(config);

    const response = await provider.generate({
      model: config.chatModel,
      messages: [
        {
          role: "user",
          content: "Explain RAG.",
        },
      ],
    });

    expect(response.content).toBe(
      "RAG combines retrieval and generation.",
    );
    expect(response.model).toBe(config.chatModel);
    expect(response.usage).toEqual({
      promptTokens: 20,
      completionTokens: 15,
      totalTokens: 35,
    });
    expect(response.finishReason).toBe("stop");
    expect(provider.providerName).toBe("groq");
  });

  it("should throw when Groq returns an empty completion", async () => {
    createMock.mockResolvedValue({
      model: config.chatModel,
      choices: [],
    });

    const provider = new GroqLLMProvider(config);

    await expect(
      provider.generate({
        model: config.chatModel,
        messages: [
          {
            role: "user",
            content: "Explain RAG.",
          },
        ],
      }),
    ).rejects.toThrow("Groq returned an empty completion.");
  });


  it("should stream completion chunks successfully", async () => {
    async function* mockStream() {
      yield {
        choices: [
          {
            delta: { content: "Retrieval " },
            finish_reason: null,
          },
        ],
      };

      yield {
        choices: [
          {
            delta: { content: "augmented generation." },
            finish_reason: null,
          },
        ],
      };

      yield {
        choices: [
          {
            delta: { content: null },
            finish_reason: "stop",
          },
        ],
      };
    }

    createMock.mockResolvedValue(mockStream());

    const provider = new GroqLLMProvider(config);

    const chunks = [];

    for await (const chunk of provider.stream({
      model: config.chatModel,
      messages: [
        {
          role: "user",
          content: "Explain RAG.",
        },
      ],
    })) {
      chunks.push(chunk);
    }

    expect(chunks).toEqual([
      { content: "Retrieval ", done: false },
      { content: "augmented generation.", done: false },
      { content: "", done: true },
    ]);
  });

  it("should skip empty streaming chunks", async () => {
    async function* mockStream() {
      yield {
        choices: [
          {
            delta: { content: null },
            finish_reason: null,
          },
        ],
      };

      yield {
        choices: [
          {
            delta: { content: "Hello" },
            finish_reason: "stop",
          },
        ],
      };
    }

    createMock.mockResolvedValue(mockStream());

    const provider = new GroqLLMProvider(config);
    const chunks = [];

    for await (const chunk of provider.stream({
      model: config.chatModel,
      messages: [
        {
          role: "user",
          content: "Say hello.",
        },
      ],
    })) {
      chunks.push(chunk);
    }

    expect(chunks).toEqual([
      { content: "Hello", done: false },
      { content: "", done: true },
    ]);
  });

});