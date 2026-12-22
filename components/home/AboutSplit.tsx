'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const SWATCHES = ['#5c1f2e', '#1f2a3f', '#17693f', '#d99a2b'];

/**
 * My portrait in two halves: made of code on the left, a design file on the
 * right. The divider follows the mouse, a sideways swipe, the arrow keys or the
 * two buttons, and sweeps once by itself when it first comes on screen.
 */
export function AboutSplit() {
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const [side, setSide] = useState<'both' | 'developer' | 'designer'>('both');
  const touched = useRef(false);

  /** `value` is how much of the picture shows the developer side, from 0 to 100. */
  const move = (value: number, live = false) => {
    const el = stage.current;
    if (!el) return;
    const v = Math.round(Math.min(96, Math.max(4, value)));
    el.toggleAttribute('data-live', live);
    el.style.setProperty('--split', String(v));
    if (range.current) {
      range.current.value = String(v);
      range.current.setAttribute('aria-valuetext', `${v}% developer, ${100 - v}% designer`);
    }
    setSide(v > 80 ? 'developer' : v < 20 ? 'designer' : 'both');
  };

  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        [78, 22, 50].forEach((v, i) =>
          timers.push(
            window.setTimeout(
              () => {
                if (!touched.current) el.style.setProperty('--split', String(v));
              },
              900 + i * 950,
            ),
          ),
        );
      },
      { threshold: 0.55 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const follow = (e: React.PointerEvent) => {
    touched.current = true;
    const r = e.currentTarget.getBoundingClientRect();
    move(((e.clientX - r.left) / r.width) * 100, true);
  };

  const choose = (value: number) => {
    touched.current = true;
    move(value);
  };

  return (
    <div>
      <div data-reveal="image">
        <div
          ref={stage}
          className="split"
          onPointerDown={follow}
          onPointerMove={follow}
          onPointerLeave={(e) => e.pointerType === 'mouse' && move(50)}
        >
          <Image
            src="/images/bea-grad-crop.webp"
            alt="Beatrice Capule in her University of the Philippines graduation toga"
            fill
            sizes="(max-width: 1024px) 92vw, 40vw"
          />
          <div aria-hidden="true" className="split-design">
            <div className="split-frame">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="split-cursor">
              <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
                <path d="M2 1.5 16 9l-6.2 1.8L6.6 17 2 1.5Z" fill="#0071e3" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <span>Designer</span>
            </div>
            <div className="split-swatches">
              {SWATCHES.map((c) => (
                <span key={c} style={{ background: c }} />
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="split-code">
            <Image src="/images/bea-code.webp" alt="" fill sizes="(max-width: 1024px) 92vw, 40vw" />
            <pre className="split-snippet">
              <b>const</b> me = {'{\n'}
              {'  '}builds: <i>true</i>,{'\n'}
              {'  '}designs: <i>true</i>,{'\n'}
              {'}'};
            </pre>
          </div>
          <input
            ref={range}
            type="range"
            min={4}
            max={96}
            step={4}
            defaultValue={50}
            aria-label="Slide between the developer side and the designer side"
            aria-valuetext="50% developer, 50% designer"
            className="split-range"
            onChange={(e) => choose(Number(e.target.value))}
          />
          <span aria-hidden="true" className="split-line">
            <span>
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 1 1 6l4 5M13 1l4 5-4 5" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </div>
      </div>
      <div data-reveal="fade" className="split-sides" role="group" aria-label="Show one side of the portrait">
        <button type="button" aria-pressed={side === 'developer'} onClick={() => choose(side === 'developer' ? 50 : 96)}>
          Developer
        </button>
        <button type="button" aria-pressed={side === 'designer'} onClick={() => choose(side === 'designer' ? 50 : 4)}>
          Designer
        </button>
      </div>
    </div>
  );
}
