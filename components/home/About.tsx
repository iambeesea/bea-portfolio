import Image from 'next/image';
import { MaskText } from '@/components/site/MaskText';
import type { Experience } from '@/types/content';

type Props = { work: Experience[]; leadership: Experience[]; education: Experience[] };

/** A personal profile: portrait, a few paragraphs, and the facts that frame them. */
export function About({ work, leadership, education }: Props) {
  const [lead, design] = work;
  const degree = education.find((e) => /computer science/i.test(e.role)) ?? education[0];

  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-panel">
      <div className="container-wide grid gap-[clamp(40px,6vw,96px)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div
            data-reveal="image"
            className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-line lg:sticky lg:top-[calc(var(--nav-h)+40px)]"
          >
            <Image
              src="/images/bea-grad.jpg"
              alt="Beatrice Capule in her University of the Philippines graduation toga"
              fill
              sizes="(max-width: 1024px) 92vw, 40vw"
              className="object-cover object-[50%_22%]"
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-4">
          <p data-reveal="fade" className="text-eyebrow m-0">
            About
          </p>
          <MaskText
            id="about-title"
            lines={['A developer who designs,', 'and a designer who builds.']}
            className="m-0 mt-4 text-headline"
            delay={1}
          />

          <div className="mt-10 grid max-w-[60ch] gap-6 text-[19px] leading-[1.6] text-body">
            <p data-reveal className="m-0" style={{ ['--i' as string]: 1 }}>
              I’m a Computer Science graduate who loves turning curiosity into meaningful digital experiences. I care about how a product
              feels to use as much as how it works underneath, and I enjoy owning both.
            </p>
            {lead ? (
              <p data-reveal className="m-0" style={{ ['--i' as string]: 2 }}>
                Most recently I was the {lead.role.toLowerCase()} at a {lead.company.toLowerCase()}, where I built its command center,
                client websites, CRM automations and AI chat agents with AI-assisted development
                {design ? `. I also designed brand and social content as a ${design.role.toLowerCase()} at ${design.company}` : ''}.
              </p>
            ) : null}
            <p data-reveal className="m-0 text-ink" style={{ ['--i' as string]: 3 }}>
              What I can do for your team: build full-stack web apps, dashboards and internal tools in TypeScript, React and Next.js;
              automate workflows and connect CRMs, APIs and AI agents; design and ship websites from the first layout to launch; and produce
              AI video and brand visuals. I work fast with AI tools like Claude Code, and I still review, test and stand behind everything I
              ship.
            </p>
            {leadership.length ? (
              <p data-reveal className="m-0" style={{ ['--i' as string]: 4 }}>
                Outside of work I’ve led in my community, as Sangguniang Kabataan Chairperson for Barangay Bulihan and as President of the
                Rotaract Club of Malolos Capital, running youth programs and service projects with the people behind them.
              </p>
            ) : null}
          </div>

          <dl className="m-0 mt-14 grid gap-x-10 gap-y-8 border-t border-line2/70 pt-10 sm:grid-cols-2">
            {degree ? (
              <Fact label="Education" i={1}>
                {degree.role}
                <br />
                <span className="text-muted">
                  {degree.company}, {degree.dates.replace(/^Batch\s*/i, '')}
                </span>
              </Fact>
            ) : null}
            <Fact label="Practice" i={2}>
              Software development, AI automation, AI video and digital design
            </Fact>
            <Fact label="Based in" i={3}>
              The Philippines, experienced working remotely with a US team
            </Fact>
            <Fact label="Leadership" i={4}>
              {leadership.map((l) => (
                <span key={l.role} className="block">
                  {l.role} <span className="text-muted">· {l.dates}</span>
                </span>
              ))}
            </Fact>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Fact({ label, children, i }: { label: string; children: React.ReactNode; i: number }) {
  return (
    <div data-reveal="fade" style={{ ['--i' as string]: i }}>
      <dt className="text-[13px] font-semibold text-muted">{label}</dt>
      <dd className="m-0 mt-2 text-[17px] leading-snug text-ink">{children}</dd>
    </div>
  );
}
