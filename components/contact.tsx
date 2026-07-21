import { Section } from "./section";
import { Reveal } from "./reveal";

export default function Contact() {
  return (
    <Section id="contact" num="05" label="Availability">
      <Reveal>
        <div className="grid gap-14 md:grid-cols-[1.2fr_1fr] md:gap-20">
          <div>
            <h2 className="fraunces-display text-h2 text-fg">
              If it&apos;s a{" "}
              <span className="italic text-accent">serious project</span>,
              <br className="hidden md:block" /> I can help shape it.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              I work best with teams that have a real product problem, a stack
              that needs senior ownership, and a clear delivery window. Project
              discussions, proposal details, and scheduling stay inside the
              hiring platform until a contract is active.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-fg px-7 py-4 text-base font-medium text-bg transition-all hover:-translate-y-0.5 hover:bg-accent"
              >
                Review case studies
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M3 9L9 3M9 3H4M9 3V8"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-full border border-fg/20 px-7 py-4 text-base font-medium text-fg transition-colors hover:border-fg/40"
              >
                View experience
              </a>
            </div>
          </div>

          <aside className="space-y-8 border-t border-hairline pt-10 md:border-l md:border-t-0 md:pl-14 md:pt-0">
            <Info label="Project fit" value="SaaS, fintech, legal-tech, dashboards, APIs, integrations" />
            <Info label="Engagement style" value="Fixed scopes, weekly demos, focused delivery windows" />
            <Info label="Primary stack" value="Laravel, Node, React, Next.js, MySQL, PostgreSQL, AWS" />
            <div className="border-t border-hairline pt-8">
              <div className="eyebrow mb-2">Communication</div>
              <p className="text-sm text-fg">Pre-contract conversations stay on the hiring platform.</p>
              <p className="mt-1 text-sm text-muted">
                Working hours overlap with EU &amp; UK mornings.
              </p>
            </div>
          </aside>
        </div>
      </Reveal>
    </Section>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="eyebrow mb-2">{label}</div>
      <p className="text-[17px] leading-relaxed text-fg">{value}</p>
    </div>
  );
}
