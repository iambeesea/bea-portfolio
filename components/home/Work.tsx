import Link from 'next/link';
import { ViewTransition } from 'react';
import { TiltMedia } from '@/components/site/TiltMedia';
import { Media } from '@/components/site/Media';
import { MaskText } from '@/components/site/MaskText';
import { FEATURED, categoriesOf } from '@/lib/work';
import type { Project } from '@/types/content';

const num = (i: number) => String(i + 1).padStart(2, '0');
const meta = (p: Project) => [categoriesOf(p.slug)[0]?.label ?? p.tag, p.year].filter(Boolean).join(' · ');

/**
 * Featured work: one lead project per discipline (systems, AI video, websites,
 * CRM), presented as a sequence of launches rather than a wall of cards.
 * Everything else is one click away on /work.
 */
export function Work({ projects }: { projects: Project[] }) {
  const featured = FEATURED.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => Boolean(p));
  const lead = featured.length ? featured : projects.slice(0, 4);

  return (
    <section id="work" aria-labelledby="work-title" className="section-y border-t border-line">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal="fade" className="text-eyebrow m-0">
              Featured work
            </p>
            <MaskText
              id="work-title"
              lines={['Systems, films and sites,', 'built end to end.']}
              className="m-0 mt-4 text-headline"
              delay={1}
            />
          </div>
          <div data-reveal="fade" className="flex flex-col gap-3 md:items-end" style={{ ['--i' as string]: 3 }}>
            <p className="m-0 max-w-[36ch] text-[15px] text-muted md:text-right">
              {projects.length} projects across software, automation, AI video, websites and design.
            </p>
            <Link href="/work" className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-accent-ink">
              See all work
              <span aria-hidden="true" className="arrow">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-[clamp(56px,8vw,112px)] grid gap-[clamp(72px,10vw,144px)]">
          {lead.map((p, i) =>
            i === 0 ? <Showcase key={p.slug} project={p} index={i} /> : <Feature key={p.slug} project={p} index={i} flip={i % 2 === 0} />,
          )}
        </div>
      </div>
    </section>
  );
}

/** The lead project: a wide stage with the picture moving gently as it scrolls. */
function Showcase({ project: p, index }: { project: Project; index: number }) {
  return (
    <article>
      <Link href={`/work/${p.slug}`} className="group block">
        <div
          data-reveal="image"
          className="scale-in relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-panel sm:aspect-[16/9]"
        >
          {p.thumbnailUrl ? (
            <ViewTransition name={`cover-${p.slug}`}>
              <div className="parallax-media absolute inset-0">
                <Media
                  src={p.thumbnailUrl}
                  alt=""
                  priority
                  sizes="(max-width: 1440px) 94vw, 1440px"
                  className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.02]"
                />
              </div>
            </ViewTransition>
          ) : null}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-5" data-reveal>
            <p className="m-0 text-[13px] text-muted tabular-nums">
              {num(index)} · {meta(p)}
            </p>
            <h3 className="m-0 mt-2 text-title text-ink transition-colors duration-300 group-hover:text-accent-ink">{p.name}</h3>
          </div>
          <div className="md:col-span-7" data-reveal style={{ ['--i' as string]: 1 }}>
            <p className="m-0 text-lede text-body">{p.description}</p>
            <ProjectFacts project={p} />
          </div>
        </div>
      </Link>
    </article>
  );
}

/** A featured project in an alternating picture-and-text row. */
function Feature({ project: p, index, flip }: { project: Project; index: number; flip: boolean }) {
  return (
    <article>
      <Link href={`/work/${p.slug}`} className="group grid items-center gap-8 md:grid-cols-12 md:gap-12">
        <div data-reveal="image" className={`md:col-span-7 ${flip ? 'md:order-2' : ''}`}>
          <TiltMedia className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-lg)] bg-panel">
            {p.thumbnailUrl ? (
              <ViewTransition name={`cover-${p.slug}`}>
                <Media
                  src={p.thumbnailUrl}
                  alt=""
                  sizes="(max-width: 768px) 94vw, 58vw"
                  className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03]"
                />
              </ViewTransition>
            ) : null}
          </TiltMedia>
        </div>
        <div className={`md:col-span-5 ${flip ? 'md:order-1' : ''}`} data-reveal style={{ ['--i' as string]: 1 }}>
          <p className="m-0 text-[13px] text-muted tabular-nums">
            {num(index)} · {meta(p)}
          </p>
          <h3 className="m-0 mt-2 text-title text-ink transition-colors duration-300 group-hover:text-accent-ink">{p.name}</h3>
          <p className="m-0 mt-4 text-[17px] leading-relaxed text-body">{p.description}</p>
          <ProjectFacts project={p} />
        </div>
      </Link>
    </article>
  );
}

function ProjectFacts({ project: p }: { project: Project }) {
  return (
    <>
      <dl className="m-0 mt-6 grid gap-3 text-[14px]">
        {p.role ? (
          <div className="flex gap-4">
            <dt className="w-16 shrink-0 text-muted">Role</dt>
            <dd className="m-0 text-ink">{p.role}</dd>
          </div>
        ) : null}
        {p.stack.length ? (
          <div className="flex gap-4">
            <dt className="w-16 shrink-0 text-muted">Stack</dt>
            <dd className="m-0 text-body">{p.stack.slice(0, 6).join(', ')}</dd>
          </div>
        ) : null}
      </dl>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent-ink">
        View project
        <span aria-hidden="true" className="arrow">
          →
        </span>
      </span>
    </>
  );
}
