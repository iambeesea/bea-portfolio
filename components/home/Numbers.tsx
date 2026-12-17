import { CountUp } from '@/components/site/CountUp';

type Stat = { value: number; suffix?: string; label: string; tone: 'panel' | 'accent' | 'dark' };

/**
 * A row of figures that rise like bars of different heights, each counting up
 * once as it comes into view. The final numbers are in the HTML, so search
 * engines and screen readers get them without waiting for the animation.
 */
export function Numbers({ stats }: { stats: Stat[] }) {
  // Full class names, so Tailwind generates them.
  const heights = ['md:min-h-[200px]', 'md:min-h-[260px]', 'md:min-h-[320px]', 'md:min-h-[380px]'];
  return (
    <section aria-label="In numbers" className="pb-[clamp(72px,9vw,128px)]">
      <ul className="container-wide m-0 grid list-none grid-cols-2 items-end gap-3 md:grid-cols-4 md:gap-4">
        {stats.map((s, i) => (
          <li key={s.label} data-reveal="rise" style={{ ['--i' as string]: i }} className={`flex max-md:min-h-[180px] ${heights[i % 4]}`}>
            <div
              className={`rise-inner flex w-full flex-col justify-between rounded-[var(--radius-lg)] p-[clamp(18px,2vw,28px)] ${
                s.tone === 'accent' ? 'bg-accent text-white' : s.tone === 'dark' ? 'bg-deep text-white' : 'bg-panel text-ink'
              }`}
            >
              <span className={`text-[13px] font-medium ${s.tone === 'panel' ? 'text-muted' : 'text-white/75'}`}>{s.label}</span>
              <span className="text-[clamp(44px,5.6vw,84px)] leading-none font-semibold tracking-[-0.045em] tabular-nums">
                <CountUp value={s.value} />
                {s.suffix ?? ''}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
