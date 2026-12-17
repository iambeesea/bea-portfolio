import Link from 'next/link';
import { MaskText } from '@/components/site/MaskText';
import { VideoGallery } from '@/components/video/VideoGallery';
import { videos } from '@/lib/work';

/**
 * The cinematic break in the page: a black stage that opens up as it scrolls
 * in, with the AI product films. Only the centre film plays, muted, while the
 * stage is on screen; the rest wait for a hover or a tap.
 */
export function Showreel() {
  const films = videos.filter((v) => v.ai);
  if (!films.length) return null;

  return (
    <section id="ai-video" data-nav-dark aria-labelledby="ai-video-title" className="stage-open bg-black text-white">
      <div className="container-wide py-[clamp(88px,12vw,168px)]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-reveal="fade" className="text-eyebrow m-0 text-white/60">
              AI video
            </p>
            <MaskText id="ai-video-title" lines={['AI-powered', '*storytelling.*']} className="m-0 mt-4 text-headline" delay={1} />
          </div>
          <div className="lg:col-span-5" data-reveal style={{ ['--i' as string]: 2 }}>
            <p className="m-0 text-[19px] leading-relaxed text-white/75">
              Blending AI, cinematic direction and real product detail to bring a brand’s story to life, from script to final edit.
            </p>
          </div>
        </div>

        <div className="relative mx-auto mt-[clamp(56px,8vw,104px)] max-w-[1100px]">
          <div aria-hidden="true" className="stage-glow" />
          <div className="relative">
            <VideoGallery videos={films} layout="stage" dark autoplayLead />
          </div>
        </div>

        <div data-reveal="fade" className="mt-[clamp(48px,6vw,80px)] flex flex-wrap items-center justify-center gap-3">
          <Link href="/work/ai-videos" className="btn btn-light group">
            View AI videos
            <span aria-hidden="true" className="arrow">
              →
            </span>
          </Link>
          <Link href="/ai-studio" className="btn btn-ghost-dark">
            Visit the AI Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
