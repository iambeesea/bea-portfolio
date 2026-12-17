import { Fragment, type ElementType } from 'react';

type Props = {
  as?: ElementType;
  lines: string[];
  className?: string;
  /** Stagger offset (in stagger steps) before the first line starts. */
  delay?: number;
  id?: string;
  /** Animate on first paint instead of on scroll (for text visible when the page opens). */
  load?: boolean;
  /** With load: words rise and turn upright one after another instead of whole lines. */
  words?: boolean;
};

/** Text between asterisks, e.g. 'meets *creativity.*', is set in the italic serif accent. */
function Accent({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <em key={i} className="accent">
            {part.slice(1, -1)}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}

/**
 * A headline whose lines rise from behind their own clip as it scrolls into view.
 * The full text stays in the DOM as normal text for screen readers and search.
 */
export function MaskText({ as: Tag = 'h2', lines, className = '', delay = 0, id, load = false, words = false }: Props) {
  if (words) {
    let w = 0;
    return (
      <Tag id={id} data-load="words" className={className} style={{ ['--i' as string]: delay }}>
        {lines.map((line, l) => (
          <span key={l} className="line">
            {line.split(' ').map((word, k, all) => (
              <Fragment key={k}>
                <span className="word">
                  <span style={{ ['--w' as string]: w++ }}>
                    <Accent text={word} />
                  </span>
                </span>
                {k < all.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </span>
        ))}
      </Tag>
    );
  }
  return (
    <Tag
      id={id}
      {...(load ? { 'data-load': 'mask' } : { 'data-reveal': 'mask' })}
      className={className}
      style={{ ['--i' as string]: delay }}
    >
      {lines.map((line, l) => (
        <span key={l} className="line" style={{ ['--l' as string]: l * 1.4 }}>
          <span>
            <Accent text={line} />
          </span>
        </span>
      ))}
    </Tag>
  );
}
