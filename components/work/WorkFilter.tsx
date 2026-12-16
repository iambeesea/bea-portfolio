'use client';

import Link from 'next/link';
import { useState } from 'react';
import { flushSync } from 'react-dom';
import { ProjectCard } from '@/components/work/ProjectCard';
import type { CategorySlug } from '@/lib/work';
import type { Project } from '@/types/content';

type Filter = { slug: CategorySlug; label: string; projects: string[] };

/**
 * All work with filters by kind of role. Changing the filter animates the grid
 * with the View Transitions API where the browser has it (cards slide to their
 * new places), and simply swaps the list elsewhere or with reduced motion.
 */
export function WorkFilter({ projects, filters }: { projects: Project[]; filters: Filter[] }) {
  const [active, setActive] = useState<CategorySlug | 'all'>('all');

  const choose = (next: CategorySlug | 'all') => {
    if (next === active) return;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (doc.startViewTransition && !reduce) doc.startViewTransition(() => flushSync(() => setActive(next)));
    else setActive(next);
  };

  const current = filters.find((f) => f.slug === active);
  const shown = current ? current.projects.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => !!p) : projects;

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          role="toolbar"
          aria-label="Filter work"
          className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]"
        >
          <div className="flex w-max gap-2">
            <button type="button" className="chip" aria-pressed={active === 'all'} onClick={() => choose('all')}>
              All work
            </button>
            {filters.map((f) => (
              <button key={f.slug} type="button" className="chip" aria-pressed={active === f.slug} onClick={() => choose(f.slug)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <p className="m-0 text-[13px] text-muted" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'project' : 'projects'}
          {current ? (
            <>
              {' · '}
              <Link href={`/work/${current.slug}`} className="link-underline text-accent-ink">
                Open as a page to share
              </Link>
            </>
          ) : null}
        </p>
      </div>

      <ul className="m-0 mt-[clamp(32px,4vw,56px)] grid list-none gap-x-[clamp(16px,2.4vw,32px)] gap-y-[clamp(48px,6vw,80px)] p-0 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.slug} style={{ viewTransitionName: `card-${p.slug}` }}>
            <ProjectCard project={p} i={i} priority={i === 0} />
          </li>
        ))}
      </ul>
    </>
  );
}
