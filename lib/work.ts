import type { Project } from '@/types/content';

/**
 * How the portfolio is organised for people hiring: the collections a project
 * belongs to, its status, and the video catalogue. Project content itself lives
 * in Supabase (with lib/content/fallback.ts as the built-in copy); this file only
 * groups it, so a project added in Supabase still appears under "All work".
 *
 * Everything here must be verifiable from the projects, the experience entries
 * or the files in /public. Do not add tools, outcomes or statuses that aren't.
 */

export type CategorySlug = 'websites' | 'ecommerce' | 'applications' | 'automation' | 'ai-videos' | 'design';

export type Category = {
  slug: CategorySlug;
  /** Short label for filters and links. */
  label: string;
  eyebrow: string;
  /** Page headline, one line per entry. */
  title: string[];
  lede: string;
  seoTitle: string;
  seoDescription: string;
  /** Projects in this collection, in display order. Unknown slugs are ignored. */
  projects: string[];
};

export const categories: Category[] = [
  {
    slug: 'websites',
    label: 'Client Websites',
    eyebrow: 'Client websites',
    title: ['Websites for real businesses,', 'from first layout to launch.'],
    lede: 'Custom sites for local service businesses, a church and ministry insurance brand, hospitality, coaching, events and retail: designed from each brand, built in Next.js, and wired to the client’s CRM.',
    seoTitle: 'Client Websites — Next.js Web Design & Development',
    seoDescription:
      'Client websites designed and built by Beatrice Capule: custom Next.js sites on Cloudflare Pages with CRM-connected lead forms, schema and performance-tuned pages.',
    projects: ['client-websites'],
  },
  {
    slug: 'ecommerce',
    label: 'Shopify & DTC',
    eyebrow: 'Shopify, DTC & tech operations',
    title: ['Stores that sell,', 'and the *systems* behind them.'],
    lede: 'A Shopify store for a UK battery brand, the product films that promote it, and the lead funnels and sales CRM that follow up, plus seasonal collections and offers for an online store.',
    seoTitle: 'Shopify Developer — DTC Stores, Funnels & Tech Operations',
    seoDescription:
      'Shopify and direct-to-consumer work by Beatrice Capule: a Shopify store build, product films for social, lead funnels connected to GoHighLevel and a custom sales CRM.',
    projects: ['euro-link-shopify', 'euro-link-industrial', 'euro-link-crm', 'client-websites'],
  },
  {
    slug: 'applications',
    label: 'Software & Apps',
    eyebrow: 'Software & applications',
    title: ['Platforms, dashboards', 'and apps people use daily.'],
    lede: 'Full-stack applications, from an agency’s multi-tenant command center and a CRM to a field sales app, a sports platform and civic tools, built with TypeScript, React and the cloud.',
    seoTitle: 'Software & Applications — Full-Stack Developer',
    seoDescription:
      'Full-stack and front-end applications by Beatrice Capule: an agency command center on Cloudflare Workers, a Next.js CRM, an Expo field sales app and more.',
    projects: [
      'operations-platform',
      'seeklab-crm',
      'euro-link-crm',
      'sinag',
      'field-sales-app',
      'courtmate',
      'center-management-app',
      'ics-alumni',
      'kintab-car-wash',
      'farm-to-table',
      'lolcode',
      'tidy-teens',
      'food-info',
    ],
  },
  {
    slug: 'automation',
    label: 'AI & Automation',
    eyebrow: 'AI & automation',
    title: ['Less manual work,', 'fewer things missed.'],
    lede: 'Reporting, alerts, CRM workflows, data sync and AI agents that take repetitive work off a team, built into the systems they already use.',
    seoTitle: 'AI Automation & Workflow Development — GoHighLevel, APIs, AI Agents',
    seoDescription:
      'Business automation by Beatrice Capule: automated ads reporting, real-time alerts, Gmail and calendar sync, GoHighLevel workflows, webhooks and AI chat agents.',
    projects: ['operations-platform', 'seeklab-crm', 'euro-link-crm', 'trey-social-media', 'client-websites'],
  },
  {
    slug: 'ai-videos',
    label: 'AI Video',
    eyebrow: 'AI video',
    title: ['AI-powered', '*storytelling.*'],
    lede: 'Product films made with AI image, video and voice tools, alongside short-form edits for social media. Every video here is real client work.',
    seoTitle: 'AI Video Portfolio — AI Product Films & Short-Form Video',
    seoDescription:
      'AI video work by Beatrice Capule: AI-made product reels with voice-over and motion graphics for an industrial battery brand, plus short-form social edits.',
    projects: ['euro-link-industrial', 'rion-events'],
  },
  {
    slug: 'design',
    label: 'Design & Branding',
    eyebrow: 'UI/UX, design & branding',
    title: ['Design that carries', 'a brand consistently.'],
    lede: 'Website designs in Figma, social media systems and print for brands across hospitality, events and consulting, each one made to the client’s brand kit.',
    seoTitle: 'UI/UX, Graphic Design & Branding',
    seoDescription:
      'UI/UX and graphic design by Beatrice Capule: website designs in Figma, Instagram carousels and social systems, and menu design for brands.',
    projects: ['client-websites', 'trey-social-media', 'rion-events', 'kata-consulting', 'trey-coffee-menu'],
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

export type Status = 'Live' | 'In use' | 'In development' | 'Pre-launch' | 'Design';

/** Only statuses backed by a live URL, the project text or a delivery update. */
const STATUS: Record<string, Status> = {
  sinag: 'Live',
  'ics-alumni': 'Live',
  'operations-platform': 'In use',
  courtmate: 'In development',
  'euro-link-shopify': 'Pre-launch',
  'euro-link-crm': 'Pre-launch',
};

export const statusOf = (slug: string): Status | undefined => STATUS[slug];

export const STATUS_NOTE: Record<Status, string> = {
  Live: 'Public and live',
  'In use': 'In daily use by the team',
  'In development': 'Still being built',
  'Pre-launch': 'Built, on staging before launch',
  Design: 'Website design in Figma',
};

/** The collections a project belongs to. */
export const categoriesOf = (slug: string) => categories.filter((c) => c.projects.includes(slug));

/** Projects in a collection, in its order, from whatever content is live. */
export function projectsIn(slug: CategorySlug, projects: Project[]) {
  const category = categoryBySlug(slug);
  if (!category) return [];
  return category.projects.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => Boolean(p));
}

/** The lead projects on the home page: one per discipline. */
export const FEATURED = ['operations-platform', 'euro-link-industrial', 'client-websites', 'seeklab-crm'];

/* ------------------------------------------------------------------ */
/* Client websites                                                      */
/* ------------------------------------------------------------------ */

/** Launch status and my part for each client site, keyed by screenshot name. Unlisted sites show no status. */
const SITE_META: Record<string, { status?: Status; role?: string; stack?: string }> = {
  'church-insurance': { status: 'Pre-launch', role: 'Development', stack: 'Next.js, TypeScript, Cloudflare Pages' },
  'client-site-commercial-roofing': { status: 'Pre-launch' },
  'client-site-pools-patios': { status: 'Pre-launch' },
  'client-site-roofing': { status: 'Pre-launch' },
  'client-site-insurance': { status: 'Pre-launch' },
  'client-site-hookah-lounge': { status: 'Live' },
  detailing: { status: 'Design', role: 'Website design', stack: 'Figma' },
  'community-site': { status: 'Design', role: 'Website design', stack: '' },
};

export type ClientSite = {
  key: string;
  industry: string;
  summary: string;
  image?: string;
  status?: Status;
  /** A project page of its own, when the site has one. */
  href?: string;
  stack?: string;
  role?: string;
};

const fileKey = (src?: string) =>
  src
    ?.split('/')
    .pop()
    ?.replace(/\.\w+$/, '') ?? '';

/**
 * Every website in the "Client Websites" project as one list (business names
 * hidden). Entries without a screenshot, such as the note about work across the
 * agency's other sites, stay on the project page only.
 */
export function clientSites(projects: Project[]): ClientSite[] {
  const collection = projects.find((p) => p.slug === 'client-websites');
  return (collection?.features ?? []).flatMap((text, i) => {
    const image = collection?.featureImages?.[i];
    if (!image) return [];
    const m = text.match(/^([^:]{3,80}):\s+(.*)$/s);
    const key = fileKey(image);
    const meta = SITE_META[key] ?? {};
    return [
      {
        key,
        industry: m ? m[1] : `Client website ${i + 1}`,
        summary: m ? m[2].charAt(0).toUpperCase() + m[2].slice(1) : text,
        image,
        status: meta.status,
        href: '/work/client-websites',
        role: meta.role ?? 'Design and development',
        stack: meta.stack ?? 'Next.js, Cloudflare Pages',
      },
    ];
  });
}

/* ------------------------------------------------------------------ */
/* Videos                                                               */
/* ------------------------------------------------------------------ */

export type Video = {
  id: string;
  src: string;
  poster: string;
  title: string;
  client: string;
  /** The project page this video belongs to. */
  project: string;
  category: string;
  /** Made with AI image, video or voice tools. */
  ai: boolean;
  /** Seconds. */
  duration: number;
  width: number;
  height: number;
  description: string;
  tools: string[];
};

const EURO_LINK_TOOLS = ['Kling', 'Nano Banana', 'ElevenLabs'];

export const videos: Video[] = [
  {
    id: 'eurolink-product',
    src: '/videos/eurolink-reel-1.mp4',
    poster: '/images/projects/eurolink-reel-1.webp',
    title: 'LVTOPSUN G4 product reel',
    client: 'Euro Link Industrial',
    project: 'euro-link-industrial',
    category: 'Product advertisement',
    ai: true,
    duration: 32.6,
    width: 720,
    height: 1280,
    description:
      'The G4 home battery in a premium UK home, with its real specs (16.07 kWh, 10.24 kW, IP65) and a trade call to action. The battery is the manufacturer’s own render, so every label stays accurate.',
    tools: EURO_LINK_TOOLS,
  },
  {
    id: 'eurolink-business',
    src: '/videos/eurolink-reel-2.mp4',
    poster: '/images/projects/eurolink-reel-2.webp',
    title: 'Power That Means Business',
    client: 'Euro Link Industrial',
    project: 'euro-link-industrial',
    category: 'Commercial & brand',
    ai: true,
    duration: 37.9,
    width: 720,
    height: 1280,
    description: 'A trade-focused advert built around the product and its key numbers, with voice-over and captions.',
    tools: EURO_LINK_TOOLS,
  },
  {
    id: 'eurolink-explainer',
    src: '/videos/eurolink-reel-3.mp4',
    poster: '/images/projects/eurolink-reel-3.webp',
    title: 'Did You Know: energy vs power',
    client: 'Euro Link Industrial',
    project: 'euro-link-industrial',
    category: 'Motion graphics explainer',
    ai: true,
    duration: 28,
    width: 720,
    height: 1280,
    description: 'A short explainer on the difference between energy (kWh) and power (kW), told with animated graphics.',
    tools: EURO_LINK_TOOLS,
  },
  {
    id: 'rion-planning',
    src: '/videos/rion-reel-planning.mp4',
    poster: '/videos/rion-reel-planning.webp',
    title: 'Easier planning',
    client: 'RION Events',
    project: 'rion-events',
    category: 'Short-form social',
    ai: false,
    duration: 25.8,
    width: 720,
    height: 1280,
    description:
      'A 26-second reel cut from the team’s behind-the-scenes footage, pairing each line of the brief with the shot that shows it, and ending on the brand line.',
    tools: [],
  },
  {
    id: 'rion-assembly',
    src: '/videos/rion-reel-entrance.mp4',
    poster: '/videos/rion-reel-entrance.webp',
    title: 'Barangay Assembly Day setup',
    client: 'RION Events',
    project: 'rion-events',
    category: 'Event recap',
    ai: false,
    duration: 30,
    width: 720,
    height: 1280,
    description: 'An event recap reel of the setup for a Barangay Assembly Day.',
    tools: [],
  },
  {
    id: 'rion-teachers',
    src: '/videos/rion-reel-teachers.mp4',
    poster: '/videos/rion-reel-teachers.webp',
    title: 'Teachers’ Day celebration',
    client: 'RION Events',
    project: 'rion-events',
    category: 'Event recap',
    ai: false,
    duration: 29.8,
    width: 1024,
    height: 1280,
    description: 'An event recap reel of a Teachers’ Day celebration.',
    tools: [],
  },
];

export const videoGroups = [
  {
    title: 'AI product films',
    note: 'Scenes made with AI image and video tools, voice-over with AI voice, and motion graphics.',
    videos: videos.filter((v) => v.ai),
  },
  {
    title: 'Short-form social edits',
    note: 'Edited from the client’s own event footage for Instagram and Facebook.',
    videos: videos.filter((v) => !v.ai),
  },
];

export const videosFor = (projectSlug: string) => videos.filter((v) => v.project === projectSlug);

export const formatDuration = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

/* ------------------------------------------------------------------ */
/* Automation and AI, as shipped                                         */
/* ------------------------------------------------------------------ */

/** Problems solved with automation, drawn from the experience entries and delivery updates. Clients stay anonymous. */
export const automations = [
  {
    title: 'Ad changes, flagged within minutes',
    before: 'A paused or switched-off campaign was often noticed about a week later.',
    after:
      'The command center watches Meta and Google and alerts the team within minutes, plus payment-failure monitoring across Stripe, Meta and Google.',
    stack: 'Meta and Google Ads APIs, scheduled jobs, alerts',
  },
  {
    title: 'Ads reporting without the spreadsheet',
    before: 'Spend and results lived in four ad platforms and the CRM.',
    after:
      'One report across Google, Meta, Apple Maps and Microsoft Advertising, with leads, appointments and revenue pulled read-only from the CRM, and a monthly PDF.',
    stack: 'Cloudflare Workers, D1, ad platform APIs, CRM API',
  },
  {
    title: 'Client activity that logs itself',
    before: 'Emails and meetings with clients had to be recorded by hand.',
    after:
      'Gmail and calendar sync fill each client’s activity log, credited to the team member involved, and skip newsletters that match no client.',
    stack: 'Gmail API, Google Calendar, service account',
  },
  {
    title: 'Leads straight into the CRM',
    before: 'Website enquiries had to be copied into the CRM.',
    after:
      'Every client site sends its form to GoHighLevel through a webhook, with SMS consent, lead attribution and Cloudflare Turnstile spam protection.',
    stack: 'Next.js, serverless functions, GoHighLevel webhooks',
  },
  {
    title: 'A recruiting funnel that follows up',
    before: 'Applicants who skipped the video step were chased manually, and approvals created duplicate cards.',
    after:
      'Applications land in the CRM pipeline, reminders go out daily until the video arrives, and approving or rejecting moves the same card.',
    stack: 'GoHighLevel workflows, webhooks, review dashboard',
  },
  {
    title: 'AI agents on the front line',
    before: 'Facebook and Instagram messages waited for someone to reply.',
    after: 'AI chat agents answer messages, qualify leads and book appointments inside GoHighLevel.',
    stack: 'GoHighLevel AI agents',
  },
];

/** AI tools with evidence in the projects or experience. */
export const aiTools = {
  development: ['Claude Code', 'Claude API'],
  creative: ['Kling', 'Nano Banana', 'ElevenLabs'],
};

/** The creative brief behind a video project, in the words of its project entry. */
export const videoBriefs: Record<string, { label: string; text: string }[]> = {
  'euro-link-industrial': [
    {
      label: 'Creative concept',
      text: 'Three short reels that sell the LVTOPSUN G4 home battery: a spec-led product reel, a trade-focused advert and an energy-versus-power explainer.',
    },
    {
      label: 'Visual direction',
      text: 'The battery stays on screen in a premium UK home setting. It is the manufacturer’s own render, so every label and port is accurate; the scenes around it are AI-made.',
    },
    { label: 'Script & shot plan', text: 'I planned the shots and wrote the scripts before producing any scenes.' },
    { label: 'AI tools', text: 'Kling for video, Nano Banana for images and ElevenLabs for the voice-over.' },
    { label: 'Editing', text: 'Voice-over, on-screen captions, motion graphics and both brands’ logos, cut to 28–38 seconds each.' },
    { label: 'Intended use', text: 'Euro Link Industrial’s social media, as 9:16 reels.' },
  ],
};

/** Notes in the "Client Websites" project that aren't a single site (no screenshot), e.g. work across other sites. */
export function clientSiteNotes(projects: Project[]): string[] {
  const collection = projects.find((p) => p.slug === 'client-websites');
  return (collection?.features ?? []).filter((_, i) => !collection?.featureImages?.[i]);
}

/* ------------------------------------------------------------------ */
/* Field sales app: screens from the app's own demo mode (made-up team).  */
/* ------------------------------------------------------------------ */

/** The steps of a rep's day, each with the screen that shows it. */
export const appSteps = [
  {
    title: 'The day at a glance',
    text: 'Today opens on the next stop and how far away it is, the day’s appointments and follow-ups, and where the rep stands on the team.',
    screen: '/images/projects/app-today.webp',
  },
  {
    title: 'Leads from the map',
    text: 'Tap a property to see its address and street photo and save it as a lead. Pins cluster, the route is drawn, and live location keeps the rep oriented.',
    screen: '/images/projects/app-map.webp',
  },
  {
    title: 'What happened at the door',
    text: 'Big targets with colour, icon and label, so they read in sunlight. No Answer, about two thirds of knocks, finishes in two taps.',
    screen: '/images/projects/app-visit-outcome.webp',
  },
  {
    title: 'Details, then the next door',
    text: 'Contact details, quick notes, dictation and photos, then the follow-up. Everything saves on the phone first and syncs when there’s signal.',
    screen: '/images/projects/app-visit-details.webp',
  },
  {
    title: 'Pipeline from New to Won',
    text: 'Every stage with its count and value, laid out as a stacked funnel that works on a phone instead of a kanban board that doesn’t.',
    screen: '/images/projects/app-pipeline.webp',
  },
  {
    title: 'Standings and honours',
    text: 'Points, the team board and the day’s honours by day, week or month, so everyone can see who is leading.',
    screen: '/images/projects/app-standings.webp',
  },
];

/** Projects whose feature rows show phone screens in an iPhone frame instead of a wide picture. */
export const phoneFeatures: Record<string, string[]> = {
  'euro-link-shopify': ['', '', '', '/images/projects/shop-m-specs.webp'],
  'kintab-car-wash': ['/images/projects/kintab-m-services.webp'],
  'field-sales-app': [
    '/images/projects/app-standings.webp',
    '/images/projects/app-map.webp',
    '/images/projects/app-visit-outcome.webp',
    '/images/projects/app-pipeline.webp',
  ],
};
