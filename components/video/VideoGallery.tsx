'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { formatDuration, type Video } from '@/lib/work';

type Layout = 'stage' | 'grid';

type Props = {
  videos: Video[];
  layout?: Layout;
  /** Dark surroundings: light text. */
  dark?: boolean;
  /** Let the first video play muted while it is on screen (the home page stage). */
  autoplayLead?: boolean;
  /** Show the link to each video's project inside the player. */
  linkProjects?: boolean;
  /** Load the first poster eagerly (the gallery is at the top of the page). */
  priorityFirst?: boolean;
};

/** Only one preview plays at a time, across every gallery on the page. */
let playing: HTMLVideoElement | null = null;
function playOnly(video: HTMLVideoElement) {
  if (playing && playing !== video) playing.pause();
  playing = video;
  video.play().catch(() => {});
}

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * A set of video cards that open a full player. Previews are posters until
 * someone hovers (desktop) or the lead card scrolls into view, so nothing
 * downloads up front. Tapping or clicking a card opens the player with sound.
 */
export function VideoGallery({
  videos,
  layout = 'grid',
  dark = false,
  autoplayLead = false,
  linkProjects = true,
  priorityFirst = false,
}: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const lastOpen = useRef<number | null>(null);

  // Remember the video on screen, and give focus back to its card once the player has closed.
  useEffect(() => {
    if (open !== null) {
      lastOpen.current = open;
      return;
    }
    if (lastOpen.current !== null) {
      triggers.current[lastOpen.current]?.focus({ preventScroll: true });
      lastOpen.current = null;
    }
  }, [open]);

  const close = useCallback(() => setOpen(null), []);

  const lead = layout === 'stage' ? Math.min(1, videos.length - 1) : 0;

  return (
    <>
      <ul
        className={
          layout === 'stage'
            ? 'm-0 grid list-none grid-cols-[repeat(3,minmax(0,1fr))] items-center gap-[clamp(10px,2.4vw,36px)] p-0'
            : 'm-0 grid list-none grid-cols-2 gap-x-[clamp(12px,2vw,28px)] gap-y-[clamp(32px,4vw,56px)] p-0 md:grid-cols-3'
        }
      >
        {videos.map((v, i) => (
          <li
            key={v.id}
            data-reveal="video"
            style={{ ['--i' as string]: i }}
            className={layout === 'stage' && i !== lead ? 'scale-[0.86] opacity-90 max-md:scale-[0.82]' : ''}
          >
            <VideoCard
              video={v}
              dark={dark}
              autoplay={autoplayLead && i === lead}
              priority={priorityFirst && i === 0}
              compact={layout === 'stage'}
              buttonRef={(el) => {
                triggers.current[i] = el;
              }}
              onOpen={() => setOpen(i)}
            />
          </li>
        ))}
      </ul>
      {open !== null ? <Player videos={videos} index={open} onIndex={setOpen} onClose={close} linkProjects={linkProjects} /> : null}
    </>
  );
}

function VideoCard({
  video: v,
  dark,
  autoplay,
  compact,
  priority,
  buttonRef,
  onOpen,
}: {
  video: Video;
  dark: boolean;
  autoplay: boolean;
  compact: boolean;
  priority: boolean;
  buttonRef: (el: HTMLButtonElement | null) => void;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  const start = useCallback(() => {
    const video = ref.current;
    if (!video || reducedMotion()) return;
    if (!video.getAttribute('src')) video.setAttribute('src', v.src);
    video.onplaying = () => setLive(true);
    playOnly(video);
  }, [v.src]);

  const stop = useCallback(() => {
    ref.current?.pause();
    setLive(false);
  }, []);

  // The lead card plays muted while it is on screen.
  useEffect(() => {
    if (!autoplay) return;
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { threshold: 0.45 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [autoplay, start, stop]);

  return (
    <figure className="m-0">
      <button
        ref={buttonRef}
        type="button"
        onClick={onOpen}
        onPointerEnter={() => finePointer() && start()}
        onPointerLeave={() => finePointer() && !autoplay && stop()}
        aria-label={`Play ${v.title}, ${formatDuration(v.duration)}`}
        className="group relative block w-full cursor-pointer overflow-hidden rounded-[var(--radius-lg)] bg-black text-left"
        style={{ aspectRatio: `${v.width} / ${v.height}` }}
      >
        <Image
          src={v.poster}
          alt=""
          fill
          priority={priority}
          sizes={compact ? '(max-width: 768px) 32vw, 30vw' : '(max-width: 768px) 46vw, 30vw'}
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease)] group-hover:scale-[1.04]"
        />
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${live ? 'opacity-100' : 'opacity-0'}`}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0 opacity-80 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 rounded-full bg-black/50 px-2 py-0.5 text-[12px] font-medium text-white tabular-nums backdrop-blur-md"
        >
          {formatDuration(v.duration)}
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-white/90 text-black shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-[var(--ease)] group-hover:scale-110 group-focus-visible:scale-110"
        >
          <PlayIcon />
        </span>
      </button>
      <figcaption className={compact ? 'mt-3 max-md:hidden' : 'mt-4'}>
        <p className={`m-0 text-[12px] font-medium ${dark ? 'text-white/60' : 'text-muted'}`}>
          {v.category}
          {v.ai ? ' · AI' : ''}
        </p>
        <p className={`m-0 mt-1 text-[15px] leading-snug font-semibold tracking-[-0.01em] ${dark ? 'text-white' : 'text-ink'}`}>
          {v.title}
        </p>
        {!compact ? <p className="m-0 mt-0.5 text-[13px] text-muted">{v.client}</p> : null}
      </figcaption>
    </figure>
  );
}

/** The full player: a modal dialog with minimal custom controls. */
function Player({
  videos,
  index,
  onIndex,
  onClose,
  linkProjects,
}: {
  videos: Video[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  linkProjects: boolean;
}) {
  const v = videos[index];
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(v.duration);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    playing?.pause();
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);

  // A new video starts from the beginning, with sound.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    setTime(0);
    setLength(v.duration);
    el.muted = muted;
    el.play().catch(() => setPaused(true));
    // Keep the sound setting between videos; only the video changes here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v.id]);

  const step = useCallback((d: number) => onIndex((index + d + videos.length) % videos.length), [index, onIndex, videos.length]);

  const toggle = useCallback(() => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }, []);

  const fullscreen = () => {
    const el = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (stage.current?.requestFullscreen) stage.current.requestFullscreen().catch(() => {});
    else el.webkitEnterFullscreen?.();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === ' ' || e.key === 'k') {
      e.preventDefault();
      toggle();
    } else if (e.key === 'm') setMuted((m) => !m);
    else if (e.key === 'f') fullscreen();
  };

  useEffect(() => {
    if (video.current) video.current.muted = muted;
  }, [muted]);

  return (
    <dialog
      ref={dialog}
      aria-label={`${v.title}, video player`}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={onKey}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="player m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-black/92 backdrop:backdrop-blur-sm"
    >
      <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-4 px-[var(--gutter)] py-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-x-12">
        <div className="flex items-center justify-between lg:col-span-2">
          <p className="m-0 text-[13px] text-white/60 tabular-nums">
            {index + 1} / {videos.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            aria-label="Close video"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex min-h-0 items-center justify-center">
          <div ref={stage} className="player-stage relative inline-block overflow-hidden rounded-[var(--radius)] bg-black">
            <video
              key={v.id}
              ref={video}
              src={v.src}
              poster={v.poster}
              playsInline
              preload="auto"
              onClick={toggle}
              onPlay={() => setPaused(false)}
              onPause={() => setPaused(true)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => setLength(e.currentTarget.duration || v.duration)}
              onEnded={() => step(1)}
              className="block h-auto max-h-[calc(100dvh-330px)] w-auto max-w-full object-contain lg:max-h-[calc(100dvh-120px)]"
              style={{ aspectRatio: `${v.width} / ${v.height}` }}
              width={v.width}
              height={v.height}
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/70 to-transparent px-4 pt-10 pb-4">
              <IconButton label={paused ? 'Play' : 'Pause'} onClick={toggle}>
                {paused ? <PlayIcon /> : <PauseIcon />}
              </IconButton>
              <label className="flex min-w-0 flex-1 items-center gap-3">
                <span className="sr-only">Seek</span>
                <input
                  type="range"
                  min={0}
                  max={length || 1}
                  step={0.1}
                  value={Math.min(time, length)}
                  onChange={(e) => {
                    if (video.current) video.current.currentTime = Number(e.target.value);
                  }}
                  className="player-range min-w-0 flex-1"
                  style={{ ['--p' as string]: `${(Math.min(time, length) / (length || 1)) * 100}%` }}
                />
                <span className="shrink-0 text-[12px] text-white/75 tabular-nums">
                  {formatDuration(time)} / {formatDuration(length)}
                </span>
              </label>
              <IconButton label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted((m) => !m)}>
                {muted ? <MutedIcon /> : <SoundIcon />}
              </IconButton>
              <IconButton label="Full screen" onClick={fullscreen}>
                <FullscreenIcon />
              </IconButton>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto pb-2 lg:justify-center">
          <div>
            <p className="m-0 text-[13px] text-white/60">
              {v.client} · {v.category}
            </p>
            <h2 className="m-0 mt-1 text-[clamp(22px,2.4vw,30px)] leading-tight font-semibold tracking-[-0.025em]">{v.title}</h2>
            <p className="m-0 mt-3 max-w-[48ch] text-[15px] leading-relaxed text-white/75 max-lg:line-clamp-3">{v.description}</p>
          </div>
          <dl className="m-0 grid gap-2 text-[13px] max-lg:hidden">
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-white/50">Made with</dt>
              <dd className="m-0 text-white/85">{v.ai ? `AI · ${v.tools.join(', ')}` : 'Edited from event footage'}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-white/50">Format</dt>
              <dd className="m-0 text-white/85">
                {v.height > v.width ? 'Vertical' : 'Landscape'}, {formatDuration(v.duration)}
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap items-center gap-2">
            <IconButton label="Previous video" onClick={() => step(-1)}>
              <span aria-hidden="true">←</span>
            </IconButton>
            <IconButton label="Next video" onClick={() => step(1)}>
              <span aria-hidden="true">→</span>
            </IconButton>
            {linkProjects ? (
              <Link
                href={`/work/${v.project}`}
                onClick={onClose}
                className="ml-2 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-[#2997ff]"
              >
                View project <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </dialog>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/22"
    >
      {children}
    </button>
  );
}

const PlayIcon = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M4.5 2.8v10.4a.6.6 0 0 0 .92.5l8.1-5.2a.6.6 0 0 0 0-1L5.42 2.3a.6.6 0 0 0-.92.5z" fill="currentColor" />
  </svg>
);
const PauseIcon = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
    <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
  </svg>
);
const SoundIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor" />
    <path
      d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9"
      stroke="currentColor"
      strokeWidth="1.3"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);
const MutedIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor" />
    <path d="M10.5 6l4 4M14.5 6l-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);
const FullscreenIcon = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
    <path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </svg>
);
