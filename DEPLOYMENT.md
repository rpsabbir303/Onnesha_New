# Deploying Onnesha (Next.js) on Vercel

## Project type

- **Framework:** Next.js 16 (App Router)
- **Build:** `npm run build`
- **Start (local):** `npm run start`

Do **not** set Output Directory manually — Vercel’s Next.js integration handles `.next`.

## Fix `404 NOT_FOUND` (most common)

Your app code lives in the **`portfolio`** folder. If the Git repository root is the parent folder (`Practice Work` / monorepo style), Vercel must build that subfolder.

**Choose one:**

### Option A — Recommended

1. Vercel → **Project** → **Settings** → **General** → **Root Directory**
2. Set to: `portfolio`
3. Save, then **Redeploy**

Leave **Framework Preset** as **Next.js**. Clear any custom **Output Directory** (must be empty / default).

If your Git repository contains **only** the contents of `portfolio/` at the root (no parent folder), leave **Root Directory** empty or set it to `.` — the default Next.js preset is enough.

## Environment variables

Optional public URLs (see `site-config.ts` for fallbacks):

| Name | Example |
|------|---------|
| `NEXT_PUBLIC_DRIBBBLE_URL` | `https://dribbble.com/yourprofile` |
| `NEXT_PUBLIC_BEHANCE_URL` | `https://www.behance.net/yourprofile` |
| `NEXT_PUBLIC_GITHUB_URL` | `https://github.com/yourorg` |
| `NEXT_PUBLIC_LINKEDIN_URL` | `https://www.linkedin.com/company/...` |

Add them in Vercel → **Settings** → **Environment Variables**. Never commit secrets in the client; these are public by design (`NEXT_PUBLIC_*`).

## Node.js version

This project targets **Node 20+** (see `package.json` → `engines`). Vercel picks a compatible version automatically; override in **Settings** → **General** → **Node.js Version** if needed.

## Verify locally

```bash
cd portfolio
npm ci
npm run build
npm run start
```

Open `http://localhost:3000` — you should see the homepage, not 404.
