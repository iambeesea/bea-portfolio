import Link from 'next/link';
import { ContactForm } from '@/components/site/ContactForm';
import { CopyEmail } from '@/components/site/CopyEmail';
import { MaskText } from '@/components/site/MaskText';
import { site } from '@/lib/site';
import type { ContactResult } from '@/types/content';

const out = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** The closing section: one clear invitation, direct links, and the message form. */
export function Contact({ sendMessage }: { sendMessage: (form: FormData) => Promise<ContactResult> }) {
  const links = [
    { label: 'LinkedIn', href: site.linkedin, ext: true },
    { label: 'GitHub', href: site.github, ext: true },
    { label: 'Résumé', href: site.resume, ext: true, note: '(PDF)' },
    { label: 'Book a 30-minute call', href: site.calendly, ext: true },
    { label: 'Services', href: '/services', ext: false },
  ];

  return (
    <section id="contact" data-nav-dark aria-labelledby="contact-title" className="bg-deep text-white">
      <div className="container-wide section-y grid gap-[clamp(48px,7vw,112px)] lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p data-reveal="fade" className="m-0 text-[13px] font-semibold text-white/55">
            Contact
          </p>
          <MaskText
            id="contact-title"
            lines={['Let’s build', 'something', '*meaningful.*']}
            className="m-0 mt-4 text-headline text-white"
            delay={1}
          />
          <p data-reveal className="m-0 mt-8 max-w-[38ch] text-lede text-white/70" style={{ ['--i' as string]: 3 }}>
            Have an idea, an opportunity or a project in mind? I’d love to hear about it.
          </p>
          <ul
            data-reveal="fade"
            className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0"
            style={{ ['--i' as string]: 3 }}
            aria-label="Reach out about"
          >
            {['Full-time and contract roles', 'Project collaborations', 'Freelance projects'].map((t) => (
              <li key={t} className="rounded-full border border-white/18 px-3 py-1 text-[13px] text-white/75">
                {t}
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-3" style={{ ['--i' as string]: 4 }}>
            <a href={`mailto:${site.email}`} className="btn btn-primary">
              {site.email}
            </a>
            <CopyEmail email={site.email} className="btn border border-white/20 text-white hover:border-white/60" />
          </div>

          <ul className="m-0 mt-12 grid list-none gap-0 border-t border-white/12 p-0 sm:max-w-md">
            {links.map((l, i) => (
              <li key={l.label} data-reveal="fade" style={{ ['--i' as string]: 4 + i }}>
                {l.ext ? (
                  <a
                    href={l.href}
                    {...out}
                    className="group flex min-h-14 items-center justify-between border-b border-white/12 text-[17px] text-white/85 transition-colors hover:text-white"
                  >
                    <span>
                      {l.label} {l.note ? <span className="text-white/45">{l.note}</span> : null}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <span aria-hidden="true" className="arrow arrow-up text-white/50">
                      ↗
                    </span>
                  </a>
                ) : (
                  <Link
                    href={l.href}
                    className="group flex min-h-14 items-center justify-between border-b border-white/12 text-[17px] text-white/85 transition-colors hover:text-white"
                  >
                    {l.label}
                    <span aria-hidden="true" className="arrow text-white/50">
                      →
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:pt-[clamp(0px,6vw,92px)]" data-reveal style={{ ['--i' as string]: 3 }}>
          <h3 className="m-0 text-[21px] font-semibold tracking-[-0.02em]">Send a message</h3>
          <p className="m-0 mt-2 mb-8 text-[15px] text-white/55">It comes straight to my inbox.</p>
          <ContactForm sendMessage={sendMessage} />
        </div>
      </div>
    </section>
  );
}
