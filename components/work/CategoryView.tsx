import Link from 'next/link';
import { MaskText } from '@/components/site/MaskText';
import { VideoGallery } from '@/components/video/VideoGallery';
import { Automations } from '@/components/work/Automations';
import { ClientSites } from '@/components/work/ClientSites';
import { CollectionNav } from '@/components/work/CollectionNav';
import { ProjectCard } from '@/components/work/ProjectCard';
import { clientSiteNotes, clientSites, projectsIn, videoGroups, type Category } from '@/lib/work';
import type { Project } from '@/types/content';

/** A shareable collection page, e.g. /work/ai-videos, with work chosen for one kind of role. */
export function CategoryView({ category: c, projects }: { category: Category; projects: Project[] }) {
  const items = projectsIn(c.slug, projects);
  const cinematic = c.slug === 'ai-videos';

  return (
    <>
      <header className={cinematic ? 'bg-black text-white' : ''}>
        <div className="container-wide pt-[calc(var(--nav-h)+clamp(48px,8vw,112px))] pb-[clamp(40px,6vw,72px)]">
          <p data-load="fade" className={`text-eyebrow m-0 ${cinematic ? 'text-white/60' : ''}`}>
            {c.eyebrow}
          </p>
          <MaskText as="h1" lines={c.title} className="m-0 mt-4 text-display" delay={1} load />
          <p
            data-load
            className={`m-0 mt-8 max-w-[52ch] text-lede ${cinematic ? 'text-white/75' : 'text-body'}`}
            style={{ ['--i' as string]: 2 }}
          >
            {c.lede}
          </p>
          <div data-load="fade" className={`mt-10 ${cinematic ? 'chips-dark' : ''}`} style={{ ['--i' as string]: 3 }}>
            <CollectionNav current={c.slug} />
          </div>
        </div>
      </header>

      {cinematic ? (
        <section aria-label="Videos" className="bg-black pb-[clamp(72px,10vw,140px)] text-white">
          <div className="container-wide grid gap-[clamp(64px,9vw,120px)]">
            {videoGroups.map((g, gi) =>
              g.videos.length ? (
                <div key={g.title}>
                  <div className="mb-8 flex flex-col gap-2 border-t border-white/15 pt-6 md:flex-row md:items-baseline md:justify-between">
                    <h2 className="m-0 text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.025em]">{g.title}</h2>
                    <p className="m-0 max-w-[52ch] text-[15px] text-white/60">{g.note}</p>
                  </div>
                  <VideoGallery videos={g.videos} dark priorityFirst={gi === 0} />
                </div>
              ) : null,
            )}
          </div>
        </section>
      ) : null}

      {c.slug === 'websites' ? (
        <section aria-labelledby="sites-title" className="container-wide pb-[clamp(72px,10vw,140px)]">
          <div className="mb-10 flex flex-col gap-2 border-t border-line pt-6 md:flex-row md:items-baseline md:justify-between">
            <h2 id="sites-title" className="m-0 text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.025em] text-ink">
              Every site
            </h2>
            <p className="m-0 max-w-[56ch] text-[15px] text-muted">
              Business names are hidden for client confidentiality. Pre-launch sites are built and waiting on the client before going live.
            </p>
          </div>
          <ClientSites sites={clientSites(projects)} />
          {clientSiteNotes(projects).map((note) => {
            const m = note.match(/^([^:]{3,80}):\s+(.*)$/s);
            return (
              <div
                key={note}
                data-reveal="fade"
                className="mt-[clamp(48px,6vw,80px)] rounded-[var(--radius-lg)] bg-panel p-[clamp(24px,3vw,40px)]"
              >
                <h3 className="m-0 text-[19px] font-semibold tracking-[-0.02em] text-ink">{m ? m[1] : 'Also'}</h3>
                <p className="m-0 mt-2 max-w-[70ch] text-[17px] leading-relaxed text-body">
                  {m ? m[2].charAt(0).toUpperCase() + m[2].slice(1) : note}
                </p>
              </div>
            );
          })}
        </section>
      ) : null}

      {c.slug === 'automation' ? (
        <section aria-labelledby="auto-title" className="container-wide pb-[clamp(72px,10vw,140px)]">
          <div className="mb-10 border-t border-line pt-6">
            <h2 id="auto-title" className="m-0 text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.025em] text-ink">
              Problems solved
            </h2>
            <p className="m-0 mt-2 max-w-[60ch] text-[15px] text-muted">
              Built for a US marketing agency and its clients, who stay anonymous. Each runs in production.
            </p>
          </div>
          <Automations />
        </section>
      ) : null}

      {items.length ? (
        <section
          aria-labelledby="projects-title"
          className={cinematic ? 'bg-white section-y' : 'container-wide pb-[clamp(88px,12vw,168px)]'}
        >
          <div className={cinematic ? 'container-wide' : ''}>
            <div className="mb-10 border-t border-line pt-6">
              <h2 id="projects-title" className="m-0 text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.025em] text-ink">
                {c.slug === 'websites' ? 'The full case study' : 'Projects'}
              </h2>
            </div>
            <div className="grid gap-x-[clamp(16px,2.4vw,32px)] gap-y-[clamp(48px,6vw,80px)] sm:grid-cols-2 xl:grid-cols-3">
              {items.map((p, i) => (
                <ProjectCard
                  key={p.slug}
                  project={p}
                  i={i}
                  priority={i === 0 && c.slug !== 'websites' && c.slug !== 'automation' && !cinematic}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section aria-label="Get in touch" className="border-t border-line bg-panel">
        <div className="container-wide flex flex-col gap-6 py-[clamp(56px,8vw,96px)] md:flex-row md:items-center md:justify-between">
          <p className="m-0 max-w-[30ch] text-[clamp(24px,2.6vw,34px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
            Hiring for this kind of work?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#contact" className="btn btn-primary group">
              Get in touch
              <span aria-hidden="true" className="arrow">
                →
              </span>
            </Link>
            <Link href="/work" className="btn btn-ghost">
              See all work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
