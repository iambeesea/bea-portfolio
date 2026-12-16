/** Static site configuration: identity, links and SEO defaults. */
export const site = {
  name: 'Beatrice Capule',
  shortName: 'Beatrice',
  title: 'Beatrice Capule — Software Developer & Digital Designer',
  description:
    'Portfolio of Beatrice Capule, a Computer Science graduate turning curiosity into meaningful digital experiences across software development, full-stack engineering and digital design.',
  jobTitle: 'Software Development Lead',
  email: 'beaxcapule@gmail.com',
  linkedin: 'https://www.linkedin.com/in/beacapule/',
  github: 'https://github.com/iambeesea',
  resume: '/resume/Beatrice-Capule-Resume.pdf',
  calendly: 'https://calendly.com/beaxcapule/30min',
  location: 'Philippines',
  themeColor: '#FFFFFF',
  /** Public address of the site; set NEXT_PUBLIC_SITE_URL in production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
} as const;
