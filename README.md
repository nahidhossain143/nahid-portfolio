# Md Nahid Hossain · Developer & Researcher Portfolio

Production portfolio and research hub for **Md Nahid Hossain** (CSE Researcher at AUST, Dhaka; Full-Stack & Blockchain Developer; first author on three IEEE ICCIT 2026 papers).

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **`next-themes`**, **`motion/react`**, and a streaming **Google Gemini (`gemini-2.5-flash`)** assistant.

---

## Key Capabilities

- **Light / Dark Mix Editorial Polarity:** Warm chalk (`#F7F7F4`) and deep obsidian (`#0A0B0E`) themes via `next-themes`, with intentional mixed-polarity spotlight surfaces (`.spot` obsidian telemetry/pulse/terminal/footer blocks in Light Mode, and `.callout` chalk metric/publication/CTA blocks in Dark Mode).
- **Interactive Role Lens Hero:** Switch between `Overview`, `Blockchain`, `AI & Research`, and `Full-Stack` to dynamically re-focus metrics, positioning, and primary CTAs, paired with a live research & GitHub telemetry card.
- **Research & Publications Hub:** Showcases all 6 papers and manuscripts (`Accepted`, `Conditionally Accepted`, and `Under Review`), quantitative monospace metric pills, repository links, and one-click **Copy BibTeX** with toast confirmation.
- **Live GitHub Sync + Curation Layer:** Hourly ISR sync (`src/lib/github.ts`) across `nahidhossain143` and collaborative external repos (`alaminXpro/trackbangla`), enriched by `src/data/project-overrides.ts` and backed by `src/data/github-fallback.ts`. Includes category filters, instant search, sort modes, and a slide-over drawer that renders live repository `README.md` files on demand (`/api/github/readme`).
- **"Ask Nahid" Streaming AI Chatbot (`⌘K`):** Grounded in `src/data/nahid-knowledge.ts` + live GitHub state via `/api/chat` (`@google/genai` `gemini-2.5-flash`), supporting English, Bengali, and Banglish, IP rate limiting, and a zero-crash local intent fallback (`src/lib/chatbot-fallback.ts`).

---

## Resume PDFs (`public/resumes/`)

The Navbar **Resume** dropdown and Footer link to four role-tailored PDFs inside `public/resumes/`:

- `public/resumes/Md_Nahid_Hossain_General.pdf`
- `public/resumes/Blockchain.pdf`
- `public/resumes/FullStack.pdf`
- `public/resumes/ML_AI.pdf`

Initial verified copies of the General CV are placed at all four paths so every link works immediately with zero 404s. Replace `Blockchain.pdf`, `FullStack.pdf`, and `ML_AI.pdf` in `public/resumes/` whenever tailored versions are updated.

---

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

For production verification and Vercel deployment steps, see **[DEPLOYMENT.md](./DEPLOYMENT.md)** and **[IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)**.
