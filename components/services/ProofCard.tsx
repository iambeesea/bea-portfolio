import Link from 'next/link';
import { Media } from '@/components/site/Media';
import type { Project } from '@/types/content';

/** A portfolio project used as proof for a service; opens its project page. */
export function ProofCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius)] bg-panel">
        {project.thumbnailUrl ? (
          <Media
            src={project.thumbnailUrl}
            alt=""
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 320px"
            className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : null}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-semibold tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-accent-ink">
          {project.name}
        </span>
        <span className="shrink-0 text-[13px] text-muted">{project.tag}</span>
      </div>
    </Link>
  );
}
