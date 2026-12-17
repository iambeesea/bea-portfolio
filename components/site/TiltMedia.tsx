'use client';

import { useRef } from 'react';

/**
 * Wraps a project picture so it leans toward the pointer in 3D, with a soft
 * light sheen that follows it and a "View project" pill that rises in. Only on
 * devices with a fine pointer, and never with reduced motion; elsewhere it is a
 * plain frame. The movement is written straight to CSS variables, so React does
 * not re-render while the pointer moves.
 */
export function TiltMedia({
  children,
  className = '',
  label = 'View project',
  max = 5,
}: {
  children: React.ReactNode;
  className?: string;
  label?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const allowed = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !allowed()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--rx', `${(0.5 - y) * max * 2}deg`);
      el.style.setProperty('--ry', `${(x - 0.5) * max * 2}deg`);
      el.style.setProperty('--gx', `${x * 100}%`);
      el.style.setProperty('--gy', `${y * 100}%`);
      el.dataset.tilt = 'on';
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    delete el.dataset.tilt;
  };

  return (
    <div className="tilt-wrap">
      <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt ${className}`}>
        {children}
        <span aria-hidden="true" className="tilt-glare" />
        <span aria-hidden="true" className="tilt-pill">
          {label}
          <span className="arrow">→</span>
        </span>
      </div>
    </div>
  );
}
