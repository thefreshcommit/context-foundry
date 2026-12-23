import { GroqLLMProvider } from "./groq-llm.provider.js";
import { loadGroqConfig } from "./groq.config.js";

async function main() {
  const config = loadGroqConfig();
  const provider = new GroqLLMProvider(config);

  const response = await provider.generate({
    model: config.chatModel,
    messages: [
      {
        role: "user",
        content: "Explain RAG in 3 simple sentences.",
      },
    ],
    temperature: 0.2,
    maxTokens: 150,
  });

  console.log("Provider:", provider.providerName);
  console.log("Model:", response.model);
  console.log("Response:", response.content);
  console.log("Token usage:", response.usage);
}

main().catch((error: unknown) => {
  console.error("Groq smoke test failed:", error);
  process.exitCode = 1;
});