'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/** Share of the foil that has to go before the rest falls away by itself. */
const UNLOCK_AT = 0.5;
/** Coarse grid used to measure progress, so the canvas is never read back. */
const COLS = 20;
const ROWS = 25;
const FLAKE_COLORS = ['#c3cee4', '#dfe5f1', '#a9b8d6', '#d3caec', '#f4f6fb'];
const FLAKE_MARGIN = 60;

type Point = { x: number; y: number };
type Flake = Point & { vx: number; vy: number; r: number; spin: number; size: number; life: number; color: string };
type Controls = { reveal: () => void; reset: () => void };

/**
 * A scratch card: a sheet of silver foil over my portrait. Moving the mouse over
 * it (or swiping sideways on a phone, so the page still scrolls) scratches the
 * foil off in flakes, and once enough is gone the rest falls away. The button
 * below does the same for keyboards, and without scripting the photo just shows.
 */
export function ScratchCard({ src, alt }: { src: string; alt: string }) {
  const card = useRef<HTMLDivElement>(null);
  const foil = useRef<HTMLCanvasElement>(null);
  const flakes = useRef<HTMLCanvasElement>(null);
  const coin = useRef<HTMLSpanElement>(null);
  const controls = useRef<Controls>({ reveal: () => {}, reset: () => {} });
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = card.current;
    const canvas = foil.current;
    const dust = flakes.current;
    const ctx = canvas?.getContext('2d');
    const air = dust?.getContext('2d');
    if (!el || !canvas || !dust || !ctx || !air) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cleared = new Set<number>();
    let w = 0;
    let h = 0;
    let last: Point | null = null;
    let done = false;
    let touched = false;
    let bits: Flake[] = [];
    let frame = 0;
    let hint = 0;
    let hintTimer = 0;

    const brush = () => w * 0.07;

    const paint = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      drawFoil(ctx, w, h, getComputedStyle(el));
    };

    const size = () => {
      const nw = el.clientWidth;
      const nh = el.clientHeight;
      if (!nw || !nh || (nw === w && nh === h)) return;
      // Keep what has been scratched when the card changes size.
      const before = touched && canvas.width ? document.createElement('canvas') : null;
      if (before) {
        before.width = canvas.width;
        before.height = canvas.height;
        before.getContext('2d')?.drawImage(canvas, 0, 0);
      }
      w = nw;
      h = nh;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      dust.width = Math.round((w + FLAKE_MARGIN * 2) * dpr);
      dust.height = Math.round((h + FLAKE_MARGIN * 2) * dpr);
      if (before) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(before, 0, 0, canvas.width, canvas.height);
      } else {
        paint();
      }
    };

    const mark = (p: Point, r: number) => {
      const cw = w / COLS;
      const ch = h / ROWS;
      for (let cx = Math.max(0, Math.floor((p.x - r) / cw)); cx <= Math.min(COLS - 1, Math.floor((p.x + r) / cw)); cx++) {
        for (let cy = Math.max(0, Math.floor((p.y - r) / ch)); cy <= Math.min(ROWS - 1, Math.floor((p.y + r) / ch)); cy++) {
          if (Math.hypot((cx + 0.5) * cw - p.x, (cy + 0.5) * ch - p.y) <= r) cleared.add(cy * COLS + cx);
        }
      }
    };

    /** Rub out a rough-edged stroke. */
    const scratch = (a: Point, b: Point) => {
      const r = brush();
      const steps = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (r * 0.35)));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      // Fully opaque, or the stroke would only thin the foil.
      ctx.strokeStyle = '#000';
      ctx.fillStyle = '#000';
      ctx.lineCap = 'round';
      ctx.lineWidth = r * 1.7;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x + 0.01, b.y);
      ctx.stroke();
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const p = { x: a.x + ((b.x - a.x) * i) / steps, y: a.y + ((b.y - a.y) * i) / steps };
        mark(p, r);
        for (let k = 0; k < 3; k++) {
          const angle = Math.random() * Math.PI * 2;
          const x = p.x + Math.cos(angle) * r * 0.86;
          const y = p.y + Math.sin(angle) * r * 0.86;
          const s = r * (0.08 + Math.random() * 0.2);
          ctx.moveTo(x + s, y);
          ctx.arc(x, y, s, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const drift = () => {
      air.setTransform(dpr, 0, 0, dpr, 0, 0);
      air.clearRect(0, 0, w + FLAKE_MARGIN * 2, h + FLAKE_MARGIN * 2);
      bits = bits.filter((f) => f.life > 0);
      for (const f of bits) {
        f.x += f.vx;
        f.y += f.vy;
        f.vy += 0.16;
        f.vx *= 0.985;
        f.r += f.spin;
        f.life -= 0.018;
        air.save();
        air.globalAlpha = Math.min(1, f.life * 1.6);
        air.translate(f.x + FLAKE_MARGIN, f.y + FLAKE_MARGIN);
        air.rotate(f.r);
        air.scale(1, Math.abs(Math.cos(f.r * 1.7)) * 0.8 + 0.2);
        air.fillStyle = f.color;
        air.fillRect(-f.size / 2, -f.size / 3, f.size, f.size * 0.66);
        air.restore();
      }
      frame = bits.length ? requestAnimationFrame(drift) : 0;
    };

    const shed = (p: Point, count: number, force: number) => {
      if (calm) return;
      for (let i = 0; i < count && bits.length < 160; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * force;
        bits.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - force * 0.35,
          r: Math.random() * 6,
          spin: (Math.random() - 0.5) * 0.35,
          size: 3 + Math.random() * 6,
          life: 0.7 + Math.random() * 0.5,
          color: FLAKE_COLORS[Math.floor(Math.random() * FLAKE_COLORS.length)],
        });
      }
      if (!frame) frame = requestAnimationFrame(drift);
    };

    const unlock = () => {
      if (done) return;
      done = true;
      stopHint();
      for (let i = 0; i < 14; i++) shed({ x: Math.random() * w, y: Math.random() * h * 0.8 }, 8, 6);
      setOpen(true);
    };

    const stopHint = () => {
      window.clearTimeout(hintTimer);
      cancelAnimationFrame(hint);
    };

    /** A small zigzag scratched near the bottom, to show what the card does. */
    const showHint = () => {
      const path = [
        [0.2, 0.86],
        [0.42, 0.74],
        [0.4, 0.88],
        [0.64, 0.75],
        [0.62, 0.89],
        [0.8, 0.79],
      ].map(([x, y]) => ({ x: x * w, y: y * h }));
      const at = (t: number) => {
        const s = Math.min(path.length - 1.0001, t * (path.length - 1));
        const i = Math.floor(s);
        return { x: path[i].x + (path[i + 1].x - path[i].x) * (s - i), y: path[i].y + (path[i + 1].y - path[i].y) * (s - i) };
      };
      let t = 0;
      let from = at(0);
      if (calm) {
        for (let i = 1; i <= 40; i++) {
          const to = at(i / 40);
          scratch(from, to);
          from = to;
        }
        return;
      }
      const start = performance.now();
      const step = (now: number) => {
        t = Math.min(1, Math.max(0, now - start) / 1100);
        const to = at(t);
        scratch(from, to);
        shed(to, 1, 2.4);
        from = to;
        if (t < 1) hint = requestAnimationFrame(step);
      };
      hint = requestAnimationFrame(step);
    };

    const planHint = (wait: number) => {
      window.clearTimeout(hintTimer);
      hintTimer = window.setTimeout(() => {
        if (!touched && !done) showHint();
      }, wait);
    };

    const where = (e: PointerEvent): Point => {
      const r = el.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * w, y: ((e.clientY - r.top) / r.height) * h };
    };

    const onMove = (e: PointerEvent) => {
      if (done) return;
      const p = where(e);
      if (!touched) {
        touched = true;
        stopHint();
      }
      coin.current?.style.setProperty('transform', `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.x * 0.9}deg)`);
      const from = last ?? p;
      scratch(from, p);
      if (Math.hypot(p.x - from.x, p.y - from.y) > 3) shed(p, 2, 3.2);
      last = p;
      if (cleared.size / (COLS * ROWS) >= UNLOCK_AT) unlock();
    };
    const onEnd = () => {
      last = null;
    };

    controls.current = {
      reveal: unlock,
      reset: () => {
        done = false;
        touched = false;
        last = null;
        cleared.clear();
        paint();
        setOpen(false);
        planHint(900);
      },
    };

    size();
    setReady(true);
    // The foil's lettering uses web fonts; draw it again once they have loaded.
    document.fonts?.ready.then(() => {
      if (!touched && !done && !cleared.size) paint();
    });

    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        planHint(calm ? 0 : 1500);
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    const resized = new ResizeObserver(size);
    resized.observe(el);
    el.addEventListener('pointerdown', onMove);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onEnd);
    el.addEventListener('pointerup', onEnd);
    el.addEventListener('pointercancel', onEnd);
    return () => {
      stopHint();
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
      el.removeEventListener('pointerdown', onMove);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onEnd);
      el.removeEventListener('pointerup', onEnd);
      el.removeEventListener('pointercancel', onEnd);
    };
  }, []);

  return (
    <div className={`scratch ${ready ? 'is-ready' : ''} ${open ? 'is-open' : ''}`}>
      <div className="scratch-stage">
        <div ref={card} className="scratch-card">
          <Image src={src} alt={alt} fill loading="eager" sizes="(max-width: 1024px) 340px, 400px" className="scratch-photo" />
          <p aria-hidden="true" className="scratch-hello">
            <span className="accent-type">Nice to meet you.</span>
          </p>
          <span aria-hidden="true" className="scratch-cover" />
          <canvas ref={foil} aria-hidden="true" className="scratch-foil" />
          <span aria-hidden="true" className="scratch-sheen" />
          <span ref={coin} aria-hidden="true" className="scratch-coin">
            <span>b</span>
          </span>
        </div>
        <canvas ref={flakes} aria-hidden="true" className="scratch-flakes" />
      </div>
      <p className="scratch-note">
        <span aria-hidden="true">{open ? 'You found me.' : 'Scratch the card'}</span>
        <button type="button" onClick={() => (open ? controls.current.reset() : controls.current.reveal())}>
          {open ? 'Scratch again' : 'Reveal photo'}
        </button>
      </p>
    </div>
  );
}

/** Brushed silver with a fine wave pattern, like the panel of a scratch ticket. */
function drawFoil(ctx: CanvasRenderingContext2D, w: number, h: number, css: CSSStyleDeclaration) {
  const sans = css.fontFamily || 'sans-serif';
  const serif = css.getPropertyValue('--font-accent').trim() || 'Georgia, serif';

  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0, '#dfe5f1');
  base.addColorStop(0.22, '#f8f9fc');
  base.addColorStop(0.42, '#c6d1e6');
  base.addColorStop(0.6, '#eef1f8');
  base.addColorStop(0.8, '#d5cdec');
  base.addColorStop(1, '#c0cce3');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  ctx.lineWidth = 0.8;
  for (let set = 0; set < 2; set++) {
    ctx.strokeStyle = set ? 'rgba(255,255,255,0.55)' : 'rgba(40,72,140,0.13)';
    for (let y = -20; y < h + 20; y += 9) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const wave = Math.sin(x / 34 + y / 60 + set * 1.6) * 9 + Math.sin(x / 90 - y / 44) * 7;
        if (x === 0) ctx.moveTo(x, y + wave);
        else ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }
  }

  // A soft clearing keeps the lettering easy to read.
  const glow = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, w * 0.62);
  glow.addColorStop(0, 'rgba(248,249,252,0.95)');
  glow.addColorStop(0.55, 'rgba(244,246,251,0.7)');
  glow.addColorStop(1, 'rgba(244,246,251,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#1d1d1f';
  ctx.font = `italic 400 ${w * 0.2}px ${serif}`;
  ctx.fillText('Scratch me', w / 2, h * 0.44);
  ctx.fillStyle = '#424245';
  ctx.font = `500 ${Math.max(13, w * 0.042)}px ${sans}`;
  ctx.fillText('and meet the person', w / 2, h * 0.52);
  ctx.fillText('behind the work', w / 2, h * 0.52 + Math.max(18, w * 0.058));
}
