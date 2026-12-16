import type { Metadata } from 'next';
import Link from 'next/link';
import { ProofCard } from '@/components/services/ProofCard';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { getPortfolioContent } from '@/lib/content';
import { automations, reels, services, socialFlow } from '@/lib/services';
import { site } from '@/lib/site';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Brand and social design, social media management, websites and web apps, automation, and reels by Beatrice Capule, a front-end developer and digital designer in the Philippines.',
  alternates: { canonical: '/services' },
};

const mail = `mailto:${site.email}?subject=${encodeURIComponent('Project inquiry')}`;

export default async function ServicesPage() {
  const { projects } = await getPortfolioContent();
  const bySlug = new Map(projects.map((p) => [p.slug, p]));

  return (
    <div id="top" className="min-h-dvh bg-bg text-ink">
      <SiteNav />

      <main className="page-in pt-[var(--nav-h)]">
        {/* Hero */}
        <section className="container-wide pt-[clamp(64px,11vw,160px)] pb-[clamp(64px,9vw,128px)]">
          <p data-reveal="fade" className="text-eyebrow m-0">
            Services
          </p>
          <h1 data-reveal="mask" className="m-0 mt-5 text-[clamp(44px,7.4vw,108px)] leading-[0.98] font-semibold tracking-[-0.045em]">
            <span className="line" style={{ ['--l' as string]: 0 }}>
              <span>I design it, build it,</span>
            </span>
            <span className="line" style={{ ['--l' as string]: 1.4 }}>
              <span className="text-[#86868b]">and make it work for you.</span>
            </span>
          </h1>
          <div className="mt-[clamp(40px,6vw,80px)] grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal style={{ ['--i' as string]: 4 }}>
              <p className="m-0 max-w-[46ch] text-lede text-body">
                One person for your brand visuals, your social media, your website, the automations behind it, and the reels that promote
                it, so nothing gets lost between handoffs.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={mail} className="btn btn-primary">
                  Start a project
                </a>
                <Link href="/#work" className="btn btn-ghost">
                  See my work
                </Link>
              </div>
            </div>
            <dl
              className="m-0 grid grid-cols-3 gap-6 border-t border-line pt-6 lg:col-span-5"
              data-reveal="fade"
              style={{ ['--i' as string]: 6 }}
            >
              {[
                ['4 years', 'of front-end experience'],
                [`${projects.length}`, 'projects in my portfolio'],
                ['Design + code', 'from one person'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[21px] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[26px]">{k}</dt>
                  <dd className="m-0 mt-1 text-[13px] text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Overview: what I do, with a jump to each service */}
        <section aria-labelledby="overview-title" className="border-t border-line">
          <div className="container-wide py-14 sm:py-16">
            <h2 id="overview-title" className="text-eyebrow m-0">
              What I do
            </h2>
            <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-3 p-0 lg:grid-cols-5">
              {services.map((service, i) => (
                <li key={service.id} className="last:col-span-2 lg:last:col-span-1">
                  <a
                    href={`#${service.id}`}
                    className="group flex h-full flex-col rounded-[var(--radius)] bg-panel p-4 no-underline sm:p-5 transition-colors hover:bg-line/70"
                  >
                    <span className="flex items-center justify-between text-[13px] text-muted tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                      <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink">
                        →
                      </span>
                    </span>
                    <span className="mt-3 font-wide text-[15px] leading-snug font-semibold text-ink sm:mt-4 sm:text-[17px]">
                      {service.title}
                    </span>
                    <span className="mt-2 hidden text-sm leading-relaxed text-muted sm:block">{service.short}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Services */}
        {services.map((service, i) => {
          const all = (service.projects ?? []).map((s) => bySlug.get(s)).filter((p) => p !== undefined);
          const proof = all.slice(0, 4);
          const more = all.length - proof.length;
          return (
            <section key={service.id} id={service.id} aria-labelledby={`${service.id}-title`} className="border-t border-line">
              <div className="grid container-wide grid-cols-[minmax(0,1fr)] gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
                <div className="lg:sticky lg:top-[calc(var(--nav-h)+32px)] lg:self-start">
                  <p className="m-0 text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                  <h2
                    id={`${service.id}-title`}
                    className="m-0 mt-3 font-wide text-[clamp(26px,3.4vw,42px)] leading-tight font-semibold tracking-[-0.02em]"
                  >
                    {service.title}
                  </h2>
                  <p className="m-0 mt-4 max-w-[44ch] text-lg leading-relaxed text-body">{service.pitch}</p>
                  <ul className="m-0 mt-6 list-none space-y-3 p-0">
                    {service.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-body">
                        <span aria-hidden="true" className="mt-[0.75em] h-px w-2.5 shrink-0 bg-line2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {service.tools.length ? (
                    <p className="m-0 mt-7 text-[15px] text-muted">
                      <span className="font-semibold text-ink">Tools </span>
                      {service.tools.join(', ')}
                    </p>
                  ) : null}
                </div>

                <div className="min-w-0">
                  {proof.length ? (
                    <>
                      <div
                        role="group"
                        aria-label={`Examples of ${service.title}`}
                        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0"
                      >
                        {proof.map((project) => (
                          <div key={project.slug} className="w-[80%] shrink-0 snap-start sm:w-auto">
                            <ProofCard project={project} />
                          </div>
                        ))}
                      </div>
                      <Link
                        href="/#work"
                        className="mt-5 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-accent-ink no-underline"
                      >
                        {more > 0 ? `See ${more} more in my portfolio` : 'See all my work'}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </>
                  ) : null}

                  {service.id === 'social' ? (
                    <ol aria-label="A month of social media management" className="m-0 list-none p-0">
                      {socialFlow.map(([step, body], k) => (
                        <li key={step} className="relative flex gap-5 pb-7 last:pb-0">
                          {k < socialFlow.length - 1 ? (
                            <span aria-hidden="true" className="absolute top-10 bottom-0 left-[19px] w-px bg-line" />
                          ) : null}
                          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-panel text-[13px] text-muted tabular-nums">
                            {k + 1}
                          </span>
                          <div className="pt-1.5">
                            <h3 className="m-0 font-wide text-lg font-semibold text-ink">{step}</h3>
                            <p className="m-0 mt-1 text-[15px] leading-relaxed text-body">{body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : null}

                  {service.id === 'automation' ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {automations.map((a) => (
                        <article key={a.title} className="flex flex-col rounded-[var(--radius)] bg-panel p-5">
                          <h3 className="m-0 font-wide text-[17px] leading-snug font-semibold">{a.title}</h3>
                          <p className="m-0 mt-2 text-sm leading-relaxed text-body">{a.body}</p>
                          <ol aria-label="How it flows" className="m-0 mt-auto flex list-none flex-wrap items-center gap-1.5 p-0 pt-4">
                            {a.steps.map((step, k) => (
                              <li key={step} className="flex items-center gap-1.5">
                                <span className="text-[13px] text-ink">{step}</span>
                                {k < a.steps.length - 1 ? (
                                  <span aria-hidden="true" className="text-[13px] text-muted">
                                    →
                                  </span>
                                ) : null}
                              </li>
                            ))}
                          </ol>
                        </article>
                      ))}
                    </div>
                  ) : null}

                  {service.id === 'reels' ? (
                    <>
                      <div
                        role="group"
                        aria-label="Reels"
                        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0"
                      >
                        {reels.map((reel) => (
                          <figure
                            key={reel.src}
                            className="m-0 w-[44%] shrink-0 snap-start overflow-hidden rounded-[var(--radius)] bg-panel sm:w-auto"
                          >
                            <video
                              className="block aspect-[9/16] h-auto w-full bg-well object-cover"
                              src={reel.src}
                              poster={reel.poster}
                              width={reel.width}
                              height={reel.height}
                              autoPlay
                              muted
                              loop
                              playsInline
                              controls
                              preload="metadata"
                              aria-label={reel.label}
                            />
                            <figcaption className="px-3 py-2.5 text-xs leading-snug text-muted">{reel.label}</figcaption>
                          </figure>
                        ))}
                      </div>
                      <Link
                        href="/work/euro-link-industrial"
                        className="mt-5 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-accent-ink no-underline"
                      >
                        See how the product reels were made <span aria-hidden="true">→</span>
                      </Link>
                    </>
                  ) : null}
                </div>
              </div>
            </section>
          );
        })}

        {/* How we'll work */}
        <section aria-labelledby="process-title" className="border-t border-line">
          <div className="container-wide py-16 sm:py-20">
            <h2 id="process-title" className="m-0 font-wide text-[clamp(26px,3.4vw,42px)] font-semibold tracking-[-0.02em]">
              How we’ll work
            </h2>
            <ol className="m-0 mt-10 grid list-none gap-6 p-0 md:grid-cols-3">
              {[
                ['Talk', 'You tell me the goal, the audience and the deadline. I ask the questions that shape the work.'],
                ['Make', 'I design and build in short rounds and share progress, so you can steer before anything is final.'],
                ['Launch', 'I launch, check it on every screen size, and hand over everything you need to keep it running.'],
              ].map(([title, body], k) => (
                <li key={title} className="rounded-[var(--radius)] bg-panel p-6">
                  <p className="m-0 text-[13px] text-muted tabular-nums">{String(k + 1).padStart(2, '0')}</p>
                  <h3 className="m-0 mt-3 font-wide text-xl font-semibold">{title}</h3>
                  <p className="m-0 mt-2 text-[15px] leading-relaxed text-body">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Call to action */}
        <section className="border-t border-line">
          <div className="flex container-wide flex-col items-start gap-6 py-20 sm:py-24 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="m-0 font-wide text-[clamp(30px,4.6vw,60px)] leading-none font-semibold tracking-[-0.03em]">
                Have something in mind?
              </h2>
              <p className="m-0 mt-4 max-w-[44ch] text-lg text-body">Tell me what you’re working on, and I’ll tell you how I can help.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={mail} className="btn btn-dark">
                Email me
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
