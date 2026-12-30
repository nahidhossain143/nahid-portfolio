# Deployment Guide (Vercel)

This portfolio uses **Next.js App Router (v16)** with:
- **Hourly Incremental Static Regeneration (`revalidate = 3600`)** for live GitHub repository stats and curated research merges.
- **Streaming Node.js Route Handlers** (`/api/chat` powered by `@google/genai` `gemini-2.5-flash` with a zero-crash local fallback, and `/api/github/readme` for live repository README rendering).
- **Dynamic OpenGraph Social Card** (`/opengraph-image` via `next/og`).

Because of server-side streaming and ISR, **Vercel** is the recommended hosting platform over static-only hosts.

---

## 1. Local Development Setup

### Prerequisites
- **Node.js** `>= 20.9.0` (Node 22 LTS recommended)
- **npm** `>= 10`

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create your local environment file:**
   ```bash
   cp .env.example .env.local
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env.local`)*

3. **Configure `.env.local`:**
   - `GEMINI_API_KEY`: Create a free key at [Google AI Studio](https://aistudio.google.com/apikey). *(Optional locally: if left blank, the chatbot runs in grounded `LOCAL KB` fallback mode.)*
   - `GITHUB_TOKEN`: Optional read-only GitHub Personal Access Token for 5,000 req/hr rate limits. Without it, public unauthenticated calls (60 req/hr) + hourly caching + `src/data/github-fallback.ts` keep everything working smoothly.
   - `NEXT_PUBLIC_SITE_URL`: `http://localhost:3000` locally, or your production URL in Vercel.

4. **Drop tailored Resume PDFs into `public/resumes/`:**
   Ensure these four files exist in `public/resumes/` (initial verified copies are pre-populated; overwrite with role-specific versions anytime):
   - `public/resumes/Md_Nahid_Hossain_General.pdf`
   - `public/resumes/Blockchain.pdf`
   - `public/resumes/FullStack.pdf`
   - `public/resumes/ML_AI.pdf`

5. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

6. **Verify production build locally:**
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   npm run start
   ```

---

## 2. Option A: One-Click Deploy via GitHub + Vercel Dashboard (Recommended)

1. Push this repository to GitHub (for example `nahidhossain143/nahid-portfolio`).
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Select the repository and keep Vercel's auto-detected **Next.js** preset:
   - **Framework Preset:** `Next.js`
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
   - **Output Directory:** *(leave default)*
4. Expand **Environment Variables** before clicking Deploy and add:
   | Name | Value | Environments |
   | --- | --- | --- |
   | `GEMINI_API_KEY` | Your Google AI Studio key | Production, Preview, Development |
   | `GITHUB_TOKEN` | *(Optional)* Read-only GitHub PAT | Production, Preview, Development |
   | `NEXT_PUBLIC_SITE_URL` | `https://your-project.vercel.app` (or custom domain) | Production |
5. Click **Deploy**. Once deployed, if Vercel assigns a specific `.vercel.app` URL, confirm `NEXT_PUBLIC_SITE_URL` matches it and trigger a quick redeploy so OpenGraph and `sitemap.xml` URLs match your live domain.

---

## 3. Option B: Deploy via Vercel CLI

1. **Install and authenticate Vercel CLI:**
   ```bash
   npm i -g vercel
   vercel login
   ```

2. **Link project and add environment variables:**
   ```bash
   vercel link
   vercel env add GEMINI_API_KEY
   vercel env add NEXT_PUBLIC_SITE_URL
   # Optional:
   vercel env add GITHUB_TOKEN
   ```

3. **Deploy to production:**
   ```bash
   vercel --prod
   ```

---

## 4. Custom Domain & Replacing the Old Netlify Link

### Connecting a Custom Domain on Vercel
1. Open your project in the **Vercel Dashboard -> Settings -> Domains**.
2. Enter your custom domain (e.g., `nahidhossain.dev` or `mdnahidhossain.com`).
3. Add the DNS records shown by Vercel at your registrar:
   - Apex (`@`): `A` record -> `76.76.21.21`
   - Subdomain (`www`): `CNAME` -> `cname.vercel-dns.com`
4. Update `NEXT_PUBLIC_SITE_URL` in **Settings -> Environment Variables** to `https://your-custom-domain.com` and redeploy.

### Migrating Traffic from the Old Netlify URL (`md-nahid-hossain.netlify.app`)
- Update the website link on:
  - Your GitHub profile bio (`https://github.com/nahidhossain143`)
  - Your LinkedIn contact info (`https://linkedin.com/in/nahid-hossain143`)
  - Your CV header links
- If you want visitors opening the legacy `https://md-nahid-hossain.netlify.app` URL to automatically land on the new Vercel deployment, deploy a single `_redirects` file on the old Netlify site containing:
  ```text
  /*  https://your-new-domain.vercel.app/:splat  301!
  ```
- Legacy CV paths (`/resume.pdf` and `/cv/Md_Nahid_Hossain_CV.pdf`) are already 301-redirected in `next.config.ts` to `/resumes/Md_Nahid_Hossain_General.pdf`.
