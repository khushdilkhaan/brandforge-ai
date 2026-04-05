# BrandForge AI

BrandForge AI is a full-stack AI Brand Identity Generator that turns a short business brief into a complete brand guide. Users enter a business name, industry, target audience, and three keywords, then receive a polished identity package with colors, typography, brand voice, taglines, social bios, an elevator pitch, and an archetype, all presented in a premium neubrutalist interface with PDF export and saved history.

## Highlights

- Animated landing page with live brief demo
- Structured result view with premium card sequencing
- PDF brand guide export
- Saved past brands in MySQL
- Gemini + OpenRouter support with fallback-safe generation
- Portfolio-friendly demo fallback when free API limits are hit

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18 + Vite |
| Styling | Pure CSS in `client/src/App.css` |
| Animations | Framer Motion |
| Icons | lucide-react |
| PDF Export | jsPDF + html2canvas |
| Backend | Node.js + Express |
| Database | MySQL via `mysql2` |
| AI | Google Gemini API and OpenRouter free models, with automatic fallback support |

## Setup

### 1. Install dependencies

Open two terminals and run:

```powershell
cd C:\Users\lv\OneDrive\Documents\Playground\brandforge-ai\server
npm install
```

```powershell
cd C:\Users\lv\OneDrive\Documents\Playground\brandforge-ai\client
npm install
```

### 2. Configure environment

Update `server/.env` and set your AI provider config. Recommended for the smoothest free-tier setup:

```env
AI_PROVIDER=auto
GEMINI_API_KEY=your_real_key_here
OPENROUTER_API_KEY=your_openrouter_key_here
OPENROUTER_MODEL=openrouter/free
ENABLE_DEMO_FALLBACK=true
```

This setup tries Gemini first, then OpenRouter, and finally uses the built-in demo fallback if free-tier limits are unavailable.

Optional example if you want to force OpenRouter first:

```env
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=your_openrouter_key_here
OPENROUTER_MODEL=openrouter/free
ENABLE_DEMO_FALLBACK=true
```

### 3. Set up the database

Make sure XAMPP MySQL is running, then run:

```powershell
cd C:\Users\lv\OneDrive\Documents\Playground\brandforge-ai\server
node setupDB.js
```

### 4. Start the backend

```powershell
cd C:\Users\lv\OneDrive\Documents\Playground\brandforge-ai\server
node index.js
```

### 5. Start the frontend

```powershell
cd C:\Users\lv\OneDrive\Documents\Playground\brandforge-ai\client
npm run dev
```

### 6. Open the app

Visit:

```text
http://localhost:5173
```

## Quick Test Input

Use this sample brief to test the full flow:

```text
Business Name: Luna Brew
Industry: Specialty coffee
Target Audience: Remote workers and design-conscious millennials
Keyword 01: warm
Keyword 02: artisanal
Keyword 03: inviting
```

## Screenshot

Screenshot placeholder:

```text
[ Add application screenshot here ]
```

## Notes For Free API Usage

- Gemini API has an official free tier, but quota availability depends on the project and account status.
- OpenRouter also has a free plan with free-model access and a daily request limit.
- For a portfolio project, the safest setup is either:
  - `AI_PROVIDER=openrouter` with `OPENROUTER_MODEL=openrouter/free`
  - or `ENABLE_DEMO_FALLBACK=true` so the app still works even if the external provider is unavailable
