import Image from 'next/image';
import Link from 'next/link';
import { StatusPill } from '@/components/work/ProjectCard';
import type { ClientSite } from '@/lib/work';

/**
 * Every client website in one grid, the church site and the design-only
 * sites included. Client names stay hidden; each card says what the business
 * does, what was built, and whether it has launched.
 */
export function ClientSites({ sites, limit }: { sites: ClientSite[]; limit?: number }) {
  const shown = limit ? sites.slice(0, limit) : sites;
  return (
    <ul className="m-0 grid list-none gap-x-[clamp(16px,2.4vw,32px)] gap-y-[clamp(40px,5vw,64px)] p-0 sm:grid-cols-2 xl:grid-cols-3">
      {shown.map((s, i) => (
        <li key={s.key} data-reveal style={{ ['--i' as string]: i % 3 }}>
          <Link href={s.href ?? '/work/websites'} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius)] bg-panel">
              {s.image ? (
                <Image
                  src={s.image}
                  alt={`${s.industry}: website screenshot`}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 30vw"
                  className="object-cover object-top transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03]"
                />
              ) : null}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <StatusPill status={s.status} />
              {s.role ? <span className="text-[12px] text-muted">{s.role}</span> : null}
            </div>
            <h3 className="m-0 mt-2 text-[19px] leading-snug font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent-ink">
              {s.industry}
            </h3>
            <p className="m-0 mt-2 line-clamp-3 text-[15px] leading-relaxed text-body">{s.summary}</p>
            {s.stack ? <p className="m-0 mt-3 text-[13px] text-muted">{s.stack}</p> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
