'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

/**
 * Each link goes to a page or a home-page section. On the home page, the link
 * is marked while any of its sections is in view; elsewhere, while on its page.
 */
const LINKS = [
  { id: 'top', label: 'Home', href: '/', sections: ['top'] },
  { id: 'work', label: 'Work', href: '/work', sections: ['work', 'systems', 'websites', 'design'] },
  { id: 'studio', label: 'AI Studio', href: '/ai-studio', sections: ['ai-video', 'ai-studio'] },
  { id: 'expertise', label: 'Expertise', href: '/#expertise', sections: ['expertise'] },
  { id: 'about', label: 'About', href: '/#about', sections: ['about', 'experience'] },
  { id: 'contact', label: 'Contact', href: '/#contact', sections: ['contact'] },
] as const;

type LinkId = (typeof LINKS)[number]['id'];
const SECTION_IDS = LINKS.flatMap((l) => l.sections as readonly string[]);
const linkForSection = (section: string): LinkId => LINKS.find((l) => (l.sections as readonly string[]).includes(section))?.id ?? 'top';

/**
 * Sticky top navigation. Transparent at the top of the page, then a soft white
 * blur with a hairline once the page scrolls. On the home page it tracks which
 * section is in view; elsewhere the links lead back to the home page sections.
 */
export function SiteNav({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<LinkId>('top');
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  // True while a dark section (marked data-nav-dark) is under the bar.
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section: whichever section crosses the middle band of the viewport.
  useEffect(() => {
    if (!onHome) return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(linkForSection(entry.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-dark]'));
    if (!sections.length) return;
    const under = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) under.add(e.target);
          else under.delete(e.target);
        }
        setOverDark(under.size > 0);
      },
      { rootMargin: '0px 0px -94% 0px' },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // The highlight slides to the current link, and follows it if the layout changes.
  const currentId = LINKS.find((l) =>
    onHome ? active === l.id && l.id !== 'top' : l.href !== '/' && !l.href.startsWith('/#') && pathname.startsWith(l.href),
  )?.id;
  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const place = () => {
      const el = currentId ? ul.querySelector<HTMLElement>(`[data-nav="${currentId}"]`) : null;
      setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : { left: 0, width: 0 });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(ul);
    return () => ro.disconnect();
  }, [currentId]);

  // The mobile menu closes on Escape, and each of its links closes it when chosen.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const href = (l: (typeof LINKS)[number]) =>
    onHome && l.href.startsWith('/#') ? l.href.slice(1) : onHome && l.id === 'top' ? '#top' : l.href;
  const isCurrent = (l: (typeof LINKS)[number]) =>
    onHome ? active === l.id && l.id !== 'top' : l.href !== '/' && !l.href.startsWith('/#') && pathname.startsWith(l.href);
  const solid = scrolled || open || !onHome;
  // On larger screens the bar shrinks into a floating capsule once the page scrolls.
  const floating = scrolled && !open;
  // Dark pages keep a dark bar; light pages a white one.
  const tone = (dark || overDark) && !open ? 'dark' : 'light';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ease-[var(--ease)] md:border-b-0 md:bg-transparent md:backdrop-blur-none ${
        tone === 'dark'
          ? `${scrolled ? 'max-md:border-b max-md:border-white/10 max-md:bg-black/72 max-md:backdrop-blur-xl' : 'border-b border-transparent bg-transparent'} nav-dark`
          : solid
            ? 'max-md:border-b max-md:border-line max-md:bg-white/72 max-md:backdrop-blur-xl max-md:backdrop-saturate-150'
            : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className={`nav-capsule container-wide flex h-[var(--nav-h)] items-center justify-between gap-6 ${floating ? 'is-floating' : ''} ${
          tone === 'dark' ? 'is-dark' : ''
        }`}
      >
        <Link
          href={onHome ? '#top' : '/'}
          className={`text-[17px] font-semibold tracking-[-0.02em] ${tone === 'dark' ? 'text-white' : 'text-ink'}`}
          aria-label={`${site.name}, home`}
        >
          Beatrice Capule
        </Link>

        <ul ref={list} className="relative hidden items-center gap-1 md:flex">
          <li
            aria-hidden="true"
            className={`nav-pill pointer-events-none absolute top-1/2 h-8 -translate-y-1/2 rounded-full ${tone === 'dark' ? 'bg-white/14' : 'bg-black/[0.06]'}`}
            style={{ left: pill.left, width: pill.width, opacity: pill.width ? 1 : 0 }}
          />
          {LINKS.slice(1).map((l, i) => {
            const current = isCurrent(l);
            return (
              <li key={l.id} data-load="fade" style={{ ['--i' as string]: i }}>
                <Link
                  href={href(l)}
                  data-nav={l.id}
                  aria-current={current ? (onHome ? 'true' : 'page') : undefined}
                  className={`relative z-10 inline-flex min-h-11 items-center px-3 text-[13px] tracking-[-0.005em] transition-colors duration-200 ${
                    tone === 'dark'
                      ? current
                        ? 'text-white'
                        : 'text-white/65 hover:text-white'
                      : current
                        ? 'text-ink'
                        : 'text-muted hover:text-ink'
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
          <li data-load="fade" style={{ ['--i' as string]: LINKS.length }}>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={`group ml-2 inline-flex min-h-11 items-center gap-1 px-3 text-[13px] ${tone === 'dark' ? 'text-[#2997ff]' : 'text-accent-ink'}`}
            >
              Résumé
              <span aria-hidden="true" className="arrow arrow-up text-[11px]">
                ↗
              </span>
              <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          </li>
        </ul>

        <button
          ref={menuButton}
          type="button"
          className="-mr-2 grid size-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" className="relative block h-3 w-[18px]">
            <span
              className={`absolute left-0 block h-px w-full ${tone === 'dark' ? 'bg-white' : 'bg-ink'} transition-transform duration-300 ease-[var(--ease)] ${open ? 'top-1.5 rotate-45' : 'top-0.5'}`}
            />
            <span
              className={`absolute left-0 block h-px w-full ${tone === 'dark' ? 'bg-white' : 'bg-ink'} transition-transform duration-300 ease-[var(--ease)] ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-var(--nav-h))] overflow-y-auto bg-white px-[var(--gutter)] pt-6 pb-12 md:hidden"
      >
        <ul className="m-0 list-none p-0">
          {LINKS.map((l, i) => (
            <li key={l.id} className="mobile-item border-b border-line" style={{ animationDelay: `${60 + i * 50}ms` }}>
              <Link
                href={href(l)}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(l) ? 'page' : undefined}
                className="flex min-h-16 items-center text-[28px] font-semibold tracking-[-0.03em] text-ink"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="mobile-item" style={{ animationDelay: `${60 + LINKS.length * 50}ms` }}>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-16 items-center gap-2 text-[28px] font-semibold tracking-[-0.03em] text-accent-ink"
            >
              Résumé <span aria-hidden="true">↗</span>
              <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          </li>
        </ul>
        <style>{`
          @keyframes mobile-item-in { from { opacity: 0; transform: translate3d(0, -8px, 0); } to { opacity: 1; transform: none; } }
          .mobile-item { animation: mobile-item-in 450ms var(--ease) both; }
        `}</style>
      </div>
    </header>
  );
}
