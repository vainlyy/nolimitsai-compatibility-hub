/**
 * data.js — NoLimitsAI OpenAI-Compatible Provider & Setup Hub dataset.
 *
 * Generated deterministically from captured first-party NoLimitsAI sources:
 *   - ../../data/graph.json            (normalized model catalog)
 *   - ../../data/sources/llms-full.txt (full first-party reference)
 *   - ../../data/sources/openapi.json  (inference API specification)
 *
 * No external fetch is performed so this file works from file://.
 * Capability labels (tools / vision / streaming) are preserved verbatim from source.
 * Unknown values remain null. NoLimitsAI is the commercial provider; see meta.disclosure.
 */
window.NLHUB = {
  "meta": {
    "title": "NoLimitsAI — OpenAI-Compatible Provider & Setup Hub",
    "tagline": "One OpenAI-compatible key for MiMo, Qwen, Gemini, GPT, Claude, DeepSeek, GLM, Grok and Kimi.",
    "operatedBy": "NoLimitsAI",
    "operatedByUrl": "https://nolimitsai.net",
    "commercialInterest": true,
    "disclosure": "Maintained from NoLimitsAI's public catalog. NoLimitsAI is a commercial provider included in this data; inclusion is not independent endorsement.",
    "unofficialNotice": "Independent, unofficial compatibility hub. NoLimitsAI is the commercial provider of the API described here. OpenCode, Codex, Claude Code, Cursor, Cline, Roo Code, Continue, Open WebUI, LibreChat and SillyTavern are trademarks of their respective owners; this hub is not affiliated with, endorsed by, or official property of any of them. Product names are used only to describe compatibility.",
    "baseUrl": "https://nolimitsai.net/v1",
    "siteUrl": "https://nolimitsai.net",
    "modelCount": 49,
    "generatedAt": "2026-12-23",
    "methodology": "First-party public catalog normalization only. No independent model-identity, quality, uptime or price-verification claim is implied. Unknown values are null. Capability labels are preserved verbatim.",
    "provenance": {
      "note": "Built only from captured first-party NoLimitsAI sources. Capability labels are preserved verbatim; unknown values remain null.",
      "inputs": [
        {
          "file": "../../data/graph.json",
          "desc": "Normalized model catalog (derived from models.json)"
        },
        {
          "file": "../../data/sources/llms-full.txt",
          "desc": "Full first-party reference"
        },
        {
          "file": "../../data/sources/openapi.json",
          "desc": "Inference API specification"
        }
      ],
      "sourceSha256": "ce7e7c24e98435c81dc1893b51f333f695b14adb3b6b95f84e24fada59df6944"
    }
  },
  "universalFacts": [
    {
      "label": "Base URL",
      "value": "https://nolimitsai.net/v1"
    },
    {
      "label": "General endpoint",
      "value": "POST /v1/chat/completions — use Chat Completions for general clients"
    },
    {
      "label": "Authentication",
      "value": "Authorization: Bearer YOUR_NOLIMITSAI_API_KEY — enter your own key locally"
    },
    {
      "label": "Text only",
      "value": "Vision is unsupported across the catalog; turn image features off in your client"
    },
    {
      "label": "Local tools",
      "value": "The API does not execute local tools; your client executes and approves its own tools"
    },
    {
      "label": "Native endpoints",
      "value": "POST /v1/responses (OpenAI-family) and POST /v1/messages (Claude) for dedicated clients"
    },
    {
      "label": "Not implemented",
      "value": "Embeddings, images and audio endpoints are not implemented here"
    }
  ],
  "safety": {
    "headline": "Never publish or commit your API key",
    "intro": "Your key authorizes every request and is billed to your wallet. Keep it private.",
    "points": [
      "Create the key yourself in the dashboard API tab. Never let a tool, repository or agent conversation store your real key.",
      "Keep the key out of code, git commits, screenshots, public channels and shared config files.",
      "Set it in your local shell or secret manager (for example NOLIMITSAI_API_KEY) and reference it through an environment variable — never hard-coded.",
      "If a key leaks, revoke it in Dashboard → API and create a new one."
    ],
    "sourceRef": "llms-full.txt — Human-controlled setup; Python/Node/curl key handling"
  },
  "endpoints": [
    {
      "method": "GET",
      "path": "/v1/models",
      "summary": "List exact model IDs",
      "auth": "API key (Bearer)",
      "notes": [
        "Returns OpenAI-style data entries with exact IDs.",
        "Owned by: nolimitsai."
      ],
      "source": "openapi.json"
    },
    {
      "method": "POST",
      "path": "/v1/chat/completions",
      "summary": "Text completion, optionally streamed",
      "auth": "API key (Bearer)",
      "notes": [
        "Accepts text messages, model, optional tools/tool_choice, max_tokens or max_completion_tokens, stream, stream_options.include_usage and supported reasoning_effort.",
        "Streaming uses SSE data chunks and ends with data: [DONE]; ignore comment heartbeats.",
        "Optional header x-nolimitsai-funding: subscription or topup overrides the account funding default for one request."
      ],
      "source": "openapi.json; llms-full.txt"
    },
    {
      "method": "POST",
      "path": "/v1/responses",
      "summary": "Native OpenAI Responses for Codex",
      "auth": "NoLimitsAI Bearer key",
      "notes": [
        "For OpenAI-family models.",
        "Text, local tool calls and incremental native SSE are supported; preserve terminal response.completed events.",
        "Stored-response continuation, WebSockets, hosted tools and media inputs are unavailable."
      ],
      "source": "openapi.json"
    },
    {
      "method": "POST",
      "path": "/v1/messages",
      "summary": "Native Anthropic Messages for Claude Code",
      "auth": "Bearer key or x-api-key",
      "notes": [
        "For Claude models.",
        "Text, local tool calls and incremental native SSE are supported; preserve terminal message_stop events.",
        "Native requests share the account wallet, published prices and policy acceptance requirement."
      ],
      "source": "openapi.json"
    },
    {
      "method": "POST",
      "path": "/v1/messages/count_tokens",
      "summary": "Claude token counting",
      "auth": "Authenticated",
      "notes": [
        "Forwards authenticated Claude token counting without a wallet charge.",
        "Documented in the native Messages description."
      ],
      "source": "llms-full.txt; openapi.json (description)"
    },
    {
      "method": "GET",
      "path": "/models.json",
      "summary": "Public pricing and capabilities",
      "auth": "None (public)",
      "notes": [
        "Same-source catalog used by the directory.",
        "Does not require a key."
      ],
      "source": "openapi.json"
    }
  ],
  "endpointFacts": [
    "The API does not directly access the user's PC and does not execute local tools; a client must execute and approve its own local tools.",
    "Streaming uses SSE data chunks and [DONE]; ignore comment heartbeats.",
    "Errors: 400 invalid request, 401 invalid key, 402 insufficient wallet, 404 unknown model, 429 rate/cap limit, 451 prohibited content, 502 interrupted stream, 503 temporary model availability.",
    "Embeddings, images and audio endpoints are not implemented here.",
    "Never bypass safety checks; all models follow the terms."
  ],
  "deepLinks": [
    {
      "label": "Docs",
      "url": "https://nolimitsai.net/docs",
      "note": "API documentation",
      "primary": true
    },
    {
      "label": "Guides",
      "url": "https://nolimitsai.net/guides",
      "note": "Tool setup guides",
      "primary": true
    },
    {
      "label": "Academy",
      "url": "https://nolimitsai.net/academy",
      "note": "Guided setup academy",
      "primary": true
    },
    {
      "label": "llms.txt",
      "url": "https://nolimitsai.net/llms.txt",
      "note": "Agent summary",
      "primary": true
    },
    {
      "label": "Models directory",
      "url": "https://nolimitsai.net/models",
      "note": "Human-readable catalog"
    },
    {
      "label": "Machine catalog",
      "url": "https://nolimitsai.net/models.json",
      "note": "Pricing and capabilities"
    },
    {
      "label": "Inference spec",
      "url": "https://nolimitsai.net/openapi.json",
      "note": "OpenAPI document"
    },
    {
      "label": "Full reference",
      "url": "https://nolimitsai.net/llms-full.txt",
      "note": "Complete text reference"
    },
    {
      "label": "Live health",
      "url": "https://nolimitsai.net/status",
      "note": "Observed model status"
    },
    {
      "label": "Pricing",
      "url": "https://nolimitsai.net/pricing",
      "note": "Prompt-size tiers"
    },
    {
      "label": "Sign up",
      "url": "https://nolimitsai.net/register",
      "note": "Free account"
    },
    {
      "label": "Privacy",
      "url": "https://nolimitsai.net/privacy",
      "note": "Privacy policy"
    },
    {
      "label": "Terms",
      "url": "https://nolimitsai.net/terms",
      "note": "Terms of service"
    }
  ],
  "setupGroups": [
    {
      "id": "opencode",
      "title": "OpenCode",
      "category": "Terminal agent",
      "coverage": "partial",
      "guideUrl": "https://nolimitsai.net/guides/terminal",
      "endpoint": "Chat Completions (general) — OpenCode is listed as a compatible terminal agent",
      "steps": [
        {
          "title": "Choose your terminal agent",
          "body": "Use NoLimitsAI CLI or OpenCode for the read → edit → run workflow. For the official Codex and Claude Code clients, use their dedicated setup guides in the guide directory."
        },
        {
          "title": "NoLimitsAI CLI install (terminal)",
          "body": "Node.js 20+ is required. Run the installer, open nolimitsai, then /login and enter your own key locally. On Windows PowerShell, npm.cmd avoids execution-policy issues with npm.ps1.",
          "code": "npm install -g https://nolimitsai.net/download/nolimitsai-cli.tgz\n# Windows PowerShell: npm.cmd install -g https://nolimitsai.net/download/nolimitsai-cli.tgz\nnolimitsai"
        },
        {
          "title": "Authorize project changes",
          "body": "Use /tools cmds for file and command access with approval for each action. Select a model, set low reasoning for interactive coding, then ask for a small task. Review requests before approving them.",
          "code": "/tools cmds\n/model deepseek-v4.1-flash\n/effort low"
        }
      ],
      "note": "The captured source documents the NoLimitsAI CLI terminal workflow and lists OpenCode as a compatible terminal agent. OpenCode-specific configuration is not broken out in the captured source; confirm exact steps in the guides."
    },
    {
      "id": "codex",
      "title": "Codex",
      "category": "Terminal agent",
      "coverage": "source",
      "guideUrl": "https://nolimitsai.net/guides/codex",
      "endpoint": "Native — POST /v1/responses (OpenAI-family models)",
      "steps": [
        {
          "title": "Use your OpenAI models in Codex",
          "body": "Connect the official Codex CLI to NoLimitsAI using the native Responses API. Add separate profiles for GPT-6 Astra, GPT-6.1 Sol and GPT-6 Luna while keeping your existing provider and permissions."
        }
      ],
      "note": "Per the inference spec, /v1/responses accepts only OpenAI-family model IDs. OS-specific steps and key-free configuration downloads are in the guide."
    },
    {
      "id": "claude-code",
      "title": "Claude Code",
      "category": "Terminal agent",
      "coverage": "source",
      "guideUrl": "https://nolimitsai.net/guides/claude-code",
      "endpoint": "Native — POST /v1/messages (Claude models)",
      "steps": [
        {
          "title": "Use your Claude models in Claude Code",
          "body": "Connect Claude Code directly to NoLimitsAI using the native Anthropic Messages API. Pin Opus, Sonnet and Haiku to exact Claude models; your NoLimitsAI wallet pays for usage."
        }
      ],
      "note": "Per the inference spec, /v1/messages accepts Claude model IDs and both Bearer and x-api-key auth. POST /v1/messages/count_tokens forwards Claude token counting without a wallet charge."
    },
    {
      "id": "cursor",
      "title": "Cursor",
      "category": "Editor",
      "coverage": "source",
      "guideUrl": "https://nolimitsai.net/guides/cursor",
      "endpoint": "General — Chat Completions",
      "steps": [
        {
          "title": "Open model settings",
          "body": "Open Cursor Settings → Models. In versions that expose custom endpoints, enable the OpenAI API-key setting and Override OpenAI Base URL. Enter your own NoLimitsAI key in the key field."
        },
        {
          "title": "Point Cursor at NoLimitsAI",
          "body": "Paste these values into the matching settings fields, then add the exact model ID as a custom model and select it in chat.",
          "code": "Base URL: https://nolimitsai.net/v1\nModel ID: deepseek-v4.1-flash\nAPI key: enter your own key locally"
        },
        {
          "title": "Check your Cursor version",
          "body": "Cursor BYOK support depends on its version and feature. Tab completion continues using Cursor's built-in models. If your version rejects custom IDs, use Cline or OpenCode with the same key."
        }
      ],
      "note": ""
    },
    {
      "id": "cline-roo-continue",
      "title": "Cline / Roo / Continue",
      "category": "Editor extension",
      "coverage": "partial",
      "guideUrl": "https://nolimitsai.net/guides/cline",
      "endpoint": "General — Chat Completions (OpenAI Compatible)",
      "steps": [
        {
          "title": "Choose OpenAI Compatible (Cline)",
          "body": "Install Cline from its official site. Open Cline settings, select OpenAI Compatible, and enter your own key locally."
        },
        {
          "title": "Paste your connection settings",
          "body": "These are settings fields, not a JSON file to import. Use the exact model ID; keep image support off because this endpoint accepts text.",
          "code": "Base URL: https://nolimitsai.net/v1\nModel ID: deepseek-v4.1-flash\nContext window: 1000000\nMax output tokens: 8192\nImage support: off"
        },
        {
          "title": "Start in your project",
          "body": "Open the project folder, ask for a small change, and review each file or command approval. Check the model directory for current input, cached and output prices."
        }
      ],
      "note": "Cline steps are from the captured source. Roo Code and Continue are OpenAI-compatible editor clients not broken out in the captured source; connect them with the universal connection facts and confirm exact fields in the official guides."
    },
    {
      "id": "webui-librechat-sillytavern",
      "title": "Open WebUI / LibreChat / SillyTavern",
      "category": "Chat frontend",
      "coverage": "general",
      "guideUrl": "https://nolimitsai.net/guides",
      "endpoint": "General — Chat Completions (OpenAI-compatible)",
      "steps": [],
      "note": "These chat frontends are not broken out in the captured NoLimitsAI source. As OpenAI-compatible clients, connect them with the universal connection facts: Base URL https://nolimitsai.net/v1, your own Bearer key, and an exact model ID. This endpoint is text-only, so disable image/vision features. Confirm exact fields in the official guides."
    }
  ],
  "routes": [
    "api",
    "cli",
    "web_chat"
  ],
  "families": [
    {
      "key": "Claude",
      "label": "Claude"
    },
    {
      "key": "DeepSeek",
      "label": "DeepSeek"
    },
    {
      "key": "GLM",
      "label": "GLM"
    },
    {
      "key": "GPT",
      "label": "GPT"
    },
    {
      "key": "Gemini",
      "label": "Gemini"
    },
    {
      "key": "Grok",
      "label": "Grok"
    },
    {
      "key": "Kimi",
      "label": "Kimi"
    },
    {
      "key": "MiMo",
      "label": "MiMo"
    },
    {
      "key": "Qwen",
      "label": "Qwen"
    }
  ],
  "models": [
    {
      "id": "gpt-6-astra",
      "name": "GPT-6 Astra",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.075,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-6.2-astra",
      "name": "GPT-6.2 Astra",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1050000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.075,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-6.3-astra",
      "name": "GPT-6.3 Astra",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1050000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.975,
        "cachedInput": 0.09,
        "output": 0.975,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-6.2-sol",
      "name": "GPT-6.2 Sol",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1050000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.225,
        "cachedInput": 0.06,
        "output": 0.225,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-6.1-sol",
      "name": "GPT-6.1 Sol",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.225,
        "cachedInput": 0.06,
        "output": 0.225,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-6-sol",
      "name": "GPT-6 Sol",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.225,
        "cachedInput": 0.06,
        "output": 0.225,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-6-luna",
      "name": "GPT-6 Luna",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.075,
        "cachedInput": 0.015,
        "output": 0.075,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-5.6-sol",
      "name": "GPT-5.6 Sol",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.675,
        "cachedInput": 0.06,
        "output": 0.675,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-5.6-terra",
      "name": "GPT-5.6 Terra",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.675,
        "cachedInput": 0.06,
        "output": 0.675,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-5.6-luna",
      "name": "GPT-5.6 Luna",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.675,
        "cachedInput": 0.06,
        "output": 0.675,
        "currency": "USD"
      }
    },
    {
      "id": "gpt-5.5",
      "name": "GPT-5.5",
      "family": "gpt",
      "familyName": "GPT",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 272000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.675,
        "cachedInput": 0.06,
        "output": 0.675,
        "currency": "USD"
      }
    },
    {
      "id": "claude-haiku-5-5",
      "name": "Claude Haiku 5.5",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.045,
        "cachedInput": 0.015,
        "output": 0.045,
        "currency": "USD"
      }
    },
    {
      "id": "claude-sonnet-5",
      "name": "Claude Sonnet 5",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.075,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "claude-sonnet-5-5",
      "name": "Claude Sonnet 5.5",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.09,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "claude-sonnet-5-6",
      "name": "Claude Sonnet 5.6",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.0375,
        "output": 3.75,
        "currency": "USD"
      }
    },
    {
      "id": "claude-opus-4-6",
      "name": "Claude Opus 4.6",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.075,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "claude-opus-4-7",
      "name": "Claude Opus 4.7",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.075,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "claude-opus-4-8",
      "name": "Claude Opus 4.8",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.075,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "claude-opus-5",
      "name": "Claude Opus 5",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.075,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "claude-opus-5-5",
      "name": "Claude Opus 5.5",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 1.05,
        "cachedInput": 0.105,
        "output": 1.05,
        "currency": "USD"
      }
    },
    {
      "id": "claude-opus-5-5-max",
      "name": "Claude Opus 5.5 Max",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 128000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 1.2,
        "cachedInput": 0.105,
        "output": 1.2,
        "currency": "USD"
      }
    },
    {
      "id": "claude-opus-5-6",
      "name": "Claude Opus 5.6",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 1.8,
        "cachedInput": 0.09,
        "output": 9,
        "currency": "USD"
      }
    },
    {
      "id": "claude-fable-5-2",
      "name": "Claude Fable 5.2",
      "family": "claude",
      "familyName": "Claude",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 1.2,
        "cachedInput": 0.075,
        "output": 1.2,
        "currency": "USD"
      }
    },
    {
      "id": "glm-5.2",
      "name": "GLM-5.2",
      "family": "glm",
      "familyName": "GLM",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.09,
        "cachedInput": 0.0255,
        "output": 0.09,
        "currency": "USD"
      }
    },
    {
      "id": "glm-5.3",
      "name": "GLM-5.3",
      "family": "glm",
      "familyName": "GLM",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.075,
        "cachedInput": 0.015,
        "output": 0.075,
        "currency": "USD"
      }
    },
    {
      "id": "glm-5.3-uncensored",
      "name": "GLM-5.3 Uncensored",
      "family": "glm",
      "familyName": "GLM",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": true,
      "base": {
        "input": 0.075,
        "cachedInput": 0.015,
        "output": 0.075,
        "currency": "USD"
      }
    },
    {
      "id": "glm-5.3-flash",
      "name": "GLM-5.3 Flash",
      "family": "glm",
      "familyName": "GLM",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 128000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.0375,
        "cachedInput": 0.00375,
        "output": 0.0375,
        "currency": "USD"
      }
    },
    {
      "id": "glm-5.3-flash-uncensored",
      "name": "GLM-5.3 Flash Uncensored",
      "family": "glm",
      "familyName": "GLM",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 128000,
      "zdr": false,
      "uncensored": true,
      "base": {
        "input": 0.0375,
        "cachedInput": 0.00375,
        "output": 0.0375,
        "currency": "USD"
      }
    },
    {
      "id": "glm-5.3-abliterated",
      "name": "GLM-5.3 Abliterated",
      "family": "glm",
      "familyName": "GLM",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "supported",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": true,
      "base": {
        "input": 1.2,
        "cachedInput": 0.375,
        "output": 1.2,
        "currency": "USD"
      }
    },
    {
      "id": "deepseek-v4.1-flash",
      "name": "DeepSeek V4.1 Flash",
      "family": "deepseek",
      "familyName": "DeepSeek",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "supported",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.03,
        "cachedInput": 0.0075,
        "output": 0.03,
        "currency": "USD"
      }
    },
    {
      "id": "deepseek-v4.1-flash-1214-hq",
      "name": "DeepSeek V4.1 Flash 1214 HQ",
      "family": "deepseek",
      "familyName": "DeepSeek",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.075,
        "cachedInput": 0.015,
        "output": 0.075,
        "currency": "USD"
      }
    },
    {
      "id": "deepseek-v4.1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "family": "deepseek",
      "familyName": "DeepSeek",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 128000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.03,
        "cachedInput": 0.0075,
        "output": 0.03,
        "currency": "USD"
      }
    },
    {
      "id": "deepseek-v4.1-flash-1214-abliterated",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated",
      "family": "deepseek",
      "familyName": "DeepSeek",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": true,
      "base": {
        "input": 0.225,
        "cachedInput": 0.075,
        "output": 0.225,
        "currency": "USD"
      }
    },
    {
      "id": "deepseek-v4.1-flash-1214-abliterated-fast",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated Fast",
      "family": "deepseek",
      "familyName": "DeepSeek",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 128000,
      "zdr": false,
      "uncensored": true,
      "base": {
        "input": 1.05,
        "cachedInput": 0.24,
        "output": 1.05,
        "currency": "USD"
      }
    },
    {
      "id": "deepseek-v4-flash-0731",
      "name": "DeepSeek V4 Flash",
      "family": "deepseek",
      "familyName": "DeepSeek",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.045,
        "cachedInput": 0.0040005,
        "output": 0.045,
        "currency": "USD"
      }
    },
    {
      "id": "deepseek-v4-pro-0813",
      "name": "DeepSeek V4 Pro",
      "family": "deepseek",
      "familyName": "DeepSeek",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 256000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.375,
        "cachedInput": 0.075,
        "output": 0.375,
        "currency": "USD"
      }
    },
    {
      "id": "deepseek-v4-pro-uncensored",
      "name": "DeepSeek V4 Pro Uncensored",
      "family": "deepseek",
      "familyName": "DeepSeek",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 256000,
      "zdr": false,
      "uncensored": true,
      "base": {
        "input": 0.375,
        "cachedInput": 0.075,
        "output": 0.375,
        "currency": "USD"
      }
    },
    {
      "id": "grok-4.7",
      "name": "Grok 4.7",
      "family": "grok",
      "familyName": "Grok",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.15,
        "cachedInput": 0.03,
        "output": 0.15,
        "currency": "USD"
      }
    },
    {
      "id": "grok-4.6",
      "name": "Grok 4.6",
      "family": "grok",
      "familyName": "Grok",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.15,
        "cachedInput": 0.03,
        "output": 0.15,
        "currency": "USD"
      }
    },
    {
      "id": "grok-4.5",
      "name": "Grok 4.5",
      "family": "grok",
      "familyName": "Grok",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 400000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.15,
        "cachedInput": 0.03,
        "output": 0.15,
        "currency": "USD"
      }
    },
    {
      "id": "mimo-v2.6-pro",
      "name": "MiMo V2.6 Pro",
      "family": "xiaomi",
      "familyName": "MiMo",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 128000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.15,
        "cachedInput": 0.0045,
        "output": 0.15,
        "currency": "USD"
      }
    },
    {
      "id": "mimo-v2.6-flash",
      "name": "MiMo V2.6 Flash",
      "family": "xiaomi",
      "familyName": "MiMo",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 128000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.045,
        "cachedInput": 0.003,
        "output": 0.045,
        "currency": "USD"
      }
    },
    {
      "id": "kimi-k3",
      "name": "Kimi K3",
      "family": "kimi",
      "familyName": "Kimi",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.225,
        "cachedInput": 0.045,
        "output": 0.225,
        "currency": "USD"
      }
    },
    {
      "id": "kimi-k3.1-pro",
      "name": "Kimi K3.1 Pro",
      "family": "kimi",
      "familyName": "Kimi",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.45,
        "cachedInput": 0.075,
        "output": 0.45,
        "currency": "USD"
      }
    },
    {
      "id": "kimi-k3.1-pro-abliterated",
      "name": "Kimi K3.1 Pro Abliterated",
      "family": "kimi",
      "familyName": "Kimi",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": null,
      "zdr": true,
      "uncensored": true,
      "base": {
        "input": 2.1,
        "cachedInput": 0.21,
        "output": 4.2,
        "currency": "USD"
      }
    },
    {
      "id": "qwen4-abliterated",
      "name": "Qwen4 Abliterated",
      "family": "qwen",
      "familyName": "Qwen",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": true,
      "base": {
        "input": 0.375,
        "cachedInput": 0.0375,
        "output": 2.25,
        "currency": "USD"
      }
    },
    {
      "id": "gemini-4-carbon",
      "name": "Gemini 4 Carbon",
      "family": "google",
      "familyName": "Gemini",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1048000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.075,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "gemini-4-neon",
      "name": "Gemini 4 Neon",
      "family": "google",
      "familyName": "Gemini",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 1000000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.75,
        "cachedInput": 0.075,
        "output": 0.75,
        "currency": "USD"
      }
    },
    {
      "id": "gemini-4-argon",
      "name": "Gemini 4 Argon",
      "family": "google",
      "familyName": "Gemini",
      "routes": [
        "api",
        "cli",
        "web_chat"
      ],
      "tools": "unverified",
      "vision": "unsupported",
      "streaming": "supported",
      "contextTokens": 128000,
      "zdr": false,
      "uncensored": false,
      "base": {
        "input": 0.45,
        "cachedInput": 0.075,
        "output": 0.45,
        "currency": "USD"
      }
    }
  ]
};
