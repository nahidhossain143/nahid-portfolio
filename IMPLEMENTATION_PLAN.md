# Implementation Plan: Md Nahid Hossain Portfolio (v2)

A single-page editorial portfolio with live GitHub data, a grounded AI assistant
and a Light/Dark Mix theme, deployed on Vercel.

> The previous static Netlify site (v1) was archived outside the repo before this
> rebuild. v2 replaces it entirely: it needs server routes (`/api/chat`,
> `/api/github/readme`) and ISR, so it no longer uses `output: "export"`.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, strict TypeScript |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`, CSS-first `@theme`) + CSS custom properties |
| Theme | `next-themes` (`class` attribute, Light / Dark / System, no flash) |
| Motion | `motion/react` with `MotionConfig reducedMotion="user"` |
| Markdown | `react-markdown` + `remark-gfm` (README drawer, chatbot replies) |
| AI | `@google/genai`, model `gemini-2.5-flash`, streamed through a Route Handler |
| Fonts | Space Grotesk (display), Plus Jakarta Sans (body), JetBrains Mono (metrics) |

## Folder structure

```
src/
  app/
    layout.tsx            fonts, metadata, ThemeProvider, chatbot mount
    page.tsx              server component, fetches GitHub data, composes sections
    globals.css           Tailwind v4 + polarity tokens
    opengraph-image.tsx   ImageResponse social card
    icon.svg, robots.ts, sitemap.ts, manifest.ts, not-found.tsx
    api/chat/route.ts             streaming Gemini + local fallback
    api/github/readme/route.ts    on-demand README proxy (allow-listed owners)
  components/
    layout/    Navbar, ResumeMenu, ThemeToggle, Footer, Providers
    sections/  Hero (RoleLens, TelemetryCard), Research, Projects, Stack, About, Contact
    projects/  ProjectExplorer, ProjectCard, ProjectDrawer, GitHubPulse
    chatbot/   NahidChatbot, ChatProvider (open state + Cmd/Ctrl+K + prompt injection)
    ui/        Reveal, CopyButton, Toast, StatusPill, DomainTag, SectionHeading
  data/        profile, publications, skills, nahid-knowledge, project-overrides, github-fallback
  lib/         github, projects (merge), chatbot-fallback, rate-limit, utils
public/resumes/README.txt
```

## Data flow

1. `page.tsx` (server, `revalidate = 3600`) calls `getPortfolioData()`.
2. `lib/github.ts` fetches user repos + `EXTERNAL_REPOS` with
   `next: { revalidate: 3600 }`, optional `GITHUB_TOKEN`. Any failure returns the
   snapshot in `data/github-fallback.ts`, so build and runtime never crash.
3. `lib/projects.ts` merges repos with `data/project-overrides.ts`
   (case-insensitive name match). Research-only entries are appended with a
   `Research System` badge, and auto-link to GitHub once a matching repo exists.
4. Aggregate stats (repos, stars, language breakdown, last push) are computed
   from the merged list and passed to Hero, Pulse strip and chatbot context.
5. The client `ProjectExplorer` handles filter, search and sort in memory. The
   drawer fetches `/api/github/readme?owner=&repo=` lazily.

## GitHub sync strategy

- ISR: page and fetches revalidate hourly. README route caches per repo for 1 h.
- Rate limits: 60 req/h anonymous; a token raises this to 5,000. The page makes
  at most 1 + N external calls per hour.
- README route only allows owners `nahidhossain143` and `alaminXpro` and
  validates names with a strict regex to prevent proxy abuse.

## Theme system (Light / Dark Mix)

Two token layers in `globals.css`:

- **Canvas tokens** (`--bg`, `--surface`, `--ink`, `--muted`, `--line`) flip with the theme.
- **Polarity tokens**: `.invert-dark` blocks are always obsidian in light mode
  (telemetry card, GitHub pulse, chatbot header, footer). `.invert-light` blocks
  switch to chalk-white in dark mode (metric callouts, publication status cards,
  CTA panel). Each block re-declares the canvas tokens locally, so all children
  stay AA-contrast automatically.
- Accent: Signal Emerald for live/accepted. Domain tags: Cobalt (Blockchain),
  Amber (AI/ML), Slate (Full-Stack).

## Chatbot architecture

- `ChatProvider` holds open state and exposes `openWith(prompt)` for the Hero
  input and starter chips; registers `Cmd/Ctrl+K`.
- `NahidChatbot` POSTs `{ messages }` to `/api/chat` and reads the
  `ReadableStream` incrementally, rendering markdown as it arrives.
- `/api/chat`: validate (≤ 500 chars per message, ≤ 12 messages), rate limit
  (20 req / 10 min / IP, in-memory sliding window), build the system
  instruction from `nahid-knowledge.ts` + live repo summary, stream
  `generateContentStream` chunks. Missing key, quota or any upstream error
  falls back to `lib/chatbot-fallback.ts` (intent scoring over the same
  knowledge base), streamed with the same protocol.

## Milestones

1. Dependencies and config (Next 16.5, Tailwind v4, remove export/Netlify bits).
2. Tokens, fonts, layout, navbar, theme toggle, footer.
3. Data layer: profile, publications, overrides, fallback snapshot, GitHub service.
4. Sections: Hero + Role Lens + Telemetry, Research (BibTeX), Projects + Drawer + Pulse, Stack, About, Contact.
5. Chatbot UI, API route, fallback responder, rate limiter.
6. SEO: metadata, OG image, robots, sitemap, manifest.
7. `tsc --noEmit`, `npm run lint`, `npm run build`, route smoke test.
8. `.env.example`, `DEPLOYMENT.md`, `README.md`, `public/resumes/README.txt`.

## Deployment

Vercel (Node runtime for `/api/chat`, ISR for the page). Env vars:
`GEMINI_API_KEY`, `GITHUB_TOKEN` (optional), `NEXT_PUBLIC_SITE_URL`.
Details in `DEPLOYMENT.md`.
