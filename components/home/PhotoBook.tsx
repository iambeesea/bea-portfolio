'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type TouchEvent } from 'react';

type Print = { file: string; alt: string };
type Page =
  | { kind: 'cover' }
  | { kind: 'contents' }
  | { kind: 'full'; print: Print }
  | { kind: 'chapter'; chapter: number; prints: Print[]; square?: boolean }
  | { kind: 'grid'; caption: string; prints: Print[]; square?: boolean }
  | { kind: 'mount'; caption: string; print: Print; chapter?: number }
  | { kind: 'end' }
  | { kind: 'back' };

/** The chapters, each opening on a left-hand page. Copy follows the project entries. */
const chapters = [
  { slug: 'trey-social-media', name: 'TREY', what: 'Social posts', line: 'A coffee roaster’s posts, in its own green and cream.', page: 3 },
  { slug: 'trey-coffee-menu', name: 'TREY menu', what: 'Print', line: '', page: 7 },
  {
    slug: 'kumon-social-media',
    name: 'Kumon',
    what: 'Carousels',
    line: 'A plant grows as you swipe, from seedling to full bloom.',
    page: 9,
  },
  { slug: 'rion-events', name: 'RION', what: 'Carousels', line: 'Booking an event, explained in four steps.', page: 13 },
  { slug: 'kata-consulting', name: 'KATA', what: 'Posts and print', line: 'Business systems, one simple diagram at a time.', page: 15 },
];

/**
 * Even pages sit on the right and odd ones on the left, as in a printed book:
 * 0 is the front cover and the last page is the back cover, so the count stays even.
 */
const pages: Page[] = [
  { kind: 'cover' },
  { kind: 'contents' },
  { kind: 'full', print: { file: 'trey-latte', alt: 'TREY post: a flat white with a leaf poured in the foam' } },
  {
    kind: 'chapter',
    chapter: 0,
    prints: [
      { file: 'trey-bar', alt: 'TREY post: The bar is open' },
      { file: 'trey-noodles', alt: 'TREY post: tuna aglio olio' },
      { file: 'trey-bangus', alt: 'TREY post: bangus plate' },
      { file: 'trey-rizal', alt: 'TREY post: Rizal Day' },
    ],
  },
  { kind: 'full', print: { file: 'trey-holiday-table', alt: 'TREY post: For the holiday table, whole beans roasted here' } },
  {
    kind: 'grid',
    caption: 'More from the feed',
    prints: [
      { file: 'trey-give-a-bag', alt: 'TREY post: Give a bag, fresh roast sealed by hand' },
      { file: 'trey-cards', alt: 'TREY post: Credit cards now accepted' },
      { file: 'trey-new-year', alt: 'TREY post: Happy New Year' },
      { file: 'trey-find-us', alt: 'TREY post: Find us' },
    ],
  },
  { kind: 'full', print: { file: 'trey-pasko', alt: 'TREY post: Maligayang Pasko, from all of us at TREY' } },
  {
    kind: 'mount',
    caption: 'Drinks and food menus, for print',
    print: { file: 'menu-drinks', alt: 'TREY drinks menu, with numbered sections and prices' },
  },
  { kind: 'mount', caption: '', chapter: 1, print: { file: 'menu-food', alt: 'TREY food menu, with numbered sections and prices' } },
  {
    kind: 'chapter',
    chapter: 2,
    prints: [
      { file: 'kumon-review-1', alt: 'Kumon slide 1: Look how far they’ve come' },
      { file: 'kumon-review-2', alt: 'Kumon slide 2: Notice the small wins' },
      { file: 'kumon-review-3', alt: 'Kumon slide 3: Ask your Instructor' },
      { file: 'kumon-review-4', alt: 'Kumon slide 4: Carry the habit into the new year' },
    ],
  },
  { kind: 'full', print: { file: 'kumon-visitors', alt: 'Kumon slide: Visitors, travel, handaan? Keep the habit going' } },
  {
    kind: 'grid',
    caption: 'Holiday habits, the rest of the carousel',
    prints: [
      { file: 'kumon-holiday-2', alt: 'Kumon slide: Plan around the day' },
      { file: 'kumon-holiday-3', alt: 'Kumon slide: Traveling? Ask your Instructor how to keep practice going' },
      { file: 'kumon-holiday-4', alt: 'Kumon slide: A slower day is okay' },
      { file: 'kumon-holiday-5', alt: 'Kumon slide: Small steps still count' },
    ],
  },
  { kind: 'full', print: { file: 'kumon-christmas', alt: 'Kumon post: Merry Christmas from Kumon Binang' } },
  {
    kind: 'chapter',
    chapter: 3,
    prints: [
      { file: 'rion-step-1', alt: 'RION slide 1: Send your date, location, occasion, guest estimate and priorities' },
      { file: 'rion-step-2', alt: 'RION slide 2: We clarify what you need and recommend the right direction' },
      { file: 'rion-step-3', alt: 'RION slide 3: You receive a clear proposal to review' },
      { file: 'rion-step-4', alt: 'RION slide 4: Once confirmed, we reserve the date and begin planning' },
    ],
  },
  { kind: 'full', print: { file: 'rion-booking', alt: 'RION slide: Booking Rion Events starts with one message' } },
  {
    kind: 'chapter',
    chapter: 4,
    square: true,
    prints: [
      { file: 'kata-system-1', alt: 'KATA slide: How to turn a business problem into a system solution' },
      { file: 'kata-system-2', alt: 'KATA slide: Understand users' },
      { file: 'kata-system-3', alt: 'KATA slide: Map the process' },
      { file: 'kata-system-4', alt: 'KATA slide: From business problem to system solution' },
    ],
  },
  {
    kind: 'mount',
    caption: 'Company brochure, A4',
    print: { file: 'kata-brochure', alt: 'KATA brochure cover: From insight to execution' },
  },
  {
    kind: 'grid',
    caption: 'Five lessons, a carousel',
    square: true,
    prints: [
      { file: 'kata-lessons-1', alt: 'KATA slide: 5 lessons for better technology projects' },
      { file: 'kata-lessons-2', alt: 'KATA slide: Define the problem' },
      { file: 'kata-lessons-3', alt: 'KATA slide: Involve stakeholders' },
      { file: 'kata-lessons-4', alt: 'KATA slide: Better foundations, better projects' },
    ],
  },
  {
    kind: 'grid',
    caption: 'Posts on testing and teamwork',
    square: true,
    prints: [
      { file: 'kata-journey', alt: 'KATA post: Development is only one part of the journey' },
      { file: 'kata-people', alt: 'KATA post: The best technology works with people' },
      { file: 'kata-uat', alt: 'KATA post: Does the system work for its users?' },
      { file: 'kata-testing', alt: 'KATA slide: Bugs aren’t the only thing testing finds' },
    ],
  },
  {
    kind: 'grid',
    caption: 'Holidays, in the brand',
    square: true,
    prints: [
      { file: 'kata-bonifacio', alt: 'KATA post: Bonifacio Day' },
      { file: 'kata-christmas', alt: 'KATA post: Merry Christmas from KATA' },
      { file: 'kata-rizal', alt: 'KATA post: Honoring the legacy of Dr. Jose Rizal' },
      { file: 'kata-new-year', alt: 'KATA post: Hello, 2027' },
    ],
  },
  { kind: 'end' },
  { kind: 'back' },
];

const LAST = pages.length - 1;
/** The two-page spread a page belongs to. 0 is the closed book. */
const spreadOf = (page: number) => Math.ceil(page / 2);
const src = (file: string) => `/images/photobook/${file}.webp`;
/** Below this the book shows one page at a time (the same width as in globals.css). */
const isSingle = () => window.matchMedia('(max-width: 767px)').matches;

/**
 * My design work as a printed photobook. Pages turn with the buttons, the chapter
 * list, a click on either side, the arrow keys or a swipe. Every page is a flat
 * element that rotates around the spine; globals.css decides from the two "turned"
 * attributes whether that makes a two-page spread or, on phones, a single page.
 */
export function PhotoBook({ slugs }: { slugs: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [page, setPage] = useState(0);
  /** Pictures further in load once someone reaches for the book. */
  const [warm, setWarm] = useState(false);
  const spread = spreadOf(page);

  const go = (to: number) => {
    const next = Math.min(LAST, Math.max(0, to));
    setWarm(true);
    if (next === page) return;
    // The page holding the focus is about to be hidden, so keep the keyboard on the book.
    if (document.activeElement?.closest('.book-page')) root.current?.focus({ preventScroll: true });
    setPage(next);
  };
  const step = (by: 1 | -1) => {
    if (isSingle()) go(page + by);
    else go(Math.max(0, (spread + by) * 2 - 1));
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const to = { ArrowRight: () => step(1), ArrowLeft: () => step(-1), Home: () => go(0), End: () => go(LAST) }[e.key];
    if (!to) return;
    e.preventDefault();
    to();
  };
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest('a, button')) return;
    const box = e.currentTarget.getBoundingClientRect();
    if (page === 0) step(1);
    else if (page === LAST) step(-1);
    else step(e.clientX > box.left + box.width / 2 ? 1 : -1);
  };
  const onTouchStart = (e: TouchEvent) => {
    touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const from = touch.current;
    touch.current = null;
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from.x;
    const dy = e.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    step(dx < 0 ? 1 : -1);
  };

  const current = chapters.findLastIndex((c) => spread >= spreadOf(c.page));
  const chapter = spread > spreadOf(LAST - 2) ? -1 : current;
  const wide = page === 0 ? 'Front cover' : page === LAST ? 'Back cover' : `${spread * 2 - 1}–${spread * 2} of ${LAST - 1}`;
  const single = page === 0 ? 'Front cover' : page === LAST ? 'Back cover' : `${page} of ${LAST - 1}`;

  return (
    <div
      ref={root}
      className="book"
      role="group"
      aria-roledescription="photobook"
      aria-label="Graphic design photobook"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onPointerEnter={() => setWarm(true)}
      onFocus={() => setWarm(true)}
    >
      <div className="book-controls">
        <button type="button" className="book-turn" aria-label="Previous page" aria-disabled={page === 0} onClick={() => step(-1)}>
          <span aria-hidden="true">←</span>
        </button>
        <div className="book-chapters">
          {chapters.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              className="chip"
              aria-current={i === chapter ? 'page' : undefined}
              onClick={() => go(c.page)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <p className="book-place" aria-live="polite">
          <span className="book-place-wide">{wide}</span>
          <span className="book-place-single">{single}</span>
        </p>
        <button type="button" className="book-turn" aria-label="Next page" aria-disabled={page === LAST} onClick={() => step(1)}>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="book-stage">
        <div
          className="book-body"
          data-at={page === 0 ? 'start' : page === LAST ? 'end' : 'open'}
          style={{ ['--read' as string]: page / LAST }}
          onClick={onClick}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <span aria-hidden="true" className="book-board book-board-left" />
          <span aria-hidden="true" className="book-board book-board-right" />
          {pages.map((p, i) => {
            const leaf = Math.floor(i / 2);
            const right = i % 2 === 0;
            const style = { ['--under' as string]: pages.length - i, ['--over' as string]: i + 1 } as CSSProperties;
            return (
              <div
                key={i}
                className={`book-page ${right ? 'is-right' : 'is-left'} is-${p.kind}`}
                data-wide={leaf < spread ? 'turned' : 'ahead'}
                data-single={i < page ? 'turned' : 'ahead'}
                data-open-wide={spreadOf(i) === spread || undefined}
                data-open-single={i === page || undefined}
                style={style}
              >
                <PageContent page={p} load={warm || Math.abs(i - page) <= 2} slugs={slugs} go={go} />
                {p.kind !== 'cover' && p.kind !== 'back' ? (
                  <span aria-hidden="true" className="book-folio">
                    {i}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PageContent({ page: p, load, slugs, go }: { page: Page; load: boolean; slugs: string[]; go: (page: number) => void }) {
  switch (p.kind) {
    case 'cover':
      return (
        <>
          <Picture print={{ file: 'trey-new-year', alt: '' }} load sizes="(max-width: 767px) 50vw, 300px" className="book-tipped" />
          <p className="book-cover-title">Graphic design</p>
          <p className="book-cover-sub">Social, menus and print</p>
        </>
      );
    case 'contents':
      return (
        <>
          <p className="book-title">Contents</p>
          <ol className="book-contents">
            {chapters.map((c) => (
              <li key={c.slug}>
                <button type="button" onClick={() => go(c.page)}>
                  <span>{c.name}</span>
                  <span>{c.what}</span>
                  <span>{c.page}</span>
                </button>
              </li>
            ))}
          </ol>
        </>
      );
    case 'full':
      return <Picture print={p.print} load={load} sizes="(max-width: 767px) 92vw, 560px" className="book-full" />;
    case 'chapter': {
      const c = chapters[p.chapter];
      return (
        <>
          <p className="book-title">{c.name}</p>
          <p className="book-line">{c.line}</p>
          <Prints prints={p.prints} square={p.square} load={load} />
          <ProjectLink chapter={p.chapter} slugs={slugs} />
        </>
      );
    }
    case 'grid':
      return (
        <>
          <Prints prints={p.prints} square={p.square} load={load} large />
          <p className="book-caption">{p.caption}</p>
        </>
      );
    case 'mount':
      return (
        <>
          <Picture print={p.print} load={load} sizes="(max-width: 767px) 74vw, 440px" className="book-print book-print-tall" />
          {p.chapter === undefined ? <p className="book-caption">{p.caption}</p> : <ProjectLink chapter={p.chapter} slugs={slugs} />}
        </>
      );
    case 'end':
      return (
        <>
          <p className="book-title">There’s more on the shelf.</p>
          <Link href="/work/design" className="book-link">
            All design projects <span aria-hidden="true">→</span>
          </Link>
          <button type="button" className="book-link" onClick={() => go(0)}>
            Close the book
          </button>
        </>
      );
    case 'back':
      return null;
  }
}

/** Left out if the project is no longer in the portfolio's content. */
function ProjectLink({ chapter, slugs }: { chapter: number; slugs: string[] }) {
  const c = chapters[chapter];
  if (!slugs.includes(c.slug)) return null;
  return (
    <Link href={`/work/${c.slug}`} className="book-link">
      See the project<span className="sr-only">: {c.name}</span> <span aria-hidden="true">→</span>
    </Link>
  );
}

function Prints({ prints, square, load, large }: { prints: Print[]; square?: boolean; load: boolean; large?: boolean }) {
  return (
    <div className={`book-prints ${square ? 'is-square' : ''} ${large ? 'is-large' : ''}`}>
      {prints.map((print) => (
        <Picture key={print.file} print={print} load={load} sizes="(max-width: 767px) 36vw, 220px" className="book-print" />
      ))}
    </div>
  );
}

function Picture({ print, load, sizes, className }: { print: Print; load: boolean; sizes: string; className: string }) {
  return (
    <span className={`book-picture ${className}`}>
      {load ? <Image src={src(print.file)} alt={print.alt} fill sizes={sizes} draggable={false} /> : null}
    </span>
  );
}
