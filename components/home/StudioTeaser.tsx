import Link from 'next/link';
import { MaskText } from '@/components/site/MaskText';
import { aiTools } from '@/lib/work';

const PILLARS = [
  {
    href: '/ai-studio#video',
    title: 'AI video production',
    body: 'Product films with AI-made scenes, AI voice-over, captions and motion graphics.',
    tools: aiTools.creative.join(', '),
  },
  {
    href: '/ai-studio#imagery',
    title: 'AI imagery',
    body: 'Product scenes and brand visuals built around a client’s real product renders.',
    tools: 'Nano Banana',
  },
  {
    href: '/ai-studio#development',
    title: 'AI development & automation',
    body: 'Software built with AI assistance and reviewed like any other code, plus AI agents and workflow automation.',
    tools: [...aiTools.development, 'GoHighLevel'].join(', '),
  },
];

/** Section 06: the three ways AI shows up in the work, each leading into the AI Studio. */
export function StudioTeaser() {
  return (
    <section id="ai-studio" aria-labelledby="studio-title" className="section-y">
      <div className="container-wide">
        <p data-reveal="fade" className="text-eyebrow m-0">
          AI Studio
        </p>
        <MaskText id="studio-title" lines={['Intelligence', 'meets *imagination.*']} className="m-0 mt-4 text-headline" delay={1} />

        <ul className="m-0 mt-[clamp(48px,7vw,88px)] grid list-none gap-4 p-0 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <li key={p.href} data-reveal style={{ ['--i' as string]: i }}>
              <Link
                href={p.href}
                className="group flex h-full flex-col rounded-[var(--radius-lg)] bg-panel p-[clamp(24px,2.6vw,36px)] transition-[background-color,transform] duration-500 ease-[var(--ease)] hover:-translate-y-1 hover:bg-[#ececf0]"
              >
                <span className="text-[13px] text-muted tabular-nums">0{i + 1}</span>
                <span className="mt-8 text-[clamp(22px,2vw,26px)] leading-tight font-semibold tracking-[-0.025em] text-ink">{p.title}</span>
                <span className="mt-3 text-[15px] leading-relaxed text-body">{p.body}</span>
                <span className="mt-auto pt-8 text-[13px] text-muted">{p.tools}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent-ink">
                  Explore
                  <span aria-hidden="true" className="arrow">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
