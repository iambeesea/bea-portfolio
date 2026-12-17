'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

/**
 * A small floating "get in touch" pill for recruiters. It slides up once the
 * page's opening section has scrolled away, and hides again while the contact
 * section or the footer is on screen, so it never covers what it points to.
 */
export function HireBar() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const targets = [document.getElementById('contact'), document.querySelector('footer')].filter((el): el is HTMLElement => !!el);
    const seen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setAtEnd(seen.size > 0);
    });
    targets.forEach((t) => observer.observe(t));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [pathname]);

  const shown = past && !atEnd;
  const href = pathname === '/' ? '#contact' : '/#contact';

  return (
    <div
      aria-hidden={!shown}
      className={`hire-bar fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 md:justify-end md:px-6 ${shown ? 'is-shown' : ''}`}
    >
      <div className="flex items-center gap-3 rounded-full border border-black/5 bg-white/80 py-1.5 pr-1.5 pl-4 shadow-[0_10px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl backdrop-saturate-150">
        <span className="hidden items-center gap-2 text-[13px] text-body sm:inline-flex">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#30d158] opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-[#30d158]" />
          </span>
          {site.availability || 'Available for work'}
        </span>
        <Link href={href} tabIndex={shown ? 0 : -1} className="btn btn-primary group min-h-10 px-4 text-[14px]">
          Get in touch
          <span aria-hidden="true" className="arrow">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
