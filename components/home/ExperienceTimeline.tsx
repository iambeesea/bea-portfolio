import { CareerReel, type ReelItem } from '@/components/home/CareerReel';
import { MaskText } from '@/components/site/MaskText';
import type { Experience, Project } from '@/types/content';

type Props = { work: Experience[]; leadership: Experience[]; education: Experience[]; projects: Project[] };

/** What plays on screen for a role: projects made in it, or a line from its own story. */
const SCENES: { match: RegExp; projects?: string[]; line?: string }[] = [
  { match: /software development lead/i, projects: ['operations-platform', 'field-sales-app', 'client-websites'] },
  { match: /seeklab/i, projects: ['kata-consulting', 'trey-social-media', 'kumon-social-media', 'rion-events'] },
  { match: /limitless/i, line: 'From requirements to testing and delivery.' },
  { match: /sangguniang kabataan/i, projects: ['sinag'] },
  { match: /rotaract/i, line: 'Service Above Self.' },
  { match: /los ba/i, projects: ['ics-alumni', 'farm-to-table', 'lolcode', 'tidy-teens'] },
];

const ORDER = { education: 0, leadership: 1, work: 2 } as const;

/** Reads "2023", "2024 – 2026", "2022 – Present" or "Batch 2022" as whole years. */
function yearsOf(dates: string, now: number) {
  const found = (dates.match(/\d{4}/g) ?? []).map(Number);
  const start = found.length ? Math.min(...found) : now;
  const open = /batch/i.test(dates);
  // A batch year only says when it began, so its clip fades out instead of ending.
  const end = /present|current|now/i.test(dates) ? now : open ? start + 2 : Math.max(start, ...found);
  return { start, end, open };
}

/** Work, leadership and education cut together on one video-editor timeline. */
export function ExperienceTimeline({ work, leadership, education, projects }: Props) {
  const now = new Date().getFullYear();
  const all = [...education, ...leadership, ...work].map((e) => ({ e, ...yearsOf(e.dates, now) }));
  if (!all.length) return null;

  const from = Math.min(...all.map((a) => a.start));
  const to = Math.max(...all.filter((a) => !a.open).map((a) => a.end), ...all.map((a) => a.start));
  const span = to + 1 - from;

  // Oldest first. The content lists newest first, so ties within a kind are reversed.
  const sorted = all.map((a, i) => ({ ...a, i })).sort((a, b) => a.start - b.start || ORDER[a.e.kind] - ORDER[b.e.kind] || b.i - a.i);

  const lanes: Record<Experience['kind'], number[]> = { work: [], leadership: [], education: [] };
  const items: ReelItem[] = sorted.map(({ e, start, end: last, open }) => {
    const end = Math.min(last, to);
    const peers = sorted.filter((a) => a.start === start);
    const place = peers.findIndex((a) => a.e === e);
    // Overlapping roles of the same kind each get their own lane.
    const ends = lanes[e.kind];
    const free = ends.findIndex((until) => until < start);
    const lane = free === -1 ? ends.length : free;
    ends[lane] = end;

    const scene = SCENES.find((s) => s.match.test(`${e.role} ${e.company}`));
    return {
      kind: e.kind,
      role: e.role,
      company: e.company,
      // Placeholder text from the content source never reaches the page.
      place: /todo/i.test(e.place) || e.company.includes(e.place) ? '' : e.place,
      dates: e.dates,
      summary: /^completed degree\.?$/i.test(e.summary) ? '' : e.summary,
      bullets: e.bullets,
      lane,
      open,
      left: (start - from) / span,
      width: (end + 1 - start) / span,
      // Late in the year, so the playhead stays clear of the labels.
      cue: (start - from + 0.92 - ((peers.length - 1 - place) * 0.3) / Math.max(1, peers.length - 1)) / span,
      line: scene?.line ?? e.company,
      shots: (scene?.projects ?? []).flatMap((slug) => {
        const p = projects.find((x) => x.slug === slug);
        return p?.thumbnailUrl ? [{ slug, name: p.name, note: p.org || p.tag, src: p.thumbnailUrl }] : [];
      }),
    };
  });

  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y">
      <div className="container-wide">
        <p data-reveal="fade" className="text-eyebrow m-0">
          Experience
        </p>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <MaskText id="experience-title" lines={['The story so far, *uncut.*']} className="m-0 text-headline" delay={1} />
          <p data-reveal="fade" className="m-0 text-[17px] text-muted lg:pb-2">
            Press play, or drag through the years.
          </p>
        </div>
        <CareerReel items={items} from={from} years={span} />
      </div>
    </section>
  );
}
