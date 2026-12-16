import Link from 'next/link';
import { Media } from '@/components/site/Media';
import { MaskText } from '@/components/site/MaskText';
import type { Project } from '@/types/content';

const num = (i: number) => String(i + 1).padStart(2, '0');
const meta = (p: Project) => [p.tag, p.year].filter(Boolean).join(' · ');

/**
 * Selected work, presented three ways so it reads like a sequence of launches
 * rather than a wall of cards: large showcases, a two-column set, and an index.
 */
export function Work({ projects }: { projects: Project[] }) {
  const featured = projects.slice(0, 3);
  const grid = projects.slice(3, 9);
  const index = projects.slice(9);

  return (
    <section id="work" aria-labelledby="work-title" className="section-y border-t border-line">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal="fade" className="text-eyebrow m-0">
              Selected work
            </p>
            <MaskText id="work-title" lines={['Things I’ve designed', 'and built.']} className="m-0 mt-4 text-headline" delay={1} />
          </div>
          <p data-reveal="fade" className="m-0 max-w-[36ch] text-[15px] text-muted md:text-right" style={{ ['--i' as string]: 3 }}>
            {projects.length} projects across platforms, client websites, apps and brand design.
          </p>
        </div>

        {/* Showcases */}
        <div className="mt-[clamp(56px,8vw,112px)] grid gap-[clamp(72px,10vw,144px)]">
          {featured.map((p, i) =>
            i === 0 ? <Showcase key={p.slug} project={p} index={i} /> : <Feature key={p.slug} project={p} index={i} flip={i % 2 === 0} />,
          )}
        </div>

        {/* Two-column set */}
        {grid.length ? (
          <div className="mt-[clamp(88px,12vw,168px)] grid gap-x-[clamp(24px,3vw,48px)] gap-y-[clamp(56px,7vw,96px)] md:grid-cols-2">
            {grid.map((p, i) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="group block" data-reveal style={{ ['--i' as string]: i % 2 }}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius)] bg-panel">
                  {p.thumbnailUrl ? (
                    <Media
                      src={p.thumbnailUrl}
                      alt=""
                      sizes="(max-width: 768px) 92vw, 46vw"
                      className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03]"
                    />
                  ) : null}
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="m-0 text-[21px] font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent-ink">
                    {p.name}
                  </h3>
                  <span className="shrink-0 text-[13px] text-muted tabular-nums">{num(i + 3)}</span>
                </div>
                <p className="m-0 mt-1 text-[15px] text-muted">{meta(p)}</p>
                <p className="m-0 mt-3 line-clamp-2 max-w-[52ch] text-[15px] leading-relaxed text-body">{p.description}</p>
              </Link>
            ))}
          </div>
        ) : null}

        {/* Index of the rest */}
        {index.length ? (
          <div className="mt-[clamp(88px,12vw,168px)]">
            <h3 data-reveal="fade" className="text-eyebrow m-0">
              More projects
            </h3>
            <ul className="m-0 mt-6 list-none border-t border-line p-0">
              {index.map((p, i) => (
                <li key={p.slug} data-reveal="fade" style={{ ['--i' as string]: Math.min(i, 6) }}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group grid grid-cols-[40px_minmax(0,1fr)_auto] items-baseline gap-4 border-b border-line py-5 transition-colors duration-300 hover:bg-panel/60 sm:grid-cols-[56px_minmax(0,1.3fr)_minmax(0,1fr)_72px_24px] sm:px-2"
                  >
                    <span className="text-[13px] text-muted tabular-nums">{num(i + 9)}</span>
                    <span className="text-[19px] font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent-ink">
                      {p.name}
                    </span>
                    <span className="hidden text-[15px] text-muted sm:block">{p.tag}</span>
                    <span className="hidden text-[15px] text-muted tabular-nums sm:block">{p.year}</span>
                    <span aria-hidden="true" className="arrow text-muted group-hover:text-accent-ink">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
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
            <div className="parallax-media absolute inset-0">
              <Media
                src={p.thumbnailUrl}
                alt=""
                priority
                sizes="(max-width: 1440px) 94vw, 1440px"
                className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.02]"
              />
            </div>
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
        <div
          data-reveal="image"
          className={`relative aspect-[16/11] overflow-hidden rounded-[var(--radius-lg)] bg-panel md:col-span-7 ${flip ? 'md:order-2' : ''}`}
        >
          {p.thumbnailUrl ? (
            <Media
              src={p.thumbnailUrl}
              alt=""
              sizes="(max-width: 768px) 94vw, 58vw"
              className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03]"
            />
          ) : null}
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
