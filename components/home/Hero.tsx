import { MaskText } from '@/components/site/MaskText';

type Props = { currentRole?: { role: string; company: string } };

/** Typography-first introduction: name, purpose, a short line about the work, two actions. */
export function Hero({ currentRole }: Props) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <div className="container-wide pt-[calc(var(--nav-h)+clamp(72px,13vw,184px))] pb-[clamp(72px,10vw,140px)]">
        <p data-load="fade" className="m-0 text-[15px] font-medium tracking-[-0.01em] text-muted" style={{ ['--i' as string]: 1 }}>
          Software Developer &amp; Digital Designer
        </p>

        <MaskText as="h1" id="hero-title" lines={['Beatrice Capule.']} className="m-0 mt-5 text-display text-ink" delay={1} load />
        <MaskText
          as="p"
          lines={['Building digital experiences', 'with purpose.']}
          className="m-0 mt-3 text-[clamp(40px,6.4vw,92px)] leading-[1.02] font-semibold tracking-[-0.042em] text-[#86868b]"
          delay={2}
          load
        />

        <div className="mt-[clamp(48px,7vw,96px)] grid gap-10 lg:grid-cols-12 lg:items-end">
          <p data-load className="m-0 max-w-[34ch] text-lede text-body lg:col-span-6" style={{ ['--i' as string]: 4 }}>
            I bridge design and technology, from internal platforms and client websites to brand and social design, so what I make is
            thoughtful to use and solid underneath.
          </p>

          <div className="flex flex-col gap-8 lg:col-span-6 lg:items-end">
            <div data-load className="flex flex-wrap gap-3" style={{ ['--i' as string]: 5 }}>
              <a href="#work" className="btn btn-primary group">
                View selected work
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </a>
              <a href="#contact" className="btn btn-ghost">
                Get in touch
              </a>
            </div>
            <dl
              data-load="fade"
              className="m-0 grid grid-cols-2 gap-x-10 gap-y-1 text-[13px] text-muted lg:text-right"
              style={{ ['--i' as string]: 6 }}
            >
              {currentRole ? (
                <div>
                  <dt className="sr-only">Currently</dt>
                  <dd className="m-0">
                    <span className="text-ink">{currentRole.role}</span>
                    <br />
                    {currentRole.company}
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="sr-only">Based in</dt>
                <dd className="m-0">
                  <span className="text-ink">Based in the Philippines</span>
                  <br />
                  Open to new projects
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
