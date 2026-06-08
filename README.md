# Simple German AI Tutor

An AI-powered fullstack web application for learning German from A1 to C2 levels.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Prisma ORM, PostgreSQL (Supabase)
- **AI**: Anthropic Claude API
- **Auth**: Clerk / NextAuth.js

## Getting Started

### Installation
```bash
npm install
```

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

