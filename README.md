# Simple German AI Tutor

An AI-powered fullstack web application for learning German from A1 to C2 levels.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), Tailwind CSS, `class-variance-authority` + `clsx`, `lucide-react` icons
- **Backend**: Next.js API Routes, Prisma ORM, PostgreSQL
- **AI**: Pluggable provider gateway (`lib/ai/`) — Anthropic, OpenRouter, or Ollama, selected via the `AI_PROVIDER` env var
- **Auth**: Clerk

For how the codebase actually works (architecture, conventions, gotchas), see [AGENTS.md](./AGENTS.md). For UI/UX rules, see [DESIGN.md](./DESIGN.md).

## Getting Started

### Installation
```bash
npm install
```

### Environment
Create `.env.local` (gitignored) with at least:
```env
DATABASE_URL=postgresql://...
AI_PROVIDER=anthropic            # anthropic | openrouter | ollama (default: anthropic)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...

# Provider keys — set the one(s) matching AI_PROVIDER
ANTHROPIC_API_KEY=sk-ant-...
OPENROUTER_API_KEY=...
OPENROUTER_MODEL=...
OLLAMA_MODEL=...
OLLAMA_BASE_URL=...
```
Never commit `.env.local` or expose provider API keys to the client.

### Database Setup
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### Running the App
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

## Scripts
```bash
npm run dev     # start the dev server
npm run build   # production build
npm run start   # serve the production build
npm run lint    # next lint
npx vitest      # run tests (no "test" script defined; vitest is the runner)
```
