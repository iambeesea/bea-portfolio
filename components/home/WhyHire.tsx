'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const LENGTH = 27.5;
/** Where each part of the film starts, in seconds. */
const CHAPTERS = [
  { label: 'Websites', at: 7.6 },
  { label: 'Systems', at: 10.45 },
  { label: 'Apps', at: 13.2 },
  { label: 'Automation', at: 15.95 },
  { label: 'Design', at: 18.85 },
  { label: 'Films', at: 21.6 },
  { label: 'You?', at: 24.15 },
];
const chapterAt = (t: number) => CHAPTERS.findLastIndex((c) => t >= c.at - 0.05);

/**
 * A 27-second motion-graphics film that answers "why hire me?" with real work.
 * It has a wide cut and a tall one for phones, downloads only when it is near
 * the screen, plays muted (it has no sound) while it is in view, and can be
 * paused or jumped through. With reduced motion or data saving on, it waits for
 * the play button.
 */
export function WhyHire() {
  const ref = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const chips = useRef<HTMLDivElement>(null);
  /** Set once someone pauses, so scrolling back doesn't start it again. */
  const held = useRef(false);
  const [live, setLive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [chapter, setChapter] = useState(-1);

  const load = useCallback(() => {
    const video = ref.current;
    if (!video) return;
    const src = window.matchMedia('(min-width: 768px)').matches ? '/videos/why-hire-me-wide.mp4' : '/videos/why-hire-me-tall.mp4';
    if (video.getAttribute('src') === src) return;
    const at = video.currentTime;
    video.src = src;
    if (at) video.currentTime = at;
  }, []);

  const play = useCallback(
    (from?: number) => {
      const video = ref.current;
      if (!video) return;
      load();
      held.current = false;
      if (from !== undefined) video.currentTime = from;
      video.play().catch(() => {});
    },
    [load],
  );

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    held.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!saving;

    const near = new IntersectionObserver(([e]) => e.isIntersecting && !held.current && load(), { rootMargin: '300px 0px' });
    const inView = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) video.pause();
        else if (!held.current) play();
      },
      { threshold: 0.35 },
    );
    near.observe(video);
    inView.observe(video);

    // The "Why hire me?" button in the introduction starts the film from the top.
    const onLink = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href="#why"]')) play(0);
    };
    document.addEventListener('click', onLink);

    // Switch cut when a tablet is turned or a window crosses the breakpoint.
    const wide = window.matchMedia('(min-width: 768px)');
    const onShape = () => {
      if (!video.getAttribute('src')) return;
      const going = !video.paused;
      load();
      if (going) video.play().catch(() => {});
    };
    wide.addEventListener('change', onShape);

    let frame = 0;
    const tick = () => {
      if (!video.paused) {
        bar.current?.style.setProperty('transform', `scaleX(${Math.min(1, video.currentTime / LENGTH)})`);
        setChapter(chapterAt(video.currentTime));
      }
      frame = requestAnimationFrame(tick);
    };
    const onPlay = () => {
      setPlaying(true);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    const onPause = () => {
      setPlaying(false);
      cancelAnimationFrame(frame);
    };
    const onLive = () => setLive(true);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('playing', onLive);

    return () => {
      near.disconnect();
      inView.disconnect();
      document.removeEventListener('click', onLink);
      wide.removeEventListener('change', onShape);
      cancelAnimationFrame(frame);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('playing', onLive);
    };
  }, [load, play]);

  // On phones the buttons scroll sideways: keep the current one in view.
  useEffect(() => {
    const row = chips.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const chip = row.children[Math.max(chapter, 0)].getBoundingClientRect();
    const box = row.getBoundingClientRect();
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollTo({ left: row.scrollLeft + chip.left - box.left - (box.width - chip.width) / 2, behavior: smooth ? 'smooth' : 'auto' });
  }, [chapter]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) play();
    else {
      held.current = true;
      video.pause();
    }
  };

  return (
    <section id="why" aria-labelledby="why-title" className="container-wide scroll-mt-4 pb-[clamp(72px,9vw,128px)]">
      {/* On short laptop screens the film shrinks so all of it, with its controls, fits below the menu. */}
      <div className="mx-auto md:max-w-[max(640px,calc((100svh-180px)*16/9))]">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pb-5">
          <h2 id="why-title" className="m-0 text-[clamp(22px,2.2vw,30px)] leading-tight font-semibold tracking-[-0.03em] text-ink">
            Why hire me?
          </h2>
          <div
            ref={chips}
            role="group"
            aria-label="Parts of the film"
            className="flex gap-2 max-md:-mx-[var(--gutter)] max-md:w-screen max-md:overflow-x-auto max-md:px-[var(--gutter)] max-md:[scrollbar-width:none]"
          >
            {CHAPTERS.map((c, i) => (
              <button key={c.label} type="button" className="chip" aria-pressed={chapter === i} onClick={() => play(c.at)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="why-film relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-white shadow-[0_30px_90px_rgba(20,30,60,0.14)] ring-1 ring-black/8 md:aspect-video">
          <picture>
            <source media="(min-width: 768px)" srcSet="/videos/why-hire-me-wide.webp" />
            <img src="/videos/why-hire-me-tall.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </picture>
          <video
            ref={ref}
            muted
            loop
            playsInline
            preload="none"
            aria-label="Why hire me: a 27-second film without sound"
            aria-describedby="why-text"
            onClick={toggle}
            className={`absolute inset-0 size-full cursor-pointer object-cover ${live ? '' : 'opacity-0'}`}
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? 'Pause the film' : 'Play the film'}
            className="absolute bottom-4 left-4 grid size-12 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/75 md:bottom-6 md:left-6"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
              {playing ? <path d="M4 2.5h3.4v13H4zM10.6 2.5H14v13h-3.4z" /> : <path d="M4.5 2.2v13.6L15.6 9z" />}
            </svg>
          </button>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-black/10">
            <span ref={bar} className="block h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
          </span>
        </div>
      </div>

      <p id="why-text" className="sr-only">
        Messages arrive one after another: we need a website, a CRM, a mobile app, follow-ups that send themselves, and posts and videos.
        Sounds like five hires. Or one. Then real work: 16 websites built for real businesses; CRMs, dashboards and internal tools; apps
        with bookings, maps and live data; AI agents that reply, qualify and book; social posts, menus and brochures; and films made with
        AI. It ends with a question: so, what are we building?
      </p>
    </section>
  );
}
