'use client';

import { useEffect, useState } from 'react';

type Section = { id: string; label: string; text: string };

/**
 * A project's story with a sticky outline beside it on large screens: the
 * section being read is marked with a bar, and a click jumps to any section.
 * Text keeps full contrast throughout; only the marker and weight change.
 */
export function StoryOutline({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="grid gap-[clamp(40px,6vw,72px)] lg:grid-cols-12">
      <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
        <ol className="story-outline sticky top-[calc(var(--nav-h)+48px)] m-0 list-none p-0">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? 'true' : undefined}
                className={`story-link flex min-h-10 items-center gap-3 text-[15px] transition-colors duration-300 ${
                  active === s.id ? 'font-semibold text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span className="w-6 text-[12px] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                {s.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="grid gap-[clamp(40px,6vw,72px)] lg:col-span-9">
        {sections.map((s) => (
          <div key={s.id} id={s.id} className="scroll-mt-[calc(var(--nav-h)+48px)] grid gap-4 md:grid-cols-12" data-reveal="blur">
            <h2 className="m-0 text-[15px] font-semibold text-muted md:col-span-3 lg:col-span-12 lg:text-[13px]">{s.label}</h2>
            <p className="m-0 text-[clamp(19px,1.6vw,23px)] leading-[1.5] tracking-[-0.015em] text-ink md:col-span-9 lg:col-span-12">
              {s.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
