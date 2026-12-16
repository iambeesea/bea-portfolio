import Image from 'next/image';
import Link from 'next/link';
import { MaskText } from '@/components/site/MaskText';
import { StatusPill } from '@/components/work/ProjectCard';
import { clientSites } from '@/lib/work';
import type { Project } from '@/types/content';

/**
 * Section 05: every client website in one rail that scrolls sideways with snap
 * points, like a product line-up. The church site and the design-only sites
 * sit with the rest.
 */
export function Websites({ projects }: { projects: Project[] }) {
  const sites = clientSites(projects);
  if (!sites.length) return null;

  return (
    <section id="websites" aria-labelledby="websites-title" className="section-y border-t border-line bg-panel">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal="fade" className="text-eyebrow m-0">
              Client websites
            </p>
            <MaskText
              id="websites-title"
              lines={[`${sites.length} websites,`, 'each made for its brand.']}
              className="m-0 mt-4 text-headline"
              delay={1}
            />
          </div>
          <div data-reveal="fade" className="flex flex-col gap-3 md:items-end" style={{ ['--i' as string]: 2 }}>
            <p className="m-0 max-w-[40ch] text-[15px] text-muted md:text-right">
              Designed and built in Next.js, connected to each client’s CRM. Business names are hidden.
            </p>
            <Link href="/work/websites" className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-accent-ink">
              See every site
              <span aria-hidden="true" className="arrow">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div
        className="rail mt-[clamp(40px,6vw,72px)] snap-x snap-mandatory overflow-x-auto pb-6 [scrollbar-width:thin]"
        role="region"
        aria-label="Client websites, scroll sideways"
        tabIndex={0}
      >
        <ul className="m-0 flex w-max list-none gap-[clamp(14px,1.6vw,24px)] py-0 px-[max(var(--gutter),calc((100vw-var(--container-wide))/2+var(--gutter)))]">
          {sites.map((s, i) => (
            <li
              key={s.key}
              className="w-[min(78vw,400px)] shrink-0 snap-start scroll-ml-[var(--gutter)]"
              data-reveal
              style={{ ['--i' as string]: Math.min(i, 4) }}
            >
              <Link href={s.href ?? '/work/websites'} className="group block">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius)] bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                  {s.image ? (
                    <Image
                      src={s.image}
                      alt={`${s.industry}: website screenshot`}
                      fill
                      sizes="400px"
                      className="object-cover object-top transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.04]"
                    />
                  ) : null}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <StatusPill status={s.status} />
                </div>
                <h3 className="m-0 mt-2 line-clamp-2 text-[17px] leading-snug font-semibold tracking-[-0.015em] text-ink transition-colors duration-300 group-hover:text-accent-ink">
                  {s.industry}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
