<div align="center">

# Anvaya — अन्वय

**AI-powered text refinement and multilingual translation workspace backed by a serverless OpenRouter proxy.**

Built for writers, researchers, and multilingual communicators seeking distraction-free editing without frontend build overhead.

![OpenAI SDK](https://img.shields.io/badge/OpenAI%20SDK-6.49.0-412991?style=flat-square&logo=openai&logoColor=white)
![OpenRouter](https://img.shields.io/badge/AI%20Gateway-OpenRouter-6467F2?style=flat-square)
![Node.js ESM](https://img.shields.io/badge/Runtime-Node.js%20ESM-339933?style=flat-square&logo=node.js&logoColor=white)
![Frontend](https://img.shields.io/badge/Frontend-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-E34F26?style=flat-square&logo=html5&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployment-Vercel%20Serverless-000000?style=flat-square&logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue?style=flat-square)

[Live Demo](https://anvaya-ai.vercel.app/) · [Repository](https://github.com/MohitKSharma2174/Anvaya) · [Report Issue](https://github.com/MohitKSharma2174/Anvaya/issues)

<!-- Add screenshot: docs/preview.png -->

</div>

---

## Core Features

- **9-Mode Text Enhancement (`Enhance`):** Corrects grammar or rewrites passages across nine selectable style presets (`Fix Grammar`, `Professional`, `Casual`, `Concise`, `Elaborate`, `Creative`, `Personal Touch`, `Academic`, and `Simplify`), mapping each chip's `data-style` attribute to a targeted prompt template in `runEnhance()`.
- **30-Language Translation (`Translate`):** Translates text across 30 languages spanning Latin, Cyrillic, Devanagari, CJK, Arabic, Hebrew, and Southeast Asian scripts, with `Auto-detect` source language support.
- **Bidirectional Language & Text Swap:** Exchanges `#src-lang` and `#tgt-lang` selections via `swapLangs()` (guarding against swapping `Auto-detect` into the target dropdown) while moving rendered translation output back into the input editor and recalculating character counts.
- **Keyboard-Driven Editor Ergonomics:** Includes live character counting (`updateCharCount`), one-click clipboard copy (`navigator.clipboard.writeText`) with transient confirmation, panel clearing (`clearPanel`), and `Ctrl+Enter` / `Cmd+Enter` submission bound to whichever tab is active.
- **Procedural Manuscript UI:** Renders a responsive dual-pane workspace styled with CSS custom properties, Google Fonts (`IM Fell English SC`, `Noto Serif Devanagari`, `Cormorant Garamond`, `Crimson Text`), an inline SVG `<feTurbulence>` paper-grain overlay, and mobile breakpoints at `768px` and `640px`.

---

## System Architecture

```mermaid
flowchart LR
    UI["Browser UI (index.html + css/styles.css)"] --> JS["Client Controller (js/script.js)"]
    JS -->|"POST /api/chat { prompt }"| API["Vercel Serverless Function (api/chat.js)"]
    API -->|"openai@6.49.0 SDK + OPENROUTER_API_KEY"| OR["OpenRouter API (openrouter/auto)"]
    OR -->|"Chat completion choice"| API
    API -->|"200 JSON { result } / 405 / 500"| JS
    JS -->|"Renders textContent + updates UI state"| UI
```

---

## Engineering Highlights

- **Serverless OpenRouter Adapter (`api/chat.js`):** Reuses the official `openai` Node.js SDK (`^6.49.0` / locked `6.49.0`) configured with OpenRouter's OpenAI-compatible `baseURL` (`https://openrouter.ai/api/v1`) and `"openrouter/auto"` model routing, avoiding custom HTTP client boilerplate while reading `process.env.OPENROUTER_API_KEY` server-side.
- **Prompt-Parameterized Single Endpoint:** Routes both the 9 refinement presets and 30-language translation flows through one `POST`-enforced handler (`405 Method not allowed` on non-`POST` requests, `500` on upstream errors), keeping the API surface minimal.
- **XSS-Safe Rendering & In-Flight Guards:** Writes model outputs strictly via `element.textContent` rather than `innerHTML`, ignores empty input submissions, and disables the active action button with an inline loading spinner until the request settles.
- **Zero-Bundler Static Footprint:** Serves native `index.html`, `css/styles.css`, and `js/script.js` directly with no frontend bundler or transpiler, paired with a lightweight ES Module (`"type": "module"`) backend containing a single production dependency (`openai`).
- **Asset-Free Visual Texture:** Generates aged paper grain and vignette depth using a CSS-embedded SVG `<feTurbulence>` filter and radial gradient rather than external raster images.

---

## Tech Stack

| Layer | Technologies | Purpose |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript | Dual-panel editor UI, prompt construction, clipboard actions, and DOM state |
| **Typography & Styling** | Google Fonts, CSS Custom Properties, SVG Filters | Parchment palette, Devanagari/serif typography, and procedural paper grain |
| **Backend** | Node.js (ES Modules), Vercel Serverless Functions | `POST /api/chat` request validation, OpenRouter forwarding, and error handling |
| **AI Integration** | `openai` (`^6.49.0`, locked `6.49.0`), OpenRouter API | Chat completions client targeting `https://openrouter.ai/api/v1` (`openrouter/auto`) |
| **Hosting** | Vercel | Static file serving and serverless function execution |

---

## Project Structure

```text
anvaya/
├── api/
│   └── chat.js            # Vercel Serverless Function handling POST /api/chat
├── css/
│   └── styles.css         # Parchment theme, SVG noise filter, and responsive layout
├── js/
│   └── script.js          # Tab switching, prompt templates, fetch client, and hotkeys
├── index.html             # Single-page UI for Enhance and Translate workflows
├── package.json           # Project metadata, "type": "module", and openai dependency
├── package-lock.json      # Locked dependency manifest (openai@6.49.0)
├── .gitignore             # Ignores .vercel, .env*, and node_modules
└── README.md              # Repository documentation
```

---

## API Reference

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/chat` | Server-side `OPENROUTER_API_KEY` | Forwards `{ "prompt": string }` to OpenRouter (`openrouter/auto`) and returns `{ "result": string }`. Returns `405` for non-`POST` methods and `500` on server/upstream errors. |

**Request (`POST /api/chat`):**

```json
{
  "prompt": "Fix all grammar, spelling, and punctuation. Keep meaning and tone identical. Return only the corrected text.\n\n..."
}
```

**Response (`200 OK`):**

```json
{
  "result": "..."
}
```

---

## Local Development Setup

### Prerequisites

- **Node.js** with ES Module support and **npm** (no `engines` range is pinned in `package.json`)
- **Vercel CLI** (`npm i -g vercel`) to serve static files and `/api/chat` together locally
- An **OpenRouter API key** from [openrouter.ai](https://openrouter.ai/)

> **Note:** Opening `index.html` directly via `file://` will fail on API calls because `js/script.js` posts to `/api/chat`, which requires Vercel CLI (`vercel dev`) or a Vercel deployment.

### Installation & Run

1. **Clone the repository**

   ```bash
   git clone https://github.com/MohitKSharma2174/Anvaya.git
   cd Anvaya
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create `.env.local` in the project root**

   *macOS / Linux (bash/zsh):*

   ```bash
   printf 'OPENROUTER_API_KEY=sk-or-v1-your-key-here\n' > .env.local
   ```

   *Windows (PowerShell):*

   ```powershell
   Set-Content -Path .env.local -Value 'OPENROUTER_API_KEY=sk-or-v1-your-key-here'
   ```

4. **Start the local development server**

   ```bash
   vercel dev
   ```

   Open `http://localhost:3000` in your browser.

### Environment Variables

| Variable | Required | Default / Example | Description |
| :--- | :--- | :--- | :--- |
| `OPENROUTER_API_KEY` | Yes | `sk-or-v1-your-key-here` | OpenRouter API key read by `api/chat.js` via `process.env.OPENROUTER_API_KEY` to authenticate `https://openrouter.ai/api/v1` requests. |

---

## Deployment

Anvaya is structured for zero-build deployment on **Vercel**: static assets (`index.html`, `css/`, `js/`) are served from the repository root, and `api/chat.js` is deployed automatically as a Node.js Serverless Function at `/api/chat`.

1. **Set the production environment variable** in **Vercel Project Settings -> Environment Variables**:
   - Key: `OPENROUTER_API_KEY`
   - Value: your OpenRouter API key

2. **Deploy via Vercel CLI** (or push to the connected Git repository branch):

   ```bash
   vercel --prod
   ```

---

## Author

**Mohit Kumar Sharma** — [GitHub (@MohitKSharma2174)](https://github.com/MohitKSharma2174)

Licensed under the **ISC License** (see `package.json`).
