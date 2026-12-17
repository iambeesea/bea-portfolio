'use client';

import { useEffect, useState } from 'react';

/**
 * The hero's role line, alternating between positionings: each line rises out
 * of a soft blur while the previous one lifts away. Screen readers hear every
 * line once instead of a changing announcement, and with reduced motion only
 * the first line shows.
 */
export function RoleRotator({ lines, interval = 3600 }: { lines: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (lines.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % lines.length), interval);
    return () => window.clearInterval(t);
  }, [lines.length, interval]);

  return (
    <span className="role-rotator">
      <span className="sr-only">{lines.join('. ')}</span>
      <span aria-hidden="true" className="role-stack">
        {lines.map((line, k) => (
          <span key={line} className={`role-line ${k === i ? 'is-current' : ''}`}>
            {line}
          </span>
        ))}
      </span>
    </span>
  );
}
