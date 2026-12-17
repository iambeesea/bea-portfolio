import Image from 'next/image';

type Screen = { src: string; alt: string };

/**
 * An iPhone frame drawn in CSS: titanium edge, black bezel, Dynamic Island
 * and a status bar, with one or more screens inside. With several screens,
 * `active` picks the one on show and the others cross-fade out.
 */
export function PhoneMockup({
  screens,
  active = 0,
  sizes = '(max-width: 768px) 70vw, 360px',
  priority = false,
  className = '',
}: {
  screens: Screen[];
  active?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span className="phone-time">9:41</span>
          <span className="phone-island" />
          <span className="phone-icons">
            <svg viewBox="0 0 18 12" width="17" height="11">
              <rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor" />
              <rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor" />
              <rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor" />
              <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" />
            </svg>
            <svg viewBox="0 0 26 12" width="25" height="12">
              <rect x="0.5" y="0.5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity="0.45" />
              <rect x="2.5" y="2.5" width="16" height="7" rx="2" fill="currentColor" />
              <rect x="23.5" y="4" width="1.8" height="4" rx="0.9" fill="currentColor" opacity="0.45" />
            </svg>
          </span>
        </div>
        <div className="phone-viewport">
          {screens.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={i === active ? s.alt : ''}
              aria-hidden={i === active ? undefined : true}
              width={786}
              height={1704}
              sizes={sizes}
              priority={priority && i === 0}
              className={`phone-shot ${i === active ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
