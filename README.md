# Bea Portfolio

Beatrice Capule's portfolio: a white, typography-first site with a page for every project, built with Next.js, React, TypeScript, Tailwind CSS and Supabase, deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. No environment variables are needed to run: without Supabase the site shows its built-in content, and the contact form tells visitors to email instead.

| Command             | What it does               |
| ------------------- | -------------------------- |
| `npm run dev`       | Development server         |
| `npm run build`     | Production build           |
| `npm run start`     | Serve the production build |
| `npm run lint`      | ESLint                     |
| `npm run typecheck` | TypeScript, no output      |
| `npm run format`    | Prettier                   |

## How it is organised

```
app/                    Routes, metadata, sitemap, robots, manifest, error pages
  page.tsx              Home: hero, featured work, AI video, systems, client websites,
                        AI Studio, design, expertise, about, experience, contact
  work/page.tsx         All work, filterable by kind of role
  work/[slug]/page.tsx  A collection (/work/websites, /applications, /automation,
                        /ai-videos, /design) or one project's case study
  ai-studio/page.tsx    AI Studio: AI video, AI imagery, AI development
  services/page.tsx     Services
  actions/contact.ts    Contact form server action (validation, rate limit, Supabase)
  globals.css           Design tokens, type scale, motion system
components/
  home/                 The home page sections
  site/                 Navigation, footer, contact form, media, masked text, reveal observer
  video/                Video cards and the full-screen player
  work/                 Project cards, client-site grid, automation list, collection pages
  services/             Project card used on the Services page
  seo/                  Structured data
lib/
  content/              Content loader, built-in content, skills list
  supabase/             Server clients (public and service role)
  validation/           Contact form schema (shared by browser and server)
  site.ts               Name, email, links, SEO defaults
  services.ts           Services page content
  work.ts               Collections, project statuses, videos, automation examples
types/                  Content and database types
supabase/               Database migration and seed data
public/                 Photos, project images, reels and the résumé
```

### How a page is built

1. Pages run on the server and load projects and experience from Supabase (`lib/content`).
2. If Supabase is not configured, unreachable or empty, they use `lib/content/fallback.ts`, so the site never breaks because of the database.
3. Pages are cached and refreshed every five minutes, so edits made in Supabase appear without a redeploy. A new project gets its page at `/work/<slug>` automatically.
4. The only client components are the navigation, the contact form, copy-email, the old-link redirect (`/#work/<slug>` → `/work/<slug>`), the reveal observer, the work filter and the video gallery.
5. Collections and statuses live in `lib/work.ts`, keyed by project slug. A new project in Supabase shows under All work right away; add its slug to a collection there to list it under one.

### Where to change things

| To change                                     | Edit                                                              |
| --------------------------------------------- | ----------------------------------------------------------------- |
| Projects, experience, leadership, education   | Supabase tables (or `lib/content/fallback.ts`)                    |
| Skills and expertise                          | `lib/content/technologies.ts` and `components/home/Expertise.tsx` |
| Collections, statuses, videos, featured work  | `lib/work.ts`                                                     |
| Availability line in the hero                 | `availability` in `lib/site.ts` (empty shows none)                |
| Share images for collections                  | `public/og/<collection>.jpg`                                      |
| Name, email, links, SEO title and description | `lib/site.ts`                                                     |
| Colours, type scale, spacing, motion timings  | `app/globals.css` (tokens at the top)                             |
| A section's layout or copy                    | `components/home/`                                                |

### Design system and motion

`app/globals.css` holds the tokens: colours (white, `#F5F5F7`, `#1D1D1F`, one blue accent), container widths, radii, and motion timings with one easing curve. Type uses Inter through `next/font`, with utilities such as `text-display`, `text-headline` and `text-title`.

Motion is CSS-first. Elements marked `data-reveal` start hidden only when scripting runs, and `RevealObserver` adds `.is-in` as they enter the screen: `mask` raises headline lines from behind a clip, `image` opens a curtain over a picture, and `fade` fades in. Parallax and scale-in on the lead project use native scroll-driven animations where the browser supports them. Video cards open from the centre with a clip-path reveal, the dark video stage opens up as it scrolls in, and filtering on `/work` uses the View Transitions API where available. Videos load only on hover, when the lead film is on screen, or when opened, and only one preview plays at a time. Everything respects `prefers-reduced-motion`, and nothing takes over scrolling.

## Supabase

Schema, security rules and seed data live in `supabase/`.

- `projects` — public can read rows with `status = 'published'`.
- `experiences` — work, leadership and education; public can read rows with `published = true`.
- `contact_messages` — no public access at all. Only the server writes to it, with the service role key.
- Storage bucket `portfolio` — public read, for project images (`projects/`, `profile/`, `assets/`).

Set a project's `thumbnail_url` to a file in the `portfolio` bucket to give its card a cover image.

### Keeping the free project awake

Supabase pauses free-tier projects after about a week without activity, and the contact form fails while paused. `vercel.json` schedules a daily request to `/api/keep-alive`, which makes one small read. If the project is ever paused anyway, restore it from the Supabase dashboard.

### Setup

1. Create a Supabase project.
2. In the SQL editor, run `supabase/migrations/20261006000000_portfolio.sql`, then `supabase/seed.sql`.
3. Copy `.env.example` to `.env.local` and fill in the values from Project Settings → API.

Contact messages arrive in the `contact_messages` table. If `RESEND_API_KEY` is set, each one is also emailed to you through Resend, with the visitor as the reply-to address.

## Environment variables

| Name                            | Required                | Purpose                                                                       |
| ------------------------------- | ----------------------- | ----------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`          | In production           | Public address of the site, for canonical URLs, the sitemap and link previews |
| `NEXT_PUBLIC_SUPABASE_URL`      | For Supabase            | Project URL                                                                   |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For Supabase            | Public key; limited by Row Level Security to reading published content        |
| `SUPABASE_SERVICE_ROLE_KEY`     | For the contact form    | Secret, server only; stores contact messages                                  |
| `RESEND_API_KEY`                | For email notifications | Secret, server only; emails you each new contact message                      |
| `CONTACT_NOTIFY_EMAIL`          | No                      | Where notifications go; defaults to the email in `lib/site.ts`                |
| `CONTACT_FROM_EMAIL`            | No                      | Sender address, once a domain is verified in Resend                           |
| `CRON_SECRET`                   | In production           | Secret; authorises the daily keep-alive ping (Vercel Cron)                    |
| `CONTACT_IP_SALT`               | No                      | Random string that salts the hashed sender address used for rate limiting     |

Never commit real keys. `.env*` files are ignored by git, except `.env.example`.

## Deploying to Vercel

1. Import the GitHub repository in Vercel. The defaults (Next.js preset) are correct.
2. Add the environment variables above under Settings → Environment Variables.
3. Deploy, then set `NEXT_PUBLIC_SITE_URL` to the final address and redeploy.
