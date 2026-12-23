
**2. Update `CHANGELOG.md`**

Add this entry at the top, below the title:

```markdown
## [Unreleased]

### Added
- Introduced provider-independent LLM interfaces.
- Added OpenAI chat and embedding provider adapters.
- Added Groq chat provider using the OpenAI-compatible API.
- Added environment-based LLM provider selection.
- Successfully verified Groq chat generation with `openai/gpt-oss-20b`.

### Notes
- Automated provider tests and streaming verification are pending.