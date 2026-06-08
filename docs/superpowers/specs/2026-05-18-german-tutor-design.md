# Design Spec: German Learning AI Tutor (Dev-Ready)

**Date:** 2026-05-18
**Status:** Draft for Review
**Design Spirit:** The Verge (Hazard-Tape Aesthetic)

## 1. Overview
A fullstack web application designed to guide users from A1 to C2 German proficiency through AI-driven tutoring sessions. The system emphasizes high-contrast visuals, architectural flexibility for AI providers, and an automated vocabulary extraction loop.

## 2. AI Architecture (Flexible Provider Layer)
To ensure developer flexibility, the system implements a Provider Pattern for all LLM interactions.

### 2.1 Provider Interface
A unified `AIProvider` interface defines the streaming contract:
- `streamChat(messages: Message[], systemPrompt: string): ReadableStream`

### 2.2 Supported Adapters
- **AnthropicAdapter**: Primary provider using `@anthropic-ai/sdk`.
- **OpenRouterAdapter**: Secondary cloud provider via OpenAI-compatible API.
- **OllamaAdapter**: Local AI provider via `http://localhost:11434/api/chat`.

### 2.3 Configuration
The active provider is toggled via `AI_PROVIDER` environment variable. Fallback logic is implemented in the Gateway to handle local instance unavailability.

## 3. Data Model & Flow
The application uses Prisma with a PostgreSQL backend (Supabase) to track learner progress.

### 3.1 Schema Highlights
- **User**: Tracks `currentLevel` (A1-C2) and gamification metrics (`streakDays`).
- **LessonSession**: Stores session history as a JSON array of messages to minimize DB roundtrips during streaming.
- **VocabularyItem**: Implements SM-2 spaced repetition with `easeFactor` and `interval`.

### 3.2 The Vocab Extraction Loop
1. **Detection**: The `useChat` hook scans for `[VOCAB:{"word":"...",...}]` patterns in AI streams.
2. **Automatic Storage**: Every detected word is pushed to `/api/vocabulary` without user intervention.
3. **UI Feedback**: The tag is stripped from the display text, but a subtle "Vocab Added" toast/marker appears.

## 4. Design System (The Verge Style)
The UI follows the "Developer Console meets Club Night" aesthetic.

### 4.1 Visual Fundamentals
- **Canvas**: Near-black background (`#131313`). No light mode.
- **Accents**: Jelly Mint (`#3cffd0`) and Ultraviolet (`#5200ff`) used as "hazard tape" for high-attention elements.
- **Corners**: All components are rounded (20px $\rightarrow$ 40px). No square corners.
- **Depth**: Flat hierarchy. Elevation is signaled by color saturation and 1px hairline borders; no drop shadows.

### 4.2 Typography
- **Display**: Large-scale a-serif industrial faces (Manuka) for hero headlines ($\ge$ 60px).
- **Labels**: PolySans Mono for ALL-CAPS labels, timestamps, and buttons with 1.1-1.9px tracking.
- **Body**: PolySans for readable, high-contrast content.

### 4.3 Key Views
- **Dashboard**: Features a visual Level Map (A1-C2), a "Resume Lesson" hero card, and a Vocab Review widget.
- **Lesson Chat**: Centered column, tutor-styled bubbles, and an expanding floating input field.
- **Placement Test**: A specialized focused chat flow that ends with a level-assignment modal (`[LEVEL:XX]`).

## 5. Implementation Roadmap (High Level)
1. **Infra**: Database schema $\rightarrow$ Clerk Auth $\rightarrow$ AI Provider Layer.
2. **Core Loop**: Lesson API $\rightarrow$ `useChat` hook $\rightarrow$ AI System Prompts.
3. **Frontend**: The Verge Shell $\rightarrow$ Dashboard $\rightarrow$ Lesson Chat $\rightarrow$ Placement Test.
4. **Loop Closure**: Vocab extraction $\rightarrow$ SM-2 review system $\rightarrow$ Level progression logic.
