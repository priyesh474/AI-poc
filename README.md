# Second Read — AI Code Review Assistant

A senior-review-style POC. Paste code, get back a scored review with
line-referenced notes (High / Medium / Low), and expand any note to see
the suggested fix.

## Project structure

```
second-read/
├── src/
│   ├── main.jsx                Entry point
│   ├── App.jsx / App.css       Layout
│   ├── index.css               Design tokens (CSS variables) + resets
│   ├── constants/               Languages, sample code, severity config
│   ├── services/
│   │   └── reviewService.js    Calls the backend proxy
│   ├── hooks/
│   │   └── useCodeReview.js    Loading / error / result state
│   └── components/
│       ├── Header/
│       ├── CodeEditor/         Editor + line-number gutter
│       ├── ResultsPanel/       Score, filters, issue list
│       ├── ScoreBadge/
│       ├── SeverityFilter/
│       ├── IssueCard/
│       ├── EmptyState/
│       └── LoadingSkeleton/
├── server/                     Express proxy — keeps your API key server-side
│   ├── index.js
│   ├── package.json
│   └── .env.example
├── index.html
├── vite.config.js
└── package.json
```

## Why there's a backend

Calling `api.anthropic.com` straight from the browser would expose your API
key and hit CORS restrictions. `server/` is a small Express app that holds
the key and forwards review requests to the Anthropic API. The frontend
only ever talks to `/api/review` on your own machine.

## Setup

**1. Install frontend dependencies**
```bash
npm install
```

**2. Install and configure the backend**
```bash
cd server
npm install
cp .env.example .env
# open .env and paste your key from https://console.anthropic.com/
```

**3. Run both**

Terminal 1 — backend:
```bash
cd server
npm start
```

Terminal 2 — frontend:
```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). The Vite dev
server proxies `/api/*` requests to the backend on port 8787, so you don't
need to configure anything else.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`.

## Deploying to Vercel or Netlify

Netlify and Vercel host static sites + serverless functions, not a
long-running Express server. So `server/` (Express) is for local
development only. For deployment, use the serverless versions instead —
they share the same logic via `lib/reviewPrompt.js`:

- `api/review.js` → used automatically by **Vercel**
- `netlify/functions/review.js` → used automatically by **Netlify**

Both are already wired up. You don't need to change any frontend code —
it always calls the relative path `/api/review`.

### Deploy to Vercel

1. Push this project to a GitHub repo.
2. Import the repo at [vercel.com/new](https://vercel.com/new). Vercel
   detects Vite automatically (`vercel.json` is included, just in case).
3. Under **Settings → Environment Variables**, add:
   ```
   ANTHROPIC_API_KEY = your_key_here
   ```
4. Deploy. `api/review.js` becomes `POST /api/review` automatically —
   no extra routing config needed.

### Deploy to Netlify

1. Push this project to a GitHub repo.
2. Import the repo at [app.netlify.com/start](https://app.netlify.com/start).
   `netlify.toml` already sets the build command, publish folder, and
   functions folder, and redirects `/api/*` to the function.
3. Under **Site configuration → Environment variables**, add:
   ```
   ANTHROPIC_API_KEY = your_key_here
   ```
4. Deploy.

### Either way

- Never put your API key in frontend code or in `VITE_`-prefixed env vars —
  those get bundled into the browser bundle and become public.
- The key only ever lives in the platform's server-side environment
  variables, read by the serverless function.

## Tech

- React 18 + Vite
- Plain CSS per component (CSS variables for the shared palette)
- lucide-react for icons
- Express backend proxy for the Anthropic API
