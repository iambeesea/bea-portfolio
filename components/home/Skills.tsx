import { MaskText } from '@/components/site/MaskText';
import { technologies } from '@/lib/content/technologies';

/** Which skill categories from the tech list belong to each group shown here. */
const GROUPS: { title: string; from: string[]; extra?: string[] }[] = [
  { title: 'Frontend development', from: ['Frontend', 'Mobile'] },
  { title: 'Backend development', from: ['Backend', 'Data'] },
  { title: 'UI/UX and digital design', from: ['Design and Experience'] },
  // The AI tools are the ones listed on the résumé.
  {
    title: 'Automation and AI',
    from: ['Marketing and Testing'],
    extra: ['Claude Code', 'Prompt engineering', 'Retrieval-augmented generation'],
  },
  { title: 'Tools and infrastructure', from: ['Deployment and Tools'] },
];

/** Skills as readable lists, grouped by what they are used for. No meters, no logos. */
export function Skills() {
  const groups = GROUPS.map((g) => {
    const names = technologies.filter((t) => g.from.includes(t.category)).map((t) => t.name);
    // Vitest sits with the tools rather than with marketing.
    const adjusted =
      g.title === 'Automation and AI'
        ? names.filter((n) => n !== 'Vitest')
        : g.title === 'Tools and infrastructure'
          ? [...names, 'Vitest']
          : names;
    return { title: g.title, items: [...adjusted, ...(g.extra ?? [])] };
  });

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y border-t border-line">
      <div className="container-wide">
        <p data-reveal="fade" className="text-eyebrow m-0">
          Skills
        </p>
        <MaskText id="skills-title" lines={['The tools behind the work.']} className="m-0 mt-4 text-title" delay={1} />

        <div className="mt-[clamp(40px,6vw,80px)] grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 lg:grid-cols-5">
          {groups.map((g, i) => (
            <div key={g.title} data-reveal style={{ ['--i' as string]: i }}>
              <h3 className="m-0 border-t border-ink pt-4 text-[15px] font-semibold tracking-[-0.01em] text-ink">{g.title}</h3>
              <ul className="m-0 mt-4 grid list-none gap-2 p-0 text-[15px] text-body">
                {g.items.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
