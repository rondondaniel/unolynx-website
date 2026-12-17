# Unolynx Website

Marketing, documentation, privacy, and contact website for **Unolynx** — one-prompt MCP server setup (`https://mcp.unolynx.com/mcp`) for AI assistants (Claude, ChatGPT, Copilot, Gemini) with English/French (`EN` / `FR`) support.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI**: React 19, Tailwind CSS v4 (`@tailwindcss/turbopack`), `next/font/google` (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)
- **Language**: TypeScript

## Routes

- `/[lang]` (`/en`, `/fr`) — Localized landing page (hero prompt copy card, supported assistants, 3-step setup, newsletter)
- `/[lang]/docs` (`/en/docs`, `/fr/docs`) — Documentation & assistant setup reference
- `/[lang]/privacy` (`/en/privacy`, `/fr/privacy`) — Privacy policy
- `/[lang]/contact` (`/en/contact`, `/fr/contact`) — Contact form & direct channels
- `/[lang]/404` (`/en/404`, `/fr/404`) — Custom localized 404 page (also rendered for unmatched routes via `app/[lang]/not-found.tsx`)
- `/` — Redirects via `proxy.ts` using the `unolynx_lang` cookie or `Accept-Language` header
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

- `app/[lang]/` — Localized App Router pages and root layout
- `app/api/` — Newsletter and contact Route Handlers
- `components/` — Server Components and interactive Client islands
- `lib/` — Locale helpers (`locales.ts`), bilingual copy (`i18n.ts`), and shared input validation (`validation.ts`)
- `proxy.ts` — Next.js 16 Proxy for `Accept-Language` / cookie locale negotiation
- `public/images/` — Static hero wave asset
- `screens/` & `uploads/` — Raw Stitch design exports
