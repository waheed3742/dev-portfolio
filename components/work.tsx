import { work } from "@/lib/data";
import { Section } from "./section";
import { Reveal } from "./reveal";

export default function Work() {
  return (
    <Section
      id="work"
      num="03"
      label="Selected work"
      title={
        <>
          Four projects.
          <br className="hidden md:block" />{" "}
          <span className="italic text-muted">
            Each framed by the problem it solved.
          </span>
        </>
      }
    >
      <div className="space-y-px bg-hairline">
        {work.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <article className="grid gap-10 bg-bg p-8 md:grid-cols-[220px_1fr] md:gap-16 md:p-14">
              <header className="space-y-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="section-label">{p.year}</span>
                </div>
                <h3 className="fraunces-display text-h2 text-fg">{p.title}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-soft">
                  {p.role} · {p.region}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-hairline bg-surface/50 px-2.5 py-1 font-mono text-[11px] text-fg/75"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </header>

              <div className="space-y-8">
                <Block label="Problem" body={p.problem} />
                <Block label="Solution" body={p.solution} />
                <Block label="Impact" body={p.impact} accent />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Block({
  label,
  body,
  accent = false,
}: {
  label: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <div className="grid gap-2 md:grid-cols-[90px_1fr] md:gap-8">
      <div
        className={
          accent
            ? "section-label"
            : "font-mono text-[11px] uppercase tracking-[0.12em] text-soft pt-1"
        }
      >
        {accent ? label : label}
      </div>
      <p className={accent ? "text-lg leading-relaxed text-fg" : "leading-relaxed text-muted"}>
        {body}
      </p>
    </div>
  );
}
