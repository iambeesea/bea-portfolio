'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

export type ReelItem = {
  kind: 'work' | 'leadership' | 'education';
  role: string;
  company: string;
  place: string;
  dates: string;
  summary: string;
  bullets: string[];
  /** Row within its track. */
  lane: number;
  /** The end isn't known, so the clip fades out. */
  open: boolean;
  /** Positions along the timeline, from 0 to 1. */
  left: number;
  width: number;
  cue: number;
  /** Title card text, used when there is nothing to show. */
  line: string;
  shots: { slug: string; name: string; note: string; src: string }[];
};

type Props = { items: ReelItem[]; from: number; years: number };

const TRACKS = [
  { kind: 'work', label: 'Work' },
  { kind: 'leadership', label: 'Leadership' },
  { kind: 'education', label: 'Education' },
] as const;

/** How long each role stays on screen while playing. */
const DWELL = 4200;

/**
 * My career as a film in an editor: every role is a clip on a track, the
 * playhead picks which one is on screen, and play runs from the first to today.
 */
export function CareerReel({ items, from, years }: Props) {
  const last = items.length - 1;
  const [active, setActive] = useState(last);
  const [previous, setPrevious] = useState(last);
  const [shot, setShot] = useState(0);
  const [playing, setPlaying] = useState(false);
  const lanes = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const current = useRef(last);

  const placeHead = useCallback(
    (at: number, live: boolean) => {
      const el = lanes.current;
      if (!el) return;
      const v = Math.min(1, Math.max(0, at));
      el.toggleAttribute('data-live', live);
      el.style.setProperty('--head', String(v));
      if (readout.current) readout.current.textContent = String(from + Math.min(years - 1, Math.floor(v * years)));
    },
    [from, years],
  );

  const show = useCallback((i: number) => {
    if (i === current.current) return;
    setPrevious(current.current);
    current.current = i;
    setActive(i);
    setShot(0);
  }, []);

  const go = (i: number) => {
    const next = Math.min(last, Math.max(0, i));
    setPlaying(false);
    show(next);
    placeHead(items[next].cue, false);
  };

  useEffect(() => {
    if (!playing) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = current.current;
    let began = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / DWELL);
      const here = items[i];
      if (here.shots.length > 1) setShot(Math.min(here.shots.length - 1, Math.floor(t * here.shots.length)));
      if (!calm && i < last) placeHead(here.cue + (items[i + 1].cue - here.cue) * t, true);
      if (t === 1) {
        if (i === last) {
          setPlaying(false);
          return;
        }
        i += 1;
        began = now;
        show(i);
        if (calm) placeHead(items[i].cue, false);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    // Stops by itself once nobody can see it.
    const away = new IntersectionObserver(([e]) => !e.isIntersecting && setPlaying(false));
    if (root.current) away.observe(root.current);
    return () => {
      cancelAnimationFrame(frame);
      away.disconnect();
    };
  }, [playing, items, last, placeHead, show]);

  const toggle = () => {
    if (playing) {
      setPlaying(false);
      placeHead(items[current.current].cue, false);
      return;
    }
    if (current.current === last) {
      show(0);
      placeHead(items[0].cue, false);
    }
    setPlaying(true);
  };

  /** Where along the timeline a pointer is, and the role whose cue is closest. */
  const at = (clientX: number) => {
    const r = lanes.current!.getBoundingClientRect();
    const x = (clientX - r.left) / r.width;
    const near = items.reduce((best, it, i) => (Math.abs(it.cue - x) < Math.abs(items[best].cue - x) ? i : best), 0);
    return { x, near };
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < 6) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setPlaying(false);
    }
    const { x, near } = at(e.clientX);
    placeHead(x, true);
    show(near);
  };

  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved) placeHead(items[current.current].cue, false);
    // A press on a clip is handled by the clip itself.
    else if (!(e.target as HTMLElement).closest('button')) go(at(e.clientX).near);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: last }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const next = Math.min(last, Math.max(0, step));
    go(next);
    tabs.current[next]?.focus();
  };

  const now = items[active];
  const picture = now.shots[Math.min(shot, now.shots.length - 1)];

  return (
    <div ref={root} className="mt-[clamp(32px,4vw,56px)] grid gap-8 lg:grid-cols-12 lg:gap-[clamp(32px,4vw,64px)]">
      <div data-reveal className="reel min-w-0 self-start lg:col-span-7">
        <div className="reel-screen" data-playing={playing || undefined}>
          {items.map((it, i) =>
            // Only the pictures that can be on screen next are loaded.
            Math.abs(i - active) <= 1 || i === previous ? (
              <div key={`${it.role}-${it.company}`} className="reel-scene" data-on={i === active || undefined} aria-hidden={i !== active}>
                {it.shots.length ? (
                  it.shots.map((s, k) => (
                    <div key={s.slug} className="reel-shot" data-on={(i === active ? k === shot : k === 0) || undefined}>
                      <Image
                        src={s.src}
                        alt={k === shot && i === active ? `${s.name}, a project from this role` : ''}
                        fill
                        sizes="(max-width: 1024px) 92vw, 54vw"
                      />
                    </div>
                  ))
                ) : (
                  <p className="reel-title">{it.line}</p>
                )}
              </div>
            ) : null,
          )}
          {picture ? (
            <div className="reel-caption">
              <Link href={`/work/${picture.slug}`} className="group">
                <span className="truncate">{picture.name}</span>{' '}
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </Link>
              {now.shots.length > 1 ? (
                <div className="reel-shots" role="group" aria-label="Pictures from this role">
                  {now.shots.map((s, k) => (
                    <button
                      key={s.slug}
                      type="button"
                      aria-label={`Show ${s.name}`}
                      aria-pressed={k === shot}
                      onClick={() => {
                        if (playing) toggle();
                        setShot(k);
                      }}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="reel-controls">
          <button type="button" aria-label="Previous role" disabled={active === 0} onClick={() => go(active - 1)}>
            <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor" aria-hidden="true">
              <path d="M1 1h2v12H1zM15 1v12L4.5 7z" />
            </svg>
          </button>
          <button type="button" className="reel-play" onClick={toggle}>
            <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
              <path d={playing ? 'M1 1h3.5v12H1zM7.5 1H11v12H7.5z' : 'M1 .5v13L12 7z'} />
            </svg>
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" aria-label="Next role" disabled={active === last} onClick={() => go(active + 1)}>
            <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor" aria-hidden="true">
              <path d="M13 1h2v12h-2zM1 1v12l10.5-6z" />
            </svg>
          </button>
          <span ref={readout} aria-hidden="true" className="reel-year">
            {from + years - 1}
          </span>
        </div>

        <div className="reel-timeline">
          <div className="reel-labels" aria-hidden="true">
            {TRACKS.map((t) => {
              const rows = items.filter((it) => it.kind === t.kind);
              return rows.length ? (
                <span key={t.kind} style={{ ['--rows' as string]: Math.max(...rows.map((r) => r.lane)) + 1 }}>
                  {t.label}
                </span>
              ) : null;
            })}
          </div>
          <div
            ref={lanes}
            className="reel-lanes"
            role="tablist"
            aria-label="Roles, from the first to the latest"
            style={{ ['--head' as string]: items[last].cue, ['--years' as string]: years }}
            onPointerDown={(e) => {
              if (e.button === 0) drag.current = { x: e.clientX, moved: false };
            }}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey}
          >
            <div className="reel-ruler" aria-hidden="true">
              {Array.from({ length: years }, (_, y) => (
                <span key={y}>{from + y}</span>
              ))}
            </div>
            {TRACKS.map((t) => {
              const rows = items.filter((it) => it.kind === t.kind);
              if (!rows.length) return null;
              return (
                <div
                  key={t.kind}
                  role="presentation"
                  className="reel-track"
                  style={{ ['--rows' as string]: Math.max(...rows.map((r) => r.lane)) + 1 }}
                >
                  {rows.map((it) => {
                    const i = items.indexOf(it);
                    return (
                      <button
                        key={`${it.role}-${it.company}`}
                        ref={(el) => {
                          tabs.current[i] = el;
                        }}
                        id={`reel-tab-${i}`}
                        type="button"
                        role="tab"
                        aria-selected={i === active}
                        aria-controls={`reel-note-${i}`}
                        aria-label={`${it.role}, ${it.company}, ${it.dates}`}
                        tabIndex={i === active ? 0 : -1}
                        className="reel-clip"
                        data-kind={it.kind}
                        data-open={it.open || undefined}
                        style={{
                          left: `${it.left * 100}%`,
                          width: `${it.width * 100}%`,
                          ['--lane' as string]: it.lane,
                          ['--i' as string]: i,
                        }}
                        onClick={() => go(i)}
                      >
                        <span>
                          <span className="reel-long">{it.role}</span>
                          <span className="reel-short">{it.role.split(' ').at(-1)}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
            <span className="reel-head" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div data-reveal style={{ ['--i' as string]: 1 }} className="min-w-0 lg:col-span-5">
        {items.map((it, i) => (
          <div
            key={`${it.role}-${it.company}`}
            id={`reel-note-${i}`}
            role="tabpanel"
            aria-labelledby={`reel-tab-${i}`}
            className="reel-note"
            data-on={i === active || undefined}
          >
            <Note item={it} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Note({ item: it }: { item: ReelItem }) {
  const more = it.bullets.slice(3);
  return (
    <>
      <p className="m-0 text-[15px] text-muted tabular-nums">
        {TRACKS.find((t) => t.kind === it.kind)?.label}, {it.dates}
      </p>
      <h3 className="m-0 mt-2 text-title text-ink">{it.role}</h3>
      <p className="m-0 mt-2 text-[17px] text-muted">{[it.company, it.place].filter(Boolean).join(' · ')}</p>
      {it.summary ? <p className="m-0 mt-5 text-[17px] leading-relaxed text-body">{it.summary}</p> : null}
      {!it.summary && it.shots.length ? (
        <ul className="m-0 mt-6 list-none border-t border-line p-0">
          {it.shots.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link href={`/work/${s.slug}`} className="group flex items-center justify-between gap-4 py-4">
                <span>
                  <span className="block text-[17px] font-semibold tracking-[-0.015em] text-ink">{s.name}</span>
                  <span className="mt-0.5 block text-[15px] text-muted">{s.note}</span>
                </span>
                <span aria-hidden="true" className="arrow text-muted">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {it.bullets.length ? (
        <ul className="m-0 mt-5 grid list-none gap-3 p-0">
          {it.bullets.slice(0, 3).map((b) => (
            <Bullet key={b}>{b}</Bullet>
          ))}
        </ul>
      ) : null}
      {more.length ? (
        <details className="group/more mt-2">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-[15px] font-medium text-accent-ink [&::-webkit-details-marker]:hidden">
            <span className="group-open/more:hidden">Show {more.length} more</span>
            <span className="hidden group-open/more:inline">Show less</span>
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open/more:rotate-180">
              ↓
            </span>
          </summary>
          <ul className="m-0 mt-1 grid list-none gap-3 p-0">
            {more.map((b) => (
              <Bullet key={b}>{b}</Bullet>
            ))}
          </ul>
        </details>
      ) : null}
    </>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-5 text-[15px] leading-relaxed text-body">
      <span aria-hidden="true" className="absolute top-[0.7em] left-0 h-px w-2.5 bg-line2" />
      {children}
    </li>
  );
}
