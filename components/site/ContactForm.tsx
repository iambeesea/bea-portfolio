'use client';

import { useRef, useState, useTransition } from 'react';
import { validateContact } from '@/lib/validation/contact';
import type { ContactResult } from '@/types/content';

type Props = { sendMessage: (form: FormData) => Promise<ContactResult> };

const field =
  'w-full rounded-[10px] border border-white/15 bg-white/[0.06] px-4 py-3 text-[16px] text-white placeholder:text-white/40 transition-colors duration-200 focus:border-white/50 focus:outline-none';

/** The contact form: checked in the browser first, then sent to the server action. */
export function ContactForm({ sendMessage }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<ContactResult | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <form
      ref={formRef}
      noValidate
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const check = validateContact(form);
        if (!check.ok) {
          setStatus(check);
          return;
        }
        startTransition(async () => {
          const result = await sendMessage(form);
          setStatus(result);
          if (result.ok) formRef.current?.reset();
        });
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-[13px] text-white/60">
          Name
          <input name="name" autoComplete="name" required className={field} placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-[13px] text-white/60">
          Email
          <input name="email" type="email" autoComplete="email" required className={field} placeholder="you@example.com" />
        </label>
      </div>
      <label className="grid gap-2 text-[13px] text-white/60">
        Message
        <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="Tell me what you have in mind…" />
      </label>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" disabled={pending} className="btn bg-white text-ink hover:bg-white/90 disabled:opacity-60">
          {pending ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" aria-live="polite" className={`m-0 text-[14px] ${status?.ok ? 'text-white' : 'text-[#ff9f8f]'}`}>
          {status?.message}
        </p>
      </div>
    </form>
  );
}
