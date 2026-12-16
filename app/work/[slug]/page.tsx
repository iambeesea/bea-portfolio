import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Media } from '@/components/site/Media';
import { MaskText } from '@/components/site/MaskText';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { getPortfolioContent } from '@/lib/content';
import type { Project } from '@/types/content';

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

async function find(slug: string) {
  const { projects } = await getPortfolioContent();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) return null;
  return { project: projects[index], next: projects[(index + 1) % projects.length], index, total: projects.length };
}

export async function generateStaticParams() {
  const { projects } = await getPortfolioContent();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const found = await find(slug);
  if (!found) return {};
  const { project: p } = found;
  return {
    title: p.name,
    description: p.description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: p.name,
      description: p.description,
      url: `/work/${p.slug}`,
      ...(p.thumbnailUrl ? { images: [p.thumbnailUrl] } : {}),
    },
  };
}

const STORY: { key: keyof Project; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'problem', label: 'The problem' },
  { key: 'roleDetail', label: 'My role' },
  { key: 'solution', label: 'The solution' },
  { key: 'process', label: 'Process' },
  { key: 'learnings', label: 'What I learned' },
  { key: 'outcome', label: 'Outcome' },
];

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const found = await find(slug);
  if (!found) notFound();
  const { project: p, next, index, total } = found;

  const story = STORY.filter((s) => typeof p[s.key] === 'string' && (p[s.key] as string).trim());
  const features = p.showFeatures !== false ? (p.features ?? []) : [];
  const facts = [
    { label: 'Role', value: p.role },
    { label: 'Category', value: p.tag },
    { label: 'Year', value: p.year },
    { label: 'For', value: p.org },
  ].filter((f) => f.value);

  return (
    <>
      <SiteNav />
      <main id="top" className="page-in">
        {/* Header */}
        <header className="container-wide pt-[calc(var(--nav-h)+clamp(48px,8vw,112px))]">
          <Link
            href="/#work"
            className="group inline-flex min-h-11 items-center gap-2 text-[15px] text-muted transition-colors hover:text-ink"
          >
            <span aria-hidden="true" className="arrow inline-block rotate-180">
              →
            </span>
            All work
          </Link>
          <p data-load="fade" className="m-0 mt-8 text-[15px] text-muted tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>
          <MaskText as="h1" lines={[p.name]} className="m-0 mt-3 text-display text-ink" delay={1} load />
          <p data-load className="m-0 mt-8 max-w-[44ch] text-lede text-body" style={{ ['--i' as string]: 2 }}>
            {p.description}
          </p>

          <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
            <dl className="m-0 grid grid-cols-2 gap-x-8 gap-y-6 md:col-span-8 md:grid-cols-4">
              {facts.map((f, i) => (
                <div key={f.label} data-reveal="fade" style={{ ['--i' as string]: 3 + i }}>
                  <dt className="text-[13px] font-semibold text-muted">{f.label}</dt>
                  <dd className="m-0 mt-1.5 text-[15px] leading-snug text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div
              data-reveal="fade"
              className="flex flex-wrap items-start gap-3 md:col-span-4 md:justify-end"
              style={{ ['--i' as string]: 7 }}
            >
              {p.liveUrl ? (
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary group">
                  Visit site
                  <span aria-hidden="true" className="arrow arrow-up">
                    ↗
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
              {p.githubUrl ? (
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost group">
                  GitHub
                  <span aria-hidden="true" className="arrow arrow-up">
                    ↗
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>
          {p.stack.length ? (
            <p data-reveal="fade" className="m-0 mt-6 text-[15px] text-muted">
              <span className="font-semibold text-ink">Built with </span>
              {p.stack.join(', ')}
            </p>
          ) : null}
        </header>

        {/* Lead picture */}
        {p.thumbnailUrl ? (
          <div className="container-wide mt-[clamp(48px,7vw,96px)]">
            <div
              data-reveal="image"
              className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-panel sm:aspect-[16/10]"
            >
              <Media src={p.thumbnailUrl} alt={`${p.name}, cover`} priority sizes="(max-width: 1440px) 94vw, 1440px" />
            </div>
          </div>
        ) : null}

        {/* Story */}
        {story.length ? (
          <section aria-label="About the project" className="container-site section-y">
            <div className="grid gap-[clamp(40px,6vw,72px)]">
              {story.map((s) => (
                <div key={s.key} className="grid gap-4 md:grid-cols-12" data-reveal>
                  <h2 className="m-0 text-[15px] font-semibold text-muted md:col-span-4">{s.label}</h2>
                  <p className="m-0 text-[clamp(19px,1.6vw,23px)] leading-[1.5] tracking-[-0.015em] text-ink md:col-span-8">
                    {p[s.key] as string}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Features */}
        {features.length ? (
          <section aria-labelledby="features-title" className="border-t border-line bg-bg section-y">
            <div className="container-wide">
              <p data-reveal="fade" className="text-eyebrow m-0">
                Key features
              </p>
              <MaskText id="features-title" lines={['A closer look.']} className="m-0 mt-4 text-title" delay={1} />
              <div className="mt-[clamp(48px,7vw,96px)] grid gap-[clamp(64px,9vw,128px)]">
                {features.map((text, i) => {
                  const img = p.featureImages?.[i];
                  const flip = i % 2 === 1;
                  return (
                    <div key={i} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                      {img ? (
                        <div
                          data-reveal="image"
                          className={`relative overflow-hidden rounded-[var(--radius-lg)] bg-panel md:col-span-7 ${/\.(mp4|webm)$/i.test(img) ? 'mx-auto aspect-[9/16] w-full max-w-[360px]' : 'aspect-[16/10]'} ${flip ? 'md:order-2' : ''}`}
                        >
                          <Media src={img} alt={`${p.name}: ${text.split(':')[0]}`} sizes="(max-width: 768px) 94vw, 58vw" />
                        </div>
                      ) : null}
                      <div
                        className={img ? `md:col-span-5 ${flip ? 'md:order-1' : ''}` : 'md:col-span-8 md:col-start-5'}
                        data-reveal
                        style={{ ['--i' as string]: 1 }}
                      >
                        <p className="m-0 text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                        <FeatureText text={text} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        ) : null}

        {/* Next project */}
        {next && next.slug !== p.slug ? (
          <section aria-label="Next project" className="bg-panel">
            <Link href={`/work/${next.slug}`} className="group container-wide block py-[clamp(72px,10vw,140px)]">
              <p className="m-0 text-[15px] text-muted">Next project</p>
              <p className="m-0 mt-3 flex items-baseline gap-4 text-headline text-ink transition-colors duration-300 group-hover:text-accent-ink">
                {next.name}
                <span aria-hidden="true" className="arrow text-[0.6em]">
                  →
                </span>
              </p>
              <p className="m-0 mt-3 text-[17px] text-muted">{[next.tag, next.year].filter(Boolean).join(' · ')}</p>
            </Link>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}

/** Feature text often starts with a short title before a colon; set that part as a heading. */
function FeatureText({ text }: { text: string }) {
  const m = text.match(/^([^:]{3,60}):\s+(.*)$/s);
  if (!m) return <p className="m-0 mt-3 text-[clamp(19px,1.6vw,23px)] leading-[1.5] tracking-[-0.015em] text-ink">{text}</p>;
  return (
    <>
      <h3 className="m-0 mt-3 text-[clamp(22px,2vw,28px)] font-semibold tracking-[-0.025em] text-ink">{m[1]}</h3>
      <p className="m-0 mt-3 text-[17px] leading-relaxed text-body">{m[2].charAt(0).toUpperCase() + m[2].slice(1)}</p>
    </>
  );
}
