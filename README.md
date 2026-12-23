## LLM Provider Architecture

Context Foundry uses a provider-independent LLM architecture.
The core interfaces are defined in `packages/ai-core`, while
provider-specific implementations live in `packages/ai-providers`.

### Supported Providers

| Provider | Capability | Status |
|---|---|---|
| Groq | Chat generation and streaming | Integrated and smoke-tested |
| OpenAI | Chat generation and streaming | Integrated |
| OpenAI | Text embeddings | Integrated |

### Provider Selection

Configure the active LLM provider using environment variables:

```env
LLM_PROVIDER=groq
GROQ_API_KEY=your_groq_api_key
GROQ_CHAT_MODEL=openai/gpt-oss-20b

