import Image from 'next/image';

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
 * Videos play muted and looped, like a moving screenshot; their poster is the
 * matching still in /images/projects when one exists.
 */
export function Media({ src, alt, sizes, className = '', priority = false }: Props) {
  if (isVideo(src)) {
    const poster = src.replace('/videos/', '/images/projects/').replace(/\.(mp4|webm|mov)$/i, '.webp');
    return (
      <video
        className={`absolute inset-0 size-full object-cover ${className}`}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
      />
    );
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
}
