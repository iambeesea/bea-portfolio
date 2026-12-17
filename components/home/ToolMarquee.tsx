const TOOLS = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Python',
  'Supabase',
  'Cloudflare Workers',
  'Vercel',
  'GoHighLevel',
  'Stripe',
  'Claude Code',
  'Claude API',
  'Expo',
  'Figma',
  'Photoshop',
  'Kling',
  'Nano Banana',
  'ElevenLabs',
];

/**
 * The tools from shipped work, drifting sideways like a logo strip. The list is
 * written twice so the loop is seamless; the copy is hidden from screen readers.
 * It pauses on hover and stands still with reduced motion.
 */
export function ToolMarquee() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="m-0 flex shrink-0 list-none items-center gap-[clamp(28px,4vw,56px)] p-0 pr-[clamp(28px,4vw,56px)]"
    >
      {TOOLS.map((t) => (
        <li key={t} className="text-[clamp(17px,1.6vw,22px)] font-semibold tracking-[-0.02em] whitespace-nowrap text-[#86868b]">
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Tools I’ve shipped with" className="border-y border-line py-[clamp(20px,2.6vw,32px)]">
      <div className="marquee flex overflow-hidden">
        <div className="marquee-track flex">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
