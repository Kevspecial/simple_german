# Infra & AI Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up the project environment, database, authentication, and the flexible AI provider system.

**Architecture:** 
- Next.js App Router.
- Prisma for ORM (Postgres/Supabase).
- Clerk for Auth.
- A Gateway-Adapter pattern for AI providers (Anthropic, OpenRouter, Ollama).

**Tech Stack:** Next.js 14, Prisma, Clerk, `@anthropic-ai/sdk`.

---

## File Mapping
- `prisma/schema.prisma`: Database models (User, LevelProgress, LessonSession, VocabularyItem).
- `lib/db.ts`: Prisma client singleton.
- `lib/ai/provider.ts`: AI Provider interface and Gateway.
- `lib/ai/anthropic.ts`: Anthropic adapter.
- `lib/ai/openrouter.ts`: OpenRouter adapter.
- `lib/ai/ollama.ts`: Ollama adapter.
- `middleware.ts`: Clerk auth protection.
- `.env.local`: Configuration secrets.

---

## Tasks

### Task 1: Database Schema & Initial Migration
**Files:** `prisma/schema.prisma`, `lib/db.ts`
- [ ] **Step 1: Define the schema in `prisma/schema.prisma`** (Insert the models from AGENTS.md).
- [ ] **Step 2: Create Prisma client singleton in `lib/db.ts`**.
- [ ] **Step 3: Run initial migration**.
  Run: `npx prisma migrate dev --name init`
- [ ] **Step 4: Commit**.

### Task 2: Authentication Setup (Clerk)
**Files:** `middleware.ts`, `.env.local`
- [ ] **Step 1: Install Clerk SDK**.
  Run: `npm install @clerk/nextjs`
- [ ] **Step 2: Configure environment variables** (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`).
- [ ] **Step 3: Implement `middleware.ts` to protect `/dashboard` and `/api` routes**.
- [ ] **Step 4: Commit**.

### Task 3: AI Provider Interface & Gateway
**Files:** `lib/ai/provider.ts`
- [ ] **Step 1: Define the `AIProvider` interface and the `AIGateway` la** (Logic based on `process.env.AI_PROVIDER`).
- [ ] **Step 2: Implement `AIProvider` interface and `AIGateway` class**.
- [ ] **Step 3: Commit**.

### Task 4: Anthropic Adapter Implementation
**Files:** `lib/ai/anthropic.ts`
- [ ] **Step 1: Implement `AnthropicAdapter` using `@anthropic-ai/sdk`**.
- [ ] **Step 2: Implement the `streamChat` method**.
- [ ] **Step 3: Commit**.

### Task 5: OpenRouter & Ollama Adapters
**Files:** `lib/ai/openrouter.ts`, `lib/ai/ollama.ts`
- [ ] **Step 1: Implement `OpenRouterAdapter` using fetch's OpenAI-compatible endpoints**.
- [ ] **Step 2: Implement `OllamaAdapter` targeting `http://localhost:11434/api/chat` with streaming**.
- [ ] **Step 3: Commit**.

### Task 6: Provider Verification Test
**Files:** `tests/ai-providers.test.ts`
- [ ] **Step 1: Write a test to verify the Gateway switches providers correctly**.
- [ ] **Step 2: Run test and confirm it passes**.
- [ ] **Step 3: Commit**.
