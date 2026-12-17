import { MaskText } from '@/components/site/MaskText';
import { technologies } from '@/lib/content/technologies';

/**
 * What I'm hired for, grouped the way roles are posted. Every item is backed
 * by a project or an experience entry on this site; nothing here is aspirational.
 */
const CAPABILITIES: { title: string; line: string; items: string[] }[] = [
  {
    title: 'AI features & internal tools',
    line: 'AI built on a team’s real data, with a person reviewing the output and every figure traceable to its source.',
    items: [
      'Claude API features',
      'AI drafts with human review',
      'AI on CRM and ads data',
      'Internal platforms and dashboards',
      'Source-labelled reporting',
      'RAG and prompt engineering',
    ],
  },
  {
    title: 'AI-first software development',
    line: 'I build with Claude Code and keep the engineering discipline: typed code, tests, reviews and acceptance audits before release.',
    items: [
      'Claude Code',
      'Full-stack TypeScript',
      'Code review and debugging',
      'Testing with Vitest',
      'Git and GitHub',
      'Cloudflare and Vercel deploys',
    ],
  },
  {
    title: 'Automation & integrations',
    line: 'Workflows that move data between the tools a team already uses, and tell people when something needs them.',
    items: [
      'REST APIs and webhooks',
      'GoHighLevel workflows',
      'CRM integrations',
      'Gmail and calendar sync',
      'Automated reporting',
      'Real-time alerts',
      'AI chat agents',
      'Claude API',
    ],
  },
  {
    title: 'CRM & operations systems',
    line: 'Internal tools for running an agency: clients, money, onboarding and the pipeline in one place.',
    items: [
      'Custom CRM',
      'Operations dashboards',
      'Account management',
      'Receivables and rebilling',
      'Onboarding tracking',
      'Leads and referrals',
    ],
  },
  {
    title: 'Web & app development',
    line: 'Responsive websites and applications from the first layout to launch, fast and findable.',
    items: [
      'Next.js and React',
      'Node.js and Python',
      'Supabase and SQL',
      'Cloudflare Workers and D1',
      'Expo and React Native',
      'Technical SEO and performance',
    ],
  },
  {
    title: 'Shopify, DTC & tech operations',
    line: 'Online stores and the operations behind them: the storefront, the funnel that brings customers in, and the CRM that follows up.',
    items: [
      'Shopify store builds',
      'Liquid theme customisation',
      'Collections and navigation',
      'Seasonal collections and offers',
      'Lead funnels into GoHighLevel',
      'Custom sales CRM',
      'Product films for social',
    ],
  },
  {
    title: 'UI/UX & product design',
    line: 'Interfaces designed with the build in mind, so what’s in Figma is what ships.',
    items: ['Figma', 'Prototyping', 'Dashboard design', 'Responsive design', 'Accessibility', 'Design to code'],
  },
  {
    title: 'AI creative production',
    line: 'Video and visuals for brands, made with AI tools and finished by hand.',
    items: [
      'AI video (Kling)',
      'AI imagery (Nano Banana)',
      'AI voice-over (ElevenLabs)',
      'Short-form video editing',
      'Motion graphics',
      'Social media design',
      'Photoshop and scripting',
    ],
  },
];

const TOOLKIT: { title: string; from: string[]; extra?: string[] }[] = [
  { title: 'Frontend', from: ['Frontend', 'Mobile'] },
  { title: 'Backend & data', from: ['Backend', 'Data'] },
  { title: 'Design', from: ['Design and Experience'] },
  { title: 'Automation & AI', from: ['Marketing and Testing'], extra: ['Claude Code', 'Claude API', 'Kling', 'Nano Banana', 'ElevenLabs'] },
  { title: 'Infrastructure', from: ['Deployment and Tools'] },
];

/** Section 08: capabilities first, then the toolkit behind them. */
export function Expertise() {
  const toolkit = TOOLKIT.map((g) => ({
    title: g.title,
    items: [...technologies.filter((t) => g.from.includes(t.category)).map((t) => t.name), ...(g.extra ?? [])],
  }));

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section-y border-t border-line">
      <div className="container-wide">
        <p data-reveal="fade" className="text-eyebrow m-0">
          Expertise
        </p>
        <MaskText id="expertise-title" lines={['One person,', 'the *whole build.*']} className="m-0 mt-4 text-headline" delay={1} />

        <ol className="m-0 mt-[clamp(48px,7vw,96px)] grid list-none gap-x-[clamp(32px,5vw,80px)] p-0 lg:grid-cols-2">
          {CAPABILITIES.map((c, i) => (
            <li key={c.title} className="border-t border-line py-[clamp(28px,3.4vw,44px)]" data-reveal style={{ ['--i' as string]: i % 2 }}>
              <div className="flex items-baseline gap-4">
                <span className="w-7 shrink-0 text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="m-0 text-[clamp(21px,2vw,26px)] leading-tight font-semibold tracking-[-0.025em] text-ink">{c.title}</h3>
                  <p className="m-0 mt-3 max-w-[52ch] text-[17px] leading-relaxed text-body">{c.line}</p>
                  <ul className="m-0 mt-5 flex list-none flex-wrap gap-x-2 gap-y-2 p-0">
                    {c.items.map((item) => (
                      <li key={item} className="rounded-full border border-line px-3 py-1 text-[13px] text-body">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-[clamp(64px,8vw,112px)]">
          <h3 data-reveal="fade" className="m-0 text-[15px] font-semibold text-muted">
            Toolkit
          </h3>
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-5">
            {toolkit.map((g, i) => (
              <div key={g.title} data-reveal style={{ ['--i' as string]: i }}>
                <h4 className="m-0 border-t border-ink pt-4 text-[15px] font-semibold tracking-[-0.01em] text-ink">{g.title}</h4>
                <ul className="m-0 mt-4 grid list-none gap-2 p-0 text-[15px] text-body">
                  {g.items.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
