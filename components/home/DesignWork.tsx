import Link from 'next/link';
import { Media } from '@/components/site/Media';
import { TiltMedia } from '@/components/site/TiltMedia';
import { MaskText } from '@/components/site/MaskText';
import { FEATURED, projectsIn } from '@/lib/work';
import type { Project } from '@/types/content';

/** Section 07: UI/UX, social and brand design, as an editorial mosaic. */
export function DesignWork({ projects }: { projects: Project[] }) {
  const items = projectsIn('design', projects)
    .filter((p) => !FEATURED.includes(p.slug))
    .slice(0, 5);
  if (!items.length) return null;

  return (
    <section id="design" aria-labelledby="design-title" className="section-y border-t border-line">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal="fade" className="text-eyebrow m-0">
              Design & branding
            </p>
            <MaskText
              id="design-title"
              lines={['Made to the brand,', 'down to the *pixel.*']}
              className="m-0 mt-4 text-headline"
              delay={1}
            />
          </div>
          <Link
            data-reveal="fade"
            href="/work/design"
            className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-accent-ink"
            style={{ ['--i' as string]: 2 }}
          >
            See design work
            <span aria-hidden="true" className="arrow">
              →
            </span>
          </Link>
        </div>

        <ul className="m-0 mt-[clamp(48px,7vw,88px)] grid list-none gap-x-[clamp(16px,2.4vw,32px)] gap-y-[clamp(40px,5vw,64px)] p-0 md:grid-cols-6">
          {items.map((p, i) => (
            <li key={p.slug} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'} data-reveal style={{ ['--i' as string]: i % 3 }}>
              <Link href={`/work/${p.slug}`} className="group block">
                <TiltMedia
                  className={`relative overflow-hidden rounded-[var(--radius)] bg-panel ${i < 2 ? 'aspect-[4/3]' : 'aspect-square'}`}
                >
                  {p.thumbnailUrl ? (
                    <Media
                      src={p.thumbnailUrl}
                      alt=""
                      sizes={i < 2 ? '(max-width: 768px) 92vw, 46vw' : '(max-width: 768px) 92vw, 30vw'}
                      className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.04]"
                    />
                  ) : null}
                </TiltMedia>
                <p className="m-0 mt-4 text-[13px] text-muted">{p.tag}</p>
                <h3 className="m-0 mt-1 text-[19px] font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent-ink">
                  {p.name}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
