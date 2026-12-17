import type { Metadata } from 'next';
import Link from 'next/link';
import { ViewTransition } from 'react';
import { PhoneMockup } from '@/components/site/PhoneMockup';
import { notFound } from 'next/navigation';
import { Media } from '@/components/site/Media';
import { MaskText } from '@/components/site/MaskText';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { VideoGallery } from '@/components/video/VideoGallery';
import { CategoryView } from '@/components/work/CategoryView';
import { StoryOutline } from '@/components/work/StoryOutline';
import { StatusPill } from '@/components/work/ProjectCard';
import { getPortfolioContent } from '@/lib/content';
import { categories, categoriesOf, categoryBySlug, phoneFeatures, statusOf, videoBriefs, videosFor } from '@/lib/work';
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
  return [...categories.map((c) => ({ slug: c.slug })), ...projects.map((p) => ({ slug: p.slug }))];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (category) {
    const image = { url: `/og/${category.slug}.jpg`, width: 1200, height: 630, alt: category.seoTitle };
    return {
      title: category.seoTitle,
      description: category.seoDescription,
      alternates: { canonical: `/work/${category.slug}` },
      openGraph: { title: category.seoTitle, description: category.seoDescription, url: `/work/${category.slug}`, images: [image] },
      twitter: { card: 'summary_large_image', title: category.seoTitle, description: category.seoDescription, images: [image] },
    };
  }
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
  { key: 'problem', label: 'Business problem' },
  { key: 'roleDetail', label: 'My responsibilities' },
  { key: 'solution', label: 'Approach' },
  { key: 'process', label: 'Process' },
  { key: 'outcome', label: 'Outcome' },
  { key: 'learnings', label: 'What I learned' },
];

export default async function WorkPage({ params }: Params) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (category) {
    const { projects } = await getPortfolioContent();
    return (
      <>
        <SiteNav dark={category.slug === 'ai-videos'} />
        <main id="top" className="page-in">
          <CategoryView category={category} projects={projects} />
        </main>
        <SiteFooter />
      </>
    );
  }
  return <ProjectPage slug={slug} />;
}

async function ProjectPage({ slug }: { slug: string }) {
  const found = await find(slug);
  if (!found) notFound();
  const { project: p, next, index, total } = found;

  const story = STORY.filter((s) => typeof p[s.key] === 'string' && (p[s.key] as string).trim());
  const films = videosFor(p.slug);
  const brief = videoBriefs[p.slug];
  const isVideo = (src?: string) => !!src && /\.(mp4|webm|mov)$/i.test(src);
  const features = p.showFeatures !== false ? (p.features ?? []) : [];
  const collections = categoriesOf(p.slug);
  const status = statusOf(p.slug);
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
        <header className="hero-exit container-wide pt-[calc(var(--nav-h)+clamp(48px,8vw,112px))]">
          <Link
            href={collections[0] ? `/work/${collections[0].slug}` : '/work'}
            className="group inline-flex min-h-11 items-center gap-2 text-[15px] text-muted transition-colors hover:text-ink"
          >
            <span aria-hidden="true" className="arrow inline-block rotate-180">
              →
            </span>
            {collections[0] ? collections[0].label : 'All work'}
          </Link>
          <div data-load="fade" className="mt-8 flex flex-wrap items-center gap-3">
            <p className="m-0 text-[15px] text-muted tabular-nums">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
            <StatusPill status={status} />
          </div>
          <MaskText as="h1" lines={[p.name]} className="m-0 mt-3 text-display text-ink" delay={1} load words />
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
              <span className="font-semibold text-ink">{films.some((f) => f.ai) ? 'Made with ' : 'Built with '}</span>
              {p.stack.join(', ')}
            </p>
          ) : null}
          {collections.length ? (
            <ul data-reveal="fade" className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0" aria-label="Collections">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link href={`/work/${c.slug}`} className="chip">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        {/* Lead picture */}
        {p.thumbnailUrl ? (
          <div className="container-wide mt-[clamp(48px,7vw,96px)]">
            <div className="cover-expand relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-panel sm:aspect-[16/10]">
              <ViewTransition name={`cover-${p.slug}`}>
                <Media src={p.thumbnailUrl} alt={`${p.name}, cover`} priority sizes="(max-width: 1440px) 94vw, 1440px" />
              </ViewTransition>
            </div>
          </div>
        ) : null}

        {/* Story */}
        {story.length ? (
          <section aria-label="About the project" className="container-wide section-y">
            <StoryOutline sections={story.map((st) => ({ id: `story-${st.key}`, label: st.label, text: p[st.key] as string }))} />
          </section>
        ) : null}

        {/* Videos */}
        {films.length ? (
          <section aria-labelledby="films-title" className="bg-black section-y text-white">
            <div className="container-wide">
              <p data-reveal="fade" className="text-eyebrow m-0 text-white/60">
                {films.some((f) => f.ai) ? 'The films' : 'The reels'}
              </p>
              <MaskText id="films-title" lines={['Press play.']} className="m-0 mt-4 text-title" delay={1} />
              <div className="mt-[clamp(40px,6vw,72px)]">
                <VideoGallery videos={films} dark linkProjects={false} />
              </div>
              {brief ? (
                <dl className="m-0 mt-[clamp(56px,8vw,104px)] grid gap-x-10 gap-y-8 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
                  {brief.map((b, i) => (
                    <div key={b.label} data-reveal="fade" style={{ ['--i' as string]: i % 3 }}>
                      <dt className="text-[13px] font-semibold text-white/55">{b.label}</dt>
                      <dd className="m-0 mt-2 text-[17px] leading-relaxed text-white/90">{b.text}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Features */}
        {features.length ? (
          <section aria-labelledby="features-title" className="overflow-x-clip border-t border-line bg-bg section-y">
            <div className="container-wide">
              <p data-reveal="fade" className="text-eyebrow m-0">
                Key features
              </p>
              <MaskText id="features-title" lines={['A closer look.']} className="m-0 mt-4 text-title" delay={1} />
              <div className="mt-[clamp(48px,7vw,96px)] grid gap-[clamp(64px,9vw,128px)]">
                {features.map((text, i) => {
                  const media = p.featureImages?.[i];
                  const phone = phoneFeatures[p.slug]?.[i];
                  const img = phone || (films.length && isVideo(media)) ? undefined : media;
                  const flip = i % 2 === 1;
                  return (
                    <div key={i} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                      {phone ? (
                        <div
                          data-reveal="phone"
                          className={`app-stage relative flex justify-center md:col-span-7 ${flip ? 'md:order-2' : ''}`}
                        >
                          <div aria-hidden="true" className="app-glow" />
                          <PhoneMockup
                            screens={[{ src: phone, alt: `${p.name}: ${text.split(':')[0]}` }]}
                            className="w-[min(72vw,320px)]"
                            sizes="(max-width: 768px) 72vw, 320px"
                          />
                        </div>
                      ) : null}
                      {img ? (
                        <div
                          data-reveal="swing"
                          style={{ ['--dir' as string]: flip ? -1 : 1 }}
                          className={`relative overflow-hidden rounded-[var(--radius-lg)] bg-panel md:col-span-7 ${isVideo(img) ? 'mx-auto aspect-[9/16] w-full max-w-[360px]' : 'aspect-[16/10]'} ${flip ? 'md:order-2' : ''}`}
                        >
                          <Media src={img} alt={`${p.name}: ${text.split(':')[0]}`} sizes="(max-width: 768px) 94vw, 58vw" />
                        </div>
                      ) : null}
                      <div
                        className={img || phone ? `md:col-span-5 ${flip ? 'md:order-1' : ''}` : 'md:col-span-8 md:col-start-5'}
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
          <section aria-label="Next project" className="next-project overflow-x-clip bg-panel">
            <Link
              href={`/work/${next.slug}`}
              className="group container-wide relative grid items-center gap-8 py-[clamp(72px,10vw,140px)] md:grid-cols-12"
            >
              <div className="relative z-10 md:col-span-7">
                <p className="m-0 text-[15px] text-muted">Next project</p>
                <p className="m-0 mt-3 flex items-baseline gap-4 text-headline text-ink transition-colors duration-300 group-hover:text-accent-ink">
                  {next.name}
                  <span aria-hidden="true" className="arrow text-[0.6em]">
                    →
                  </span>
                </p>
                <p className="m-0 mt-3 text-[17px] text-muted">{[next.tag, next.year].filter(Boolean).join(' · ')}</p>
              </div>
              {next.thumbnailUrl ? (
                <div
                  aria-hidden="true"
                  className="next-peek relative aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] bg-line md:col-span-5"
                >
                  <Media src={next.thumbnailUrl} alt="" sizes="(max-width: 768px) 92vw, 40vw" />
                </div>
              ) : null}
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
