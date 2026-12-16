import { automations } from '@/lib/work';

/** Business problems solved with automation: what it was like before, what runs now. */
export function Automations({ limit }: { limit?: number }) {
  const shown = limit ? automations.slice(0, limit) : automations;
  return (
    <ol className="m-0 grid list-none gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line p-0 md:grid-cols-2">
      {shown.map((a, i) => (
        <li key={a.title} className="bg-white p-[clamp(24px,3vw,40px)]" data-reveal="fade" style={{ ['--i' as string]: i % 2 }}>
          <p className="m-0 text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</p>
          <h3 className="m-0 mt-3 text-[clamp(20px,1.8vw,24px)] leading-snug font-semibold tracking-[-0.02em] text-ink">{a.title}</h3>
          <dl className="m-0 mt-5 grid gap-4 text-[15px] leading-relaxed">
            <div>
              <dt className="text-[12px] font-semibold tracking-[0.04em] text-muted uppercase">Before</dt>
              <dd className="m-0 mt-1 text-body">{a.before}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold tracking-[0.04em] text-accent-ink uppercase">Now</dt>
              <dd className="m-0 mt-1 text-ink">{a.after}</dd>
            </div>
            <div>
              <dt className="sr-only">Built with</dt>
              <dd className="m-0 text-[13px] text-muted">{a.stack}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ol>
  );
}
