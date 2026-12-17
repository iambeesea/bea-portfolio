import type { Metadata } from 'next';
import Link from 'next/link';
import { MaskText } from '@/components/site/MaskText';
import { Media } from '@/components/site/Media';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { VideoGallery } from '@/components/video/VideoGallery';
import { Automations } from '@/components/work/Automations';
import { getPortfolioContent } from '@/lib/content';
import { aiTools, videos } from '@/lib/work';

export const revalidate = 300;

const title = 'AI Studio — AI Video, AI Imagery & AI-Assisted Development';
const description =
  'How Beatrice Capule uses AI: AI-made product films with Kling, Nano Banana and ElevenLabs, and AI-assisted software development and automation with Claude Code and the Claude API.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/ai-studio' },
  openGraph: {
    title,
    description,
    url: '/ai-studio',
    images: [{ url: '/og/ai-studio.jpg', width: 1200, height: 630, alt: 'AI Studio' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/ai-studio.jpg'] },
};

export default async function AiStudioPage() {
  const { projects } = await getPortfolioContent();
  const euroLink = projects.find((p) => p.slug === 'euro-link-industrial');
  const aiFilms = videos.filter((v) => v.ai);

  return (
    <>
      <SiteNav dark />
      <main id="top" className="page-in">
        {/* Hero */}
        <header className="relative overflow-hidden bg-black text-white">
          <div className="container-wide pt-[calc(var(--nav-h)+clamp(56px,9vw,128px))] pb-[clamp(56px,8vw,112px)]">
            <p data-load="fade" className="text-eyebrow m-0 text-white/60">
              AI Studio
            </p>
            <MaskText as="h1" lines={['Intelligence', 'meets *imagination.*']} className="m-0 mt-4 text-display" delay={1} load />
            <p data-load className="m-0 mt-8 max-w-[50ch] text-lede text-white/75" style={{ ['--i' as string]: 2 }}>
              I use AI in two places: to produce films and visuals for brands, and to build software faster without lowering the bar on how
              it’s reviewed, tested and shipped.
            </p>
            <nav data-load="fade" aria-label="On this page" className="mt-10 chips-dark" style={{ ['--i' as string]: 3 }}>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                <li>
                  <a href="#video" className="chip">
                    AI video production
                  </a>
                </li>
                <li>
                  <a href="#imagery" className="chip">
                    AI imagery
                  </a>
                </li>
                <li>
                  <a href="#development" className="chip">
                    AI development & automation
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* 01 Video */}
        <section id="video" aria-labelledby="video-title" className="bg-black pb-[clamp(88px,12vw,168px)] text-white">
          <div className="container-wide">
            <div className="grid gap-8 border-t border-white/15 pt-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="m-0 text-[13px] text-white/55 tabular-nums">01</p>
                <h2 id="video-title" className="m-0 mt-2 text-title">
                  AI video production
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="m-0 text-[19px] leading-relaxed text-white/80">
                  Product films for social media: I write the script and shot plan, generate scenes around the real product, add an AI
                  voice-over, then edit with captions and motion graphics.
                </p>
                <ToolList label="Tools I’ve used" items={aiTools.creative} dark />
              </div>
            </div>
            <div className="mx-auto mt-[clamp(48px,7vw,96px)] max-w-[1100px]">
              <VideoGallery videos={aiFilms} layout="stage" dark autoplayLead />
            </div>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/work/ai-videos" className="btn btn-light group">
                View all videos
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </Link>
              <Link href="/work/euro-link-industrial" className="btn btn-ghost-dark">
                Read the case study
              </Link>
            </div>
          </div>
        </section>

        {/* 02 Imagery */}
        <section id="imagery" aria-labelledby="imagery-title" className="section-y">
          <div className="container-wide grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="m-0 text-[13px] text-muted tabular-nums">02</p>
              <h2 id="imagery-title" className="m-0 mt-2 text-title text-ink">
                AI imagery
              </h2>
              <p className="m-0 mt-6 text-[19px] leading-relaxed text-body">
                Product scenes and brand visuals made with AI image tools, composed around a client’s real product renders so the product
                itself is never invented.
              </p>
              <ul className="m-0 mt-6 grid list-none gap-2 p-0 text-[15px] text-body">
                <li>Product visualisation in lifestyle settings</li>
                <li>Scenes and backgrounds for video</li>
                <li>Advertising creatives for social media</li>
              </ul>
              <ToolList label="Tool I’ve used" items={['Nano Banana']} />
              <p className="m-0 mt-8 text-[13px] text-muted">Standalone AI image work is still being added to this portfolio.</p>
            </div>
            <div className="lg:col-span-7">
              {euroLink?.thumbnailUrl ? (
                <figure className="m-0">
                  <div data-reveal="image" className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] bg-panel">
                    <Media
                      src={euroLink.thumbnailUrl}
                      alt="Euro Link Industrial reels: AI-made scenes around the real battery render"
                      sizes="(max-width: 1024px) 94vw, 56vw"
                    />
                  </div>
                  <figcaption className="mt-3 text-[13px] text-muted">Euro Link Industrial, scenes from the product reels.</figcaption>
                </figure>
              ) : null}
            </div>
          </div>
        </section>

        {/* 03 Development */}
        <section id="development" aria-labelledby="dev-title" className="section-y border-t border-line bg-panel">
          <div className="container-wide">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="m-0 text-[13px] text-muted tabular-nums">03</p>
                <h2 id="dev-title" className="m-0 mt-2 text-title text-ink">
                  AI-powered development & automation
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="m-0 text-[19px] leading-relaxed text-body">
                  I build with Claude Code, from client websites to internal tools. AI speeds up the typing; I still own the design of the
                  system, review every change, write the tests, and run acceptance audits against the requirements before anything ships.
                </p>
                <ul className="m-0 mt-6 grid list-none gap-2 p-0 text-[15px] text-body sm:grid-cols-2">
                  <li>AI-assisted full-stack development</li>
                  <li>Claude API features inside internal tools</li>
                  <li>AI chat agents for lead qualification</li>
                  <li>Workflow automation and integrations</li>
                </ul>
                <ToolList label="Tools I use" items={[...aiTools.development, 'GoHighLevel AI agents', 'Git & GitHub']} />
              </div>
            </div>
            <div className="mt-[clamp(48px,7vw,96px)]">
              <Automations limit={4} />
            </div>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/work/automation" className="btn btn-primary group">
                See automation work
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </Link>
              <Link href="/work/applications" className="btn btn-ghost">
                See software & apps
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function ToolList({ label, items, dark = false }: { label: string; items: string[]; dark?: boolean }) {
  return (
    <p className={`m-0 mt-6 text-[15px] ${dark ? 'text-white/60' : 'text-muted'}`}>
      <span className={`font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{label}: </span>
      {items.join(', ')}
    </p>
  );
}
