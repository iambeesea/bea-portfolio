const STEPS = [
  { title: 'Ad or website form', note: 'A lead comes in' },
  { title: 'Webhook', note: 'Checked and passed on' },
  { title: 'GoHighLevel CRM', note: 'Contact and pipeline card' },
  { title: 'Command center', note: 'Leads, appointments, revenue' },
  { title: 'Client report', note: 'Leads to revenue, monthly' },
];

/**
 * How a lead moves through the systems I built, as connected steps. A light
 * travels along each connector in turn once the diagram is on screen.
 */
export function LeadFlow() {
  return (
    <figure className="m-0" data-reveal="fade">
      <ol className="flow m-0 grid list-none gap-3 p-0 md:grid-cols-5 md:gap-0">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flow-step relative flex md:flex-col md:items-center" style={{ ['--i' as string]: i }}>
            <div className="flow-node relative z-10 flex w-full items-center gap-4 rounded-[var(--radius)] border border-line bg-white p-4 md:w-[calc(100%-28px)] md:flex-col md:items-start md:gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-panel text-[12px] font-semibold text-ink tabular-nums">
                {i + 1}
              </span>
              <span>
                <span className="block text-[15px] leading-snug font-semibold tracking-[-0.01em] text-ink">{s.title}</span>
                <span className="mt-0.5 block text-[13px] text-muted">{s.note}</span>
              </span>
            </div>
            {i < STEPS.length - 1 ? <span aria-hidden="true" className="flow-link" /> : null}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-[13px] text-muted">
        How a lead moves through systems I built for an agency and its clients.
      </figcaption>
    </figure>
  );
}
