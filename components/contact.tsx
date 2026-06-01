import { site } from "@/lib/data";
import { Section } from "./section";
import { Reveal } from "./reveal";

export default function Contact() {
  return (
    <Section id="contact" num="05" label="Contact">
      <Reveal>
        <div className="grid gap-14 md:grid-cols-[1.2fr_1fr] md:gap-20">
          <div>
            <h2 className="fraunces-display text-h2 text-fg">
              If it&apos;s a{" "}
              <span className="italic text-accent">serious project</span>,
              <br className="hidden md:block" /> let&apos;s talk about it.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Tell me the shape of the problem, the stack you&apos;re on, and when
              it needs to ship. If we&apos;re a fit, you&apos;ll have a scoped
              proposal within 48 hours. If we&apos;re not, I&apos;ll point you
              to someone who is.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-3">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-fg px-7 py-4 text-base font-medium text-bg transition-all hover:-translate-y-0.5 hover:bg-accent"
              >
                Book an intro call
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
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-fg/20 px-7 py-4 text-base font-medium text-fg transition-colors hover:border-fg/40"
              >
                Email directly
              </a>
            </div>
          </div>

          <aside className="space-y-8 border-t border-hairline pt-10 md:border-l md:border-t-0 md:pl-14 md:pt-0">
            <Row label="Email" value={site.email} href={`mailto:${site.email}`} />
            <Row label="Booking" value="cal.com/waheed.dev" href={site.bookingUrl} />
            <Row label="LinkedIn" value="muhammad-waheed" href={site.social.linkedin} />
            <Row label="GitHub" value="waheed3742" href={site.social.github} />
            <div className="border-t border-hairline pt-8">
              <div className="eyebrow mb-2">Response time</div>
              <p className="text-sm text-fg">{site.responseTime}.</p>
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

function Row({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <div>
      <div className="eyebrow mb-2">{label}</div>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className="link-underline text-[17px] text-fg"
      >
        {value}
      </a>
    </div>
  );
}
