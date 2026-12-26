# Local models and APIs

Use **Preferences** in the lower left and open **AI connection** to choose a model for explanations. AIDC Studio sends requests to that endpoint. Configure [MCP sharing](mcp.md) separately for clients that read your design.

![Model discovery, connection test and endpoint settings](/assets/img/aidc/en/connect.png)

## Ollama

1. Start Ollama on the same computer and install a chat model.
2. Choose **Find Ollama models** and select a chat model. An embedding model cannot generate replies.
3. Run **Test connection**. Listing a model confirms discovery only. The test asks it to generate a short reply.
4. Save and check the status in the assistant.

The default Ollama endpoint is `http://127.0.0.1:11434/v1`. Gray placeholder text illustrates the address format. Discovery and connection tests omit project information.

## OpenAI-compatible endpoints

| Field | Value |
|---|---|
| Base URL | API root without the individual chat request path |
| Model | Server model identifier. Leave blank for automatic selection |
| API key | Enter a key if required. Use the delete option to remove a stored key |

Test before saving. Record the model identifier when the server hosts several models.

## Include current screen

A model request includes your question and recent model conversation. Enabling **Include current screen** also sends the current page, selected hall and equipment, and a project analysis summary. Toggling the option starts a new conversation.

Before using an external endpoint, check for customer names and internal details in equipment tags and project summaries. Text typed into the prompt still reaches the model when screen context is off.

## Troubleshooting

| Symptom | Check |
|---|---|
| Model missing | Ollama service, installed chat models, endpoint and port |
| Model listed but silent | Connection test, model loading and authentication |
| Answer describes the wrong design | Specify hall and workload. Start a new conversation with screen context if needed |
| Setting unchanged | Review the [proposal](assistant.md), apply it and check whether the draft was saved and placed |

Built-in design queries and terminology lookup remain available if the connection fails.
