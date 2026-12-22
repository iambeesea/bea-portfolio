import Image from 'next/image';
import Link from 'next/link';
import { AboutSplit } from '@/components/home/AboutSplit';
import { LocalTime } from '@/components/home/LocalTime';
import { MaskText } from '@/components/site/MaskText';
import type { Experience } from '@/types/content';

type Props = { work: Experience[]; leadership: Experience[]; education: Experience[] };

const VERBS = [
  {
    title: 'Build',
    line: 'Full-stack web apps, dashboards and internal tools in TypeScript, React and Next.js.',
    link: 'See the applications',
    href: '/work/applications',
    image: '/images/projects/cc-cover.webp',
  },
  {
    title: 'Automate',
    line: 'Workflows that connect CRMs, APIs and AI agents.',
    link: 'See the automations',
    href: '/work/automation',
    image: '/images/projects/crm-cover.webp',
  },
  {
    title: 'Design',
    line: 'Websites designed and shipped from the first layout to launch, and brand content for social and print.',
    link: 'See the design work',
    href: '/work/design',
    image: '/images/projects/trey-social-cover.webp',
  },
  {
    title: 'Produce',
    line: 'AI video and brand visuals, from product films to short reels.',
    link: 'Watch the films',
    href: '/work/ai-videos',
    image: '/images/projects/eurolink-reel-1.webp',
  },
];

/** A personal profile: a portrait with two sides, what I do for a team, and where I am right now. */
export function About({ work, leadership, education }: Props) {
  const [lead, design] = work;
  const degree = education.find((e) => /computer science/i.test(e.role)) ?? education[0];

  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-panel">
      <div className="container-wide">
        <p data-reveal="fade" className="text-eyebrow m-0">
          About
        </p>
        <MaskText
          id="about-title"
          lines={['A developer who *designs,*', 'and a designer who *builds.*']}
          className="m-0 mt-4 text-headline"
          delay={1}
        />

        <div className="mt-[clamp(40px,5vw,72px)] grid gap-[clamp(40px,5vw,80px)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+32px)]">
              <AboutSplit />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <div className="grid max-w-[60ch] gap-5">
              <p data-reveal className="m-0 text-lede text-ink">
                I’m a Computer Science graduate who loves turning curiosity into meaningful digital experiences. I care about how a product
                feels to use as much as how it works underneath, and I enjoy owning both.
              </p>
              {lead ? (
                <p data-reveal className="m-0 text-[17px] leading-relaxed text-body" style={{ ['--i' as string]: 1 }}>
                  Most recently I was the {lead.role.toLowerCase()} at a {lead.company.toLowerCase()}, where I built its command center,
                  client websites, CRM automations and AI chat agents
                  {design ? `. I also designed brand and social content as a ${design.role.toLowerCase()} at ${design.company}` : ''}. I
                  work fast with AI tools like Claude Code, and I still review, test and stand behind everything I ship.
                </p>
              ) : null}
            </div>

            <div data-reveal="fade">
              <p className="m-0 mb-4 text-[15px] font-semibold text-muted">What I can do for your team</p>
              {VERBS.map((v, i) => (
                <details key={v.title} name="about-verbs" open={i === 0} className="verb">
                  <summary>
                    <h3 className="m-0 text-title">{v.title}</h3>
                    <span aria-hidden="true" className="verb-plus" />
                  </summary>
                  <div className="grid gap-5 pb-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,220px)] sm:items-start sm:gap-8">
                    <div>
                      <p className="m-0 max-w-[44ch] text-[17px] leading-relaxed text-body">{v.line}</p>
                      <Link
                        href={v.href}
                        className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-accent-ink"
                      >
                        {v.link}
                        <span aria-hidden="true" className="arrow">
                          →
                        </span>
                      </Link>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius)] bg-line max-sm:order-first">
                      <Image src={v.image} alt="" fill sizes="(max-width: 640px) 92vw, 220px" className="object-cover" />
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[clamp(40px,5vw,72px)] grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div data-reveal className="md:max-lg:col-span-2">
            <LocalTime />
          </div>
          {degree ? (
            <div data-reveal style={{ ['--i' as string]: 1 }}>
              <Tile title="Education">
                <p className="m-0 text-title text-ink">{degree.role}</p>
                <p className="m-0 mt-3 text-[15px] leading-snug text-muted">
                  {degree.company}, {degree.dates.replace(/^Batch\s*/i, '')}
                </p>
              </Tile>
            </div>
          ) : null}
          {leadership.length ? (
            <div data-reveal style={{ ['--i' as string]: 2 }}>
              <Tile title="Outside work, I lead">
                <ul className="m-0 grid list-none gap-4 p-0">
                  {leadership.map((l) => (
                    <li key={l.role} className="border-t border-line pt-4">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{l.role}</span>
                        <span className="shrink-0 text-[13px] text-muted tabular-nums">{l.dates}</span>
                      </span>
                      <span className="mt-1 block text-[15px] leading-snug text-muted">{l.company}</span>
                    </li>
                  ))}
                </ul>
              </Tile>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function Tile({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col justify-between gap-8 md:min-h-[280px] rounded-[var(--radius-lg)] bg-white p-[clamp(22px,2.2vw,32px)]">
      <h3 className="m-0 text-[15px] font-semibold text-muted">{title}</h3>
      <div>{children}</div>
    </div>
  );
}
