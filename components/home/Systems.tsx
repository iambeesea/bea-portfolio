import Link from 'next/link';
import { MaskText } from '@/components/site/MaskText';
import { LeadFlow } from '@/components/home/LeadFlow';
import { Automations } from '@/components/work/Automations';
import { ProjectCard } from '@/components/work/ProjectCard';
import { FEATURED, projectsIn } from '@/lib/work';
import type { Project } from '@/types/content';

/** Section 04: applications, dashboards and the automation behind them. */
export function Systems({ projects }: { projects: Project[] }) {
  const apps = projectsIn('applications', projects)
    .filter((p) => !FEATURED.includes(p.slug))
    .slice(0, 3);

  return (
    <section id="systems" aria-labelledby="systems-title" className="section-y">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal="fade" className="text-eyebrow m-0">
              Development & intelligent systems
            </p>
            <MaskText id="systems-title" lines={['Software that runs', 'the *business.*']} className="m-0 mt-4 text-headline" delay={1} />
          </div>
          <p
            data-reveal="fade"
            className="m-0 max-w-[40ch] text-[17px] leading-relaxed text-body md:text-right"
            style={{ ['--i' as string]: 2 }}
          >
            Operations platforms, CRMs, mobile and web apps, and the integrations that keep them in sync.
          </p>
        </div>

        <div className="mt-[clamp(48px,7vw,88px)] grid gap-x-[clamp(16px,2.4vw,32px)] gap-y-[clamp(48px,6vw,80px)] sm:grid-cols-2 xl:grid-cols-3">
          {apps.map((p, i) => (
            <ProjectCard key={p.slug} project={p} i={i} />
          ))}
        </div>

        <div className="mt-[clamp(72px,9vw,128px)]">
          <h3 data-reveal="fade" className="m-0 mb-8 text-[clamp(22px,2.2vw,28px)] font-semibold tracking-[-0.025em] text-ink">
            From a lead to a report, connected
          </h3>
          <LeadFlow />
        </div>

        <div className="mt-[clamp(72px,9vw,128px)]">
          <h3 data-reveal="fade" className="m-0 mb-8 text-[clamp(22px,2.2vw,28px)] font-semibold tracking-[-0.025em] text-ink">
            Automation, before and after
          </h3>
          <Automations limit={4} />
        </div>

        <div data-reveal="fade" className="mt-12 flex flex-wrap gap-3">
          <Link href="/work/applications" className="btn btn-primary group">
            Software & apps
            <span aria-hidden="true" className="arrow">
              →
            </span>
          </Link>
          <Link href="/work/automation" className="btn btn-ghost">
            AI & automation
          </Link>
        </div>
      </div>
    </section>
  );
}
