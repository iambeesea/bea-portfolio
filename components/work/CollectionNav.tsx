import Link from 'next/link';
import { categories, type CategorySlug } from '@/lib/work';

/** Links between the collections, with the current one marked. Each is a page of its own, so it can be shared. */
export function CollectionNav({ current }: { current?: CategorySlug }) {
  return (
    <nav aria-label="Work collections" className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]">
      <ul className="m-0 flex w-max list-none gap-2 p-0">
        <li>
          <Link href="/work" aria-current={!current ? 'page' : undefined} className="chip">
            All work
          </Link>
        </li>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/work/${c.slug}`} aria-current={current === c.slug ? 'page' : undefined} className="chip">
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
