import Image from 'next/image';
import { LazyVideo } from '@/components/site/LazyVideo';

const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/**
 * A project picture or short video that fills its (positioned) parent.
 * Videos play muted and looped once they near the screen, like a moving screenshot; their poster is the
 * matching still in /images/projects when one exists.
 */
export function Media({ src, alt, sizes, className = '', priority = false }: Props) {
  if (isVideo(src)) {
    const poster = src.replace('/videos/', '/images/projects/').replace(/\.(mp4|webm|mov)$/i, '.webp');
    return <LazyVideo className={`absolute inset-0 size-full object-cover ${className}`} src={src} poster={poster} aria-label={alt} />;
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
}
