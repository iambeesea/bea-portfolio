import Link from 'next/link';
import { PhotoBook } from '@/components/home/PhotoBook';
import { MaskText } from '@/components/site/MaskText';
import type { Project } from '@/types/content';

/** Section 07: UI/UX, social and brand design, as a photobook to page through. */
export function DesignWork({ projects }: { projects: Project[] }) {
  return (
    <section id="design" aria-labelledby="design-title" className="section-y border-t border-line">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal="fade" className="text-eyebrow m-0">
              Design & branding
            </p>
            <MaskText
              id="design-title"
              lines={['Made to the brand,', 'down to the *pixel.*']}
              className="m-0 mt-4 text-headline"
              delay={1}
            />
          </div>
          <Link
            data-reveal="fade"
            href="/work/design"
            className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-accent-ink"
            style={{ ['--i' as string]: 2 }}
          >
            See design work
            <span aria-hidden="true" className="arrow">
              →
            </span>
          </Link>
        </div>

        <div className="mt-[clamp(40px,5vw,64px)]" data-reveal="fade">
          <PhotoBook slugs={projects.map((p) => p.slug)} />
        </div>
      </div>
    </section>
  );
}
