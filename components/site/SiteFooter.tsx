import Link from 'next/link';
import { site } from '@/lib/site';

/** Minimal footer: wordmark, the main destinations, copyright and back to top. */
export function SiteFooter({ dark = false }: { dark?: boolean }) {
  const tone = dark ? 'bg-deep text-white/60 border-white/10' : 'bg-bg text-muted border-line';
  const link = dark ? 'hover:text-white' : 'hover:text-ink';
  return (
    <footer className={`border-t ${tone}`}>
      <div className="container-wide flex flex-col gap-6 py-10 text-[13px] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className={dark ? 'font-semibold text-white' : 'font-semibold text-ink'}>Beatrice Capule</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/work" className={`transition-colors ${link}`}>
            Work
          </Link>
          <Link href="/ai-studio" className={`transition-colors ${link}`}>
            AI Studio
          </Link>
          <Link href="/work/ai-videos" className={`transition-colors ${link}`}>
            AI Videos
          </Link>
          <Link href="/services" className={`transition-colors ${link}`}>
            Services
          </Link>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={`transition-colors ${link}`}>
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className={`transition-colors ${link}`}>
            GitHub
          </a>
          <a href="#top" className={`group inline-flex items-center gap-1.5 transition-colors ${link}`}>
            Back to top
            <span aria-hidden="true" className="arrow inline-block -rotate-90">
              →
            </span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
