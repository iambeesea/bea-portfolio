import { MaskText } from '@/components/site/MaskText';
import type { Experience } from '@/types/content';

type Props = { work: Experience[]; leadership: Experience[]; education: Experience[] };

/** Work, leadership and education as an editorial timeline: dates left, story right. */
export function ExperienceTimeline({ work, leadership, education }: Props) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y">
      <div className="container-wide">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <p data-reveal="fade" className="text-eyebrow m-0">
              Experience
            </p>
            <MaskText
              id="experience-title"
              lines={['Building products,', 'learning with every release.']}
              className="m-0 mt-4 text-headline"
              delay={1}
            />
          </div>
        </div>

        <div className="mt-[clamp(48px,7vw,96px)] grid gap-[clamp(56px,7vw,96px)]">
          <Group title="Work" items={work} />
          <Group title="Leadership" items={leadership} />
          <Group title="Education" items={education} />
        </div>
      </div>
    </section>
  );
}

function Group({ title, items }: { title: string; items: Experience[] }) {
  if (!items.length) return null;
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <h3 data-reveal="fade" className="m-0 text-[13px] font-semibold text-muted lg:col-span-3">
        {title}
      </h3>
      <div className="relative lg:col-span-9">
        <span aria-hidden="true" className="absolute top-0 bottom-0 -left-[clamp(16px,2vw,28px)] hidden w-px bg-line md:block">
          <span className="timeline-progress absolute inset-0 bg-ink" />
        </span>
        <ol className="m-0 list-none border-t border-line p-0">
          {items.map((e, i) => (
            <Entry key={`${e.role}-${e.company}`} item={e} i={i} />
          ))}
        </ol>
      </div>
    </div>
  );
}

function Entry({ item: e, i }: { item: Experience; i: number }) {
  const shown = e.bullets.slice(0, 3);
  const more = e.bullets.slice(3);
  // Placeholder text from the content source never reaches the page.
  const place = /todo/i.test(e.place) || e.company.includes(e.place) ? '' : e.place;
  return (
    <li
      data-reveal
      style={{ ['--i' as string]: Math.min(i, 4) }}
      className="grid gap-3 border-b border-line py-8 md:grid-cols-[minmax(0,180px)_minmax(0,1fr)] md:gap-10"
    >
      <p className="m-0 text-[15px] text-muted tabular-nums">{e.dates}</p>
      <div>
        <h4 className="m-0 text-[21px] font-semibold tracking-[-0.02em] text-ink">{e.role}</h4>
        <p className="m-0 mt-1 text-[15px] text-muted">{[e.company, place].filter(Boolean).join(' · ')}</p>
        {e.summary && !/^completed degree\.?$/i.test(e.summary) ? (
          <p className="m-0 mt-4 max-w-[68ch] text-[17px] leading-relaxed text-body">{e.summary}</p>
        ) : null}
        {shown.length ? (
          <ul className="m-0 mt-5 grid max-w-[68ch] list-none gap-2.5 p-0">
            {shown.map((b) => (
              <Bullet key={b}>{b}</Bullet>
            ))}
          </ul>
        ) : null}
        {more.length ? (
          <details className="group/more mt-2 max-w-[68ch]">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-[15px] font-medium text-accent-ink [&::-webkit-details-marker]:hidden">
              <span className="group-open/more:hidden">Show {more.length} more</span>
              <span className="hidden group-open/more:inline">Show less</span>
              <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open/more:rotate-180">
                ↓
              </span>
            </summary>
            <ul className="m-0 mt-1 grid list-none gap-2.5 p-0">
              {more.map((b) => (
                <Bullet key={b}>{b}</Bullet>
              ))}
            </ul>
          </details>
        ) : null}
      </div>
    </li>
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
