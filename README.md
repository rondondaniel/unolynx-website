# Unolynx Website

Marketing, documentation, privacy, and contact website for **Unolynx** — one-prompt MCP server setup (`https://mcp.unolynx.com/mcp`) for AI assistants (Claude, ChatGPT, Copilot, Gemini) with English/French (`EN` / `FR`) support.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI**: React 19, Tailwind CSS v4 (`@tailwindcss/turbopack`), `next/font/google` (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)
- **Language**: TypeScript

## Routes

- `/` — Landing page (hero prompt copy card, supported assistants, 3-step setup, newsletter)
- `/docs` — Documentation & assistant setup reference
- `/privacy` — Privacy policy
- `/contact` — Contact form & direct channels
- `/api/newsletter` — `POST` newsletter subscription endpoint
- `/api/contact` — `POST` contact form endpoint

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Project Structure

- `app/` — App Router pages, layout, global styles, and API routes
- `components/` — Server and Client UI components
- `lib/` — Bilingual copy (`i18n.ts`) and shared input validation (`validation.ts`)
- `public/images/` — Static hero wave asset
- `screens/` & `uploads/` — Raw Stitch design exports
