'use client';

import { useEffect, useState } from 'react';

type Now = { time: string; hour: number; ahead: string };

/** The Philippines is UTC+8 all year, so the clock needs no time zone data. */
function read(): Now {
  const d = new Date();
  const manila = new Date(d.getTime() + 8 * 3_600_000);
  const h = manila.getUTCHours();
  const m = manila.getUTCMinutes();
  const diff = 8 + d.getTimezoneOffset() / 60;
  const size = Math.abs(diff);
  return {
    time: `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`,
    hour: h + m / 60,
    ahead: diff === 0 ? 'Same time as you' : `${size} ${size === 1 ? 'hour' : 'hours'} ${diff > 0 ? 'ahead of' : 'behind'} you`,
  };
}

/** Where I am and what time it is there, under a sky that matches the hour. */
export function LocalTime() {
  const [now, setNow] = useState<Now | null>(null);

  useEffect(() => {
    const tick = () => setNow(read());
    tick();
    const t = window.setInterval(tick, 10_000);
    return () => window.clearInterval(t);
  }, []);

  const hour = now?.hour ?? 12;
  const night = hour < 5 || hour >= 19;
  const sky = night ? 'night' : hour < 7 || hour >= 17 ? 'dusk' : 'day';
  // The sun crosses from 5am to 7pm, the moon through the rest of the night.
  const along = night ? ((hour + 5) % 24) / 10 : (hour - 5) / 14;

  return (
    <div
      className="sky flex h-full min-h-[280px] flex-col justify-between rounded-[var(--radius-lg)] p-[clamp(22px,2.2vw,32px)]"
      data-sky={sky}
      style={{ ['--along' as string]: along, ['--height' as string]: Math.sin(along * Math.PI) }}
    >
      <span aria-hidden="true" className="sky-orb" />
      <h3 className="relative m-0 text-[15px] font-semibold">Right now in the Philippines</h3>
      <div className="relative">
        <p className="m-0 text-[clamp(40px,4.4vw,64px)] leading-none font-semibold tracking-[-0.045em] tabular-nums">
          {now ? now.time : 'UTC+8'}
        </p>
        <p className="m-0 mt-3 text-[15px] leading-snug text-white">{now ? `${now.ahead}. ` : ''}I’ve worked remotely with a US team.</p>
      </div>
    </div>
  );
}
