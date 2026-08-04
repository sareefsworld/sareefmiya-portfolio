# Sareef Miya — Portfolio

Personal portfolio site for Sareef Miya: social media manager, content creator, and web developer & designer based in the UAE. Showcases brand/social work, skills, and a contact form.

## Tech stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** — scroll reveals, hero parallax, counters
- **Web3Forms** — contact form submission (no backend of its own)
- Content (project/blog entries) lives in `lib/content.ts` as a small local data layer — no CMS/database.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # eslint
```

## Environment variables

Create a `.env.local` (never committed — see `.gitignore`) with:

```
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-key-here
```

Get a key from [web3forms.com](https://web3forms.com). This key is intentionally public-facing (it's exposed to the browser) — Web3Forms domain-restricts it, it isn't a secret credential.

## Making changes & deploying

The site auto-deploys: pushing to the `main` branch on GitHub triggers a new build on Vercel automatically. Typical workflow:

```bash
git add <files>
git commit -m "describe the change"
git push
```

Vercel picks up the push, builds, and (if the build succeeds) promotes it to production within a couple of minutes. Preview deployments are also created automatically for any other branch or pull request.

## Infrastructure

- **Hosting / builds:** [Vercel](https://vercel.com) — connected to this GitHub repo for automatic deployments.
- **Domain / DNS:** [Porkbun](https://porkbun.com) — the domain is registered and DNS-managed there, pointed at Vercel.
- **Source:** GitHub (private repo).
