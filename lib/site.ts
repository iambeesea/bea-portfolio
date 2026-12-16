/** Static site configuration: identity, links and SEO defaults. */
export const site = {
  name: 'Beatrice Capule',
  shortName: 'Beatrice',
  title: 'Beatrice Capule — Software Developer, AI Automation & Digital Creative',
  description:
    'Beatrice Capule is an AI-first full-stack developer and digital creative in the Philippines: Next.js and TypeScript applications, business automation and CRM systems, client websites, AI video and UI/UX design.',
  jobTitle: 'Software Development Lead',
  email: 'beaxcapule@gmail.com',
  linkedin: 'https://www.linkedin.com/in/beacapule/',
  github: 'https://github.com/iambeesea',
  resume: '/resume/Beatrice-Capule-Resume.pdf',
  calendly: 'https://calendly.com/beaxcapule/30min',
  location: 'Philippines',
  themeColor: '#FFFFFF',
  /**
   * Shown in the hero when set, e.g. 'Open to full-time roles'. Leave empty to
   * make no availability claim.
   */
  availability: 'Open to full-time, contract and freelance work' as string,
  /** Public address of the site; set NEXT_PUBLIC_SITE_URL in production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
} as const;
