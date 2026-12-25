'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MaskText } from '@/components/site/MaskText';
import { PhoneMockup } from '@/components/site/PhoneMockup';
import { appSteps } from '@/lib/work';

/**
 * The field sales app, told the way it is used: a sticky iPhone on one side,
 * and each step of a rep's day on the other. As a step reaches the middle of
 * the screen, the phone cross-fades to that screen. On phones the steps become
 * a row of iPhones to swipe through. Scrolling is never taken over.
 */
export function AppSpotlight() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    steps.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const screens = appSteps.map((s) => ({ src: s.screen, alt: `Field sales app: ${s.title}` }));

  return (
    <section id="app" aria-labelledby="app-title" className="section-y app-spotlight overflow-x-clip">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal="fade" className="text-eyebrow m-0">
              Mobile app · Field sales
            </p>
            <MaskText
              id="app-title"
              lines={['Built for the phone,', 'one *door* at a time.']}
              className="m-0 mt-4 text-headline"
              delay={1}
            />
          </div>
          <p
            data-reveal="fade"
            className="m-0 max-w-[42ch] text-[17px] leading-relaxed text-body md:text-right"
            style={{ ['--i' as string]: 2 }}
          >
            An app for a door-to-door sales team, made for a rep standing outside a house, one-handed, in sunlight, on one bar of signal.
          </p>
        </div>

        {/* Desktop: steps scroll past a sticky phone. */}
        <div className="mt-[clamp(48px,7vw,96px)] hidden gap-[clamp(40px,6vw,112px)] lg:grid lg:grid-cols-12">
          <ol className="m-0 list-none p-0 lg:col-span-6">
            {appSteps.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => {
                  steps.current[i] = el;
                }}
                data-step={i}
                className={`app-step flex min-h-[72vh] flex-col justify-center ${active === i ? 'is-active' : ''}`}
              >
                <p className="m-0 text-[13px] text-muted tabular-nums">
                  {String(i + 1).padStart(2, '0')} / {String(appSteps.length).padStart(2, '0')}
                </p>
                <h3 className="m-0 mt-3 text-[clamp(28px,3vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">{s.title}</h3>
                <p className="m-0 mt-4 max-w-[44ch] text-[19px] leading-relaxed text-body">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="lg:col-span-6">
            <div className="sticky top-[calc(50vh-min(360px,40vh))] flex justify-center">
              <div className="app-stage relative">
                <div aria-hidden="true" className="app-glow" />
                <PhoneMockup screens={screens} active={active} className="w-[min(340px,34vh)]" />
              </div>
            </div>
          </div>
        </div>

        {/* Phones and tablets: a row of iPhones to swipe. */}
        <ul className="rail -mx-[var(--gutter)] mt-12 flex snap-x snap-mandatory list-none gap-6 overflow-x-auto overflow-y-hidden px-[var(--gutter)] pb-6 lg:hidden">
          {appSteps.map((s, i) => (
            <li
              key={s.title}
              className="w-[min(72vw,300px)] shrink-0 snap-center"
              data-reveal
              style={{ ['--i' as string]: Math.min(i, 3) }}
            >
              <PhoneMockup screens={[screens[i]]} className="w-full" sizes="72vw" />
              <h3 className="m-0 mt-5 text-[19px] font-semibold tracking-[-0.02em] text-ink">{s.title}</h3>
              <p className="m-0 mt-2 text-[15px] leading-relaxed text-body">{s.text}</p>
            </li>
          ))}
        </ul>

        <div data-reveal="fade" className="mt-10 flex flex-wrap gap-3 lg:mt-4">
          <Link href="/work/field-sales-app" className="btn btn-primary group">
            See the app
            <span aria-hidden="true" className="arrow">
              →
            </span>
          </Link>
          <Link href="/work/applications" className="btn btn-ghost">
            More software
          </Link>
        </div>
      </div>
    </section>
  );
}
