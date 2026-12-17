import Link from 'next/link';
import { ViewTransition } from 'react';
import { TiltMedia } from '@/components/site/TiltMedia';
import { Media } from '@/components/site/Media';
import { STATUS_NOTE, statusOf, type Status } from '@/lib/work';
import type { Project } from '@/types/content';

export function StatusPill({ status, dark = false }: { status?: Status; dark?: boolean }) {
  if (!status) return null;
  const live = status === 'Live' || status === 'In use';
  return (
    <span
      title={STATUS_NOTE[status]}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium ${
        dark ? 'bg-white/10 text-white/85' : 'bg-panel text-body'
      }`}
    >
      <span aria-hidden="true" className={`size-1.5 rounded-full ${live ? 'bg-[#30d158]' : dark ? 'bg-white/45' : 'bg-[#86868b]'}`} />
      {status}
    </span>
  );
}

/**
 * The standard project card for collections: picture, what it is, my part,
 * the tools, and its status. Short enough to scan.
 */
export function ProjectCard({
  project: p,
  i = 0,
  sizes,
  priority = false,
}: {
  project: Project;
  i?: number;
  sizes?: string;
  /** The first card on a page, likely on screen when it opens. */
  priority?: boolean;
}) {
  return (
    <Link href={`/work/${p.slug}`} className="group block" data-reveal="card" style={{ ['--i' as string]: i % 3 }}>
      <TiltMedia className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius)] bg-panel">
        {p.thumbnailUrl ? (
          <ViewTransition name={`cover-${p.slug}`}>
            <Media
              src={p.thumbnailUrl}
              alt=""
              priority={priority}
              sizes={sizes ?? '(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 30vw'}
              className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03]"
            />
          </ViewTransition>
        ) : null}
      </TiltMedia>
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="m-0 text-[13px] text-muted">{[p.tag, p.year].filter(Boolean).join(' · ')}</p>
        <StatusPill status={statusOf(p.slug)} />
      </div>
      <h3 className="m-0 mt-2 text-[21px] font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent-ink">
        {p.name}
      </h3>
      <p className="m-0 mt-2 line-clamp-3 max-w-[52ch] text-[15px] leading-relaxed text-body">{p.description}</p>
      <dl className="m-0 mt-4 grid gap-1.5 text-[13px]">
        {p.role ? (
          <div className="flex gap-3">
            <dt className="w-12 shrink-0 text-muted">Role</dt>
            <dd className="m-0 text-ink">{p.role}</dd>
          </div>
        ) : null}
        {p.stack.length ? (
          <div className="flex gap-3">
            <dt className="w-12 shrink-0 text-muted">Tools</dt>
            <dd className="m-0 text-body">{p.stack.slice(0, 5).join(', ')}</dd>
          </div>
        ) : null}
      </dl>
    </Link>
  );
}
