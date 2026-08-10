<div align="center">

# ArchFlow-AI

**Describe it. Watch it architect itself. Ship the spec.**

An AI-powered, real-time collaborative system-architecture builder.
Prompt a Gemini agent to draw your system on a shared canvas, refine it
live with your team, and export a production-grade technical
specification — all in one click.

![logo](image.png)

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Liveblocks](https://img.shields.io/badge/Liveblocks-Realtime-8B5CF6?logo=liveblocks&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql&logoColor=white)
![Trigger.dev](https://img.shields.io/badge/Trigger.dev-Background_Jobs-5334B5)
![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF)
![Gemini](https://img.shields.io/badge/Google_Gemini-Agent-4285F4?logo=google&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

[Getting Started](#getting-started) • [Features](#features) • [How It Works](#how-it-works) • [Tech Stack](#tech-stack) • [Contributing](#contributing)

</div>

---

## Overview

**ArchFlow-AI** is an agentic planning workspace for software teams. Submit a
natural-language prompt — *"Design a scalable e-commerce backend"* — and an
autonomous AI architect places nodes and edges onto a shared React Flow canvas
in real time. Your team watches the system take shape live, jumps in to refine
it together, and when the design is right, a second AI task converts the visual
graph into a comprehensive, multi-page Markdown technical specification ready
to download and share.

No more whiteboard screenshots. No more stale diagrams.
One living source of truth — from idea to spec.

## Features

### AI Architect Agent
- **Natural language → architecture** — Gemini autonomously places and connects nodes in real time.
- Runs as a **Trigger.dev** background job via the **Liveblocks Node.js SDK** — the canvas draws itself while you watch.

### Real-Time Multiplayer Canvas
- Fully synchronized node/edge state across every connected client.
- **Live cursors** and **presence avatars** for the whole team.

### Rich Node Editing
- Double-click for **inline label editing**.
- Drag-to-resize via `NodeResizer`.
- **12-color swatch palette** in a floating `NodeToolbar` — synced instantly.

### AI Spec Generation
- One click transforms the current graph into a detailed, **multi-page Markdown technical spec**.
- Every project stores **multiple spec versions**.

### Storage & Downloads
- Spec metadata in **PostgreSQL (Prisma)**; content on disk at `data/specs/{projectId}/{specId}.md`.
- Dedicated **download API route** for every generated spec.

### Projects & Sharing
- Slide-in project sidebar; slugs **auto-generate room IDs**; active room highlighted.
- **One-click share URL** with a "Copied" confirmation.

### Reliability & Auth
- **Clerk** authentication with global `clerkMiddleware` route protection.
- Liveblocks tokens issued to authenticated users only.
- **Debounced canvas auto-save** (3 s of inactivity) to `data/canvas/{projectId}.json`.

## How It Works

```
┌──────────┐    ┌─────────────┐    ┌──────────────┐    ┌───────────────┐
│  Prompt  │───►│ Trigger.dev │───►│ Gemini Agent │───►│  Live Canvas  │
└──────────    └─────────────    └──────────────    └──────────────┘
                                                               │
┌──────────┐    ┌─────────────┐    ┌──────────────┐    ┌───────▼───────┐
│ Download │◄───│  Markdown   │◄───│ Spec Writer  │◄───│ Team Refines  │
│   .md    │    │    Spec     │    │   (Gemini)   │    │ (multiplayer) │
└──────────┘    └─────────────┘    └──────────────┘    └───────────────┘
```

1. **Prompt** — describe your system in plain English in the AI Workspace.
2. **Architect** — a Trigger.dev background task drives Gemini to stream nodes/edges into the room via the Liveblocks server SDK.
3. **Collaborate** — humans and AI share the same canvas: cursors, presence, and edits sync in real time.
4. **Specify** — a second Gemini task reads the finalized graph and writes a multi-page Markdown spec.
5. **Ship** — download the spec or copy a share link for your team.

## Screenshots

<!-- TODO: replace with your own assets -->
| AI Architect | Multiplayer Canvas | Spec Generation |
|:---:|:---:|:---:|
| ![AI Architect](./public/screenshots/architect.png) | ![Canvas](./public/screenshots/canvas.png) | ![Specs](./public/screenshots/specs.png) |

## Tech Stack

| Layer           | Technology |
|-----------------|------------|
| Framework       | [Next.js](https://nextjs.org) (App Router) |
| UI              | [React](https://react.dev) · [Tailwind CSS](https://tailwindcss.com) · [shadcn/ui](https://ui.shadcn.com) |
| Canvas          | [React Flow](https://reactflow.dev) (`NodeResizer`, `NodeToolbar`) |
| Realtime        | [Liveblocks](https://liveblocks.io) — shared state, presence, live cursors |
| AI              | [Google Gemini](https://ai.google.dev) |
| Background Jobs | [Trigger.dev](https://trigger.dev) |
| Auth            | [Clerk](https://clerk.com) |
| Database        | [PostgreSQL](https://www.postgresql.org) + [Prisma](https://www.prisma.io) |
| Language        | [TypeScript](https://www.typescriptlang.org) |
| Code Review     | [CodeRabbit](https://coderabbit.ai) |

## Getting Started

### Prerequisites

- Node.js **18+**
- PostgreSQL **14+**
- API keys: [Clerk](https://dashboard.clerk.com) · [Liveblocks](https://liveblocks.io/dashboard) · [Trigger.dev](https://cloud.trigger.dev) · [Google AI Studio](https://aistudio.google.com/apikey)

### 1. Clone & Install

```bash
git clone https://github.com/<your-username>/ghost-ai.git
cd ghost-ai
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up


LIVEBLOCKS_SECRET_KEY= 

TRIGGER_SECRET_KEY=
NEXT_PUBLIC_TRIGGER_PUBLIC_API_KEY=

DATABASE_URL=

━━━━━━━━━━━━━━━━━━━━
# Google
GOOGLE_GENERATIVE_AI_API_KEY=
# Optional: override the default Gemini model (default: gemini-2.0-flash)
GEMINI_MODEL=
# Optional: override model used specifically for spec generation
GEMINI_SPEC_MODEL=

━━━━━━━━━━━━━━━━━━━━
APP_URL=http://localhost:3000
```

### 3. Prepare the Database

```bash
npx prisma migrate dev
npx prisma generate
```

### 4. Start Trigger.dev (separate terminal)

```bash
npm run dev:trigger   # or: npx trigger.dev@latest dev
```

### 5. Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — sign in, create a project,
and tell the Ghost AI Architect what to build. 🎉

## Project Structure

```
ghost-ai/
├── app/
│   ├── api/
│   │   ├── liveblocks/auth/        # Liveblocks token endpoint (Clerk-gated)
│   │   └── specs/…/download/       # Spec download API route
│   ├── project/[projectId]/        # Canvas room per project
│   └── …
├── components/
│   ├── canvas/                     # Custom nodes, edges, toolbars, resizer
│   ├── ai-workspace/               # AI Architect / Chat / Specs panels
│   └── ui/                         # shadcn/ui primitives
├── trigger/                        # Background jobs: architect + spec writer
├── lib/                            # liveblocks, prisma, utils
├── prisma/schema.prisma
└── data/
    ├── canvas/{projectId}.json     # Auto-saved canvas state (3 s debounce)
    └── specs/{projectId}/{specId}.md
```

## Scripts

| Command             | Description |
|---------------------|-------------|
| `npm run dev`       | Start the Next.js dev server |
| `npm run dev:trigger` | Start the Trigger.dev dev server |
| `npm run build`     | Production build |
| `npm start`         | Start the production server |
| `npx prisma studio` | Browse data with Prisma Studio |

## Usage

1. **Create a project** from the slide-in sidebar — its slug becomes the Liveblocks room ID.
2. **Prompt the AI Architect** (e.g., *"Build a CI/CD pipeline"*) and watch nodes appear live.
3. **Refine together** — double-click labels, resize nodes, recolor from the toolbar; teammates see every change instantly.
4. **Generate a spec** from the Specs tab — the graph becomes a multi-page Markdown document.
5. **Download or share** — grab the `.md` file or copy the room URL with one click.

## Roadmap

- [ ] PNG / SVG / PDF canvas export
- [ ] Architecture versioning & visual diffs
- [ ] Import existing repo → suggested architecture
- [ ] Additional model providers (OpenAI, Claude)
- [ ] Comment threads on nodes
- [ ] Template gallery for common architectures

See the [open issues](../../issues) for the full list.

## Contributing

Contributions make the open-source world better — **any contribution is greatly appreciated.**

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request — **CodeRabbit** reviews it automatically

## License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">

**If this project helped you, give it a ⭐ — and let the Ghost architect your next system.**

Built with ❤️ by [Your Name](https://github.com/your-username) ·
Powered by [Liveblocks](https://liveblocks.io), [Trigger.dev](https://trigger.dev), [Clerk](https://clerk.com) & [Gemini](https://ai.google.dev)

</div>