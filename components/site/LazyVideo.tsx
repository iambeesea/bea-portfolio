'use client';

import { useEffect, useRef } from 'react';

type Props = React.VideoHTMLAttributes<HTMLVideoElement> & { src: string };

/**
 * A muted, looping clip that downloads only when it comes near the screen and
 * pauses when it leaves. Until then the poster stands in, so a page full of
 * reels doesn't download every video up front.
 */
export function LazyVideo({ src, ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute('src')) video.setAttribute('src', src);
          if (!reduced) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return <video ref={ref} muted loop playsInline preload="none" {...rest} />;
}
