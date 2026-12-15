/**
 * The Services page content. Proof links point at projects in the portfolio
 * (opened as case studies) or at work described in text.
 */
export interface Service {
  id: string;
  title: string;
  pitch: string;
  includes: string[];
  tools: string[];
  /** Slugs of portfolio projects shown as proof (the first four are shown). */
  projects?: string[];
  /** Short label for the overview card. */
  short: string;
}

export const services: Service[] = [
  {
    id: 'design',
    title: 'Brand & social design',
    short: 'Carousels, statics, menus and campaign assets that stay on brand.',
    pitch: 'Social posts and print pieces that stop the scroll and stay on brand.',
    includes: [
      'Instagram carousels, stories and single-post statics',
      'Menus, posters and print layouts',
      'Campaign assets for launches, promos and events',
    ],
    tools: ['Figma', 'Adobe Photoshop', 'Canva'],
    projects: ['trey-social-media', 'kata-consulting', 'rion-events', 'trey-coffee-menu'],
  },
  {
    id: 'social',
    title: 'Social media management',
    short: 'Your accounts planned, posted, answered and reported on each month.',
    pitch: 'Your accounts, planned, posted and looked after, so you stay visible without the daily effort.',
    includes: [
      'Content plans and monthly calendars built around your goals',
      'Designing, writing captions for and scheduling posts, stories and reels',
      'Replying to comments and messages in your brand’s voice',
      'Monthly reports on reach and engagement, with what to try next',
    ],
    tools: ['Canva', 'Adobe Photoshop', 'Figma', 'CapCut', 'Meta Business Suite', 'ClickUp'],
  },
  {
    id: 'websites',
    title: 'Websites & web apps',
    short: 'Custom sites and full-stack apps, designed and built from scratch.',
    pitch: 'Fast, responsive sites and apps, designed in Figma and built in code.',
    includes: [
      'Landing pages and marketing websites',
      'Full-stack web apps with sign-in, dashboards and databases',
      'Responsive, accessible builds that are ready for search',
    ],
    tools: ['Figma', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Cloudflare'],
    projects: ['client-websites', 'oasis-hookah-bar', 'sinag', 'courtmate', 'seeklab-crm', 'church-insurance-website', 'ics-alumni'],
  },
  {
    id: 'automation',
    title: 'Automation',
    short: 'Lead capture, follow-ups and bookings that run on their own.',
    pitch: 'Let the repetitive work run itself, so nothing slips through.',
    includes: [
      'Form → database → inbox workflows',
      'Booking confirmations, notifications and calendar reminders',
      'Scheduled jobs and connections between the tools you already use',
      'GoHighLevel (GHL): funnels and websites, CRM pipelines, and automated workflows for follow-ups and bookings',
    ],
    tools: ['GoHighLevel', 'Cloudflare Workers', 'Node.js', 'Supabase', 'Resend', 'Google Calendar API', 'GitHub Actions'],
  },
  {
    id: 'reels',
    title: 'Reels & short video',
    short: 'Event edits and AI-assisted product reels with voice-over and captions.',
    pitch: 'Short, polished reels that show the real thing.',
    includes: [
      'Instagram and TikTok reels for brands',
      'Event highlights and behind-the-scenes edits',
      'Product promo reels with AI-made scenes and a voice-over',
      'On-brand captions and text overlays',
    ],
    tools: ['CapCut', 'Kling', 'Nano Banana', 'ElevenLabs'],
  },
];

/** Automation work, described rather than shown. Client names are left out. */
export const automations = [
  {
    title: 'Website leads straight into the CRM',
    body: 'Every quote form on a client site sends the lead to GoHighLevel, creates the contact with its source and starts the follow-up workflow, tested end to end before launch.',
    steps: ['Form', 'Webhook', 'Contact', 'Follow-up'],
  },
  {
    title: 'A recruiting funnel without duplicates',
    body: 'Approving a candidate moves the same card into the interview pipeline, books the interview and sends reminders, with a safeguard so a retry never creates a second card.',
    steps: ['Apply', 'Review', 'Interview', 'Reminders'],
  },
  {
    title: 'AI chat agents that book appointments',
    body: 'Facebook and Instagram messages are answered right away: the agent asks the qualifying questions and books a consultation into the right calendar.',
    steps: ['Message', 'Qualify', 'Book'],
  },
  {
    title: 'This portfolio’s contact form',
    body: 'Every message is checked for spam, saved to a database and emailed to me, and a daily job keeps the database awake.',
    steps: ['Form', 'Validate', 'Database', 'Email'],
  },
];

/** What a month of social media management looks like. */
export const socialFlow = [
  ['Plan', 'A monthly calendar built around your goals and the dates that matter to you.'],
  ['Create', 'Posts, stories and reels designed on brand, with the captions written for you.'],
  ['Schedule', 'Everything queued in Meta Business Suite, so it goes out on time.'],
  ['Engage', 'Comments and messages answered in your brand’s voice.'],
  ['Report', 'A monthly look at reach and engagement, with what to try next.'],
] as const;

export const reels = [
  {
    src: '/videos/rion-reel-entrance.mp4',
    poster: '/videos/rion-reel-entrance.webp',
    width: 720,
    height: 1280,
    label: 'RION Events: Barangay Assembly Day setup',
  },
  {
    src: '/videos/rion-reel-teachers.mp4',
    poster: '/videos/rion-reel-teachers.webp',
    width: 1024,
    height: 1280,
    label: 'RION Events: Teachers’ Day celebration',
  },
  {
    src: '/videos/eurolink-reel-1.mp4',
    poster: '/images/projects/eurolink-reel-1.webp',
    width: 720,
    height: 1280,
    label: 'Euro Link Industrial: LVTOPSUN G4 product reel',
  },
  {
    src: '/videos/eurolink-reel-2.mp4',
    poster: '/images/projects/eurolink-reel-2.webp',
    width: 720,
    height: 1280,
    label: 'Euro Link Industrial: Power That Means Business',
  },
  {
    src: '/videos/eurolink-reel-3.mp4',
    poster: '/images/projects/eurolink-reel-3.webp',
    width: 720,
    height: 1280,
    label: 'Euro Link Industrial: Did You Know, energy vs power',
  },
];
