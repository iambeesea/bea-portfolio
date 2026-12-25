import { RoleRotator } from '@/components/home/RoleRotator';
import { ScratchCard } from '@/components/home/ScratchCard';
import { MaskText } from '@/components/site/MaskText';
import { site } from '@/lib/site';

type Props = { currentRole?: { role: string; company: string } };

/** Typography-first introduction: who I am, the three disciplines, one line about the work, two ways in, and a scratch card hiding my portrait. */
export function Hero({ currentRole }: Props) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip">
      <div className="container-wide grid pt-[calc(var(--nav-h)+clamp(64px,8vw,112px))] pb-[clamp(56px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-x-[clamp(32px,4vw,64px)]">
        <div>
          <MaskText
            as="h1"
            id="hero-title"
            lines={['Where technology', 'meets *creativity.*']}
            className="m-0 text-display text-ink lg:text-[clamp(70px,7.05vw,118px)]"
            delay={1}
            load
          />
          <p
            data-load="fade"
            className="m-0 mt-6 text-[clamp(19px,2vw,26px)] leading-snug font-semibold tracking-[-0.02em] text-muted"
            style={{ ['--i' as string]: 3 }}
          >
            <RoleRotator
              lines={[
                'Software Developer · AI Automation · Digital Creative',
                'AI Developer · Internal Tools · LLM Features',
                'Shopify Developer · DTC Funnels · Tech Operations',
              ]}
            />
          </p>
        </div>

        <div data-load="fade" className="order-last mt-16 lg:order-none lg:mt-0" style={{ ['--i' as string]: 4 }}>
          <ScratchCard
            src="/images/bea-sablay.jpg"
            alt="Beatrice Capule smiling, in a cream Filipiniana top with her University of the Philippines sablay"
          />
        </div>

        <div className="mt-[clamp(40px,5vw,72px)] grid gap-10 lg:col-span-2 lg:grid-cols-12 lg:items-end">
          <p data-load className="m-0 max-w-[34ch] text-lede text-body lg:col-span-6" style={{ ['--i' as string]: 4 }}>
            I design, develop and automate digital experiences, from business systems and client websites to AI-made product films.
          </p>

          <div className="flex flex-col gap-8 lg:col-span-6 lg:items-end">
            <div data-load className="flex flex-wrap gap-3" style={{ ['--i' as string]: 5 }}>
              <a href="#work" className="btn btn-primary group">
                Explore my work
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </a>
              <a href="#why" className="btn btn-ghost group">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M2.5 1v10l8-5z" />
                </svg>
                Why hire me?
                <span className="font-normal text-muted">
                  <span aria-hidden="true">0:27</span>
                  <span className="sr-only">27-second film</span>
                </span>
              </a>
            </div>
            <dl
              data-load="fade"
              className="m-0 grid grid-cols-2 gap-x-10 gap-y-1 text-[13px] text-muted lg:text-right"
              style={{ ['--i' as string]: 6 }}
            >
              {currentRole ? (
                <div>
                  <dt className="sr-only">Most recent role</dt>
                  <dd className="m-0">
                    <span className="text-ink">Previously {currentRole.role}</span>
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
                  {site.availability ? `${site.availability} · Remote` : 'Remote-ready'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
