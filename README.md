# Rohan Kumar — Developer Portfolio

Modernized multi-page portfolio built with **React 18, TypeScript, Vite, React Router, Framer Motion, and Lucide Icons**, preserving the dark-first neon cyan/purple glassmorphism aesthetic and interactive `particles.js` background.

## Pages & Features

- **Home (`/`)**: Hero showcase with custom SVG developer illustration, quick CTA navigation, and overview cards.
- **Projects (`/projects`)**: Category filters, instant search, uniformly justified 1:1 thumbnail cards, and 3 dedicated action buttons per project:
  - **GitHub**: Opens the source repository.
  - **Live**: Opens the deployed live demo (or an interactive Demo Preview & Local Run modal when `liveUrl` is not yet set).
  - **Docs**: Opens `/projects/:slug/docs` with system architecture flow, tech-stack deep dives & trade-offs, engineering challenges, and interactive interview Q&A.
- **Skills (`/skills`)**: Filterable capability cards with proficiency indicators and direct links to project documentation.
- **Highlights (`/highlights`)**: Neon timeline showcasing the Bitsine Hackathon 1st Prize, published ML exoplanet research, and engineering milestones.
- **Contact (`/contact`)**: Interactive form backed by Vercel Serverless Function `/api/contact`, copyable email, and social profiles.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

This project includes `vercel.json` (SPA route rewrites + security/cache headers), `.vercelignore`, and `api/contact.ts`.

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework Preset: **Vite** (auto-detected from `vercel.json`).
4. Optional: Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in **Project Settings -> Environment Variables** to enable live email delivery from `/api/contact`.
5. Click **Deploy**.

## Updating Live Demo URLs

To attach a live deployment URL to any project, open `src/data/projects.ts` and set `liveUrl: 'https://your-demo-url.vercel.app'` on that project entry.
