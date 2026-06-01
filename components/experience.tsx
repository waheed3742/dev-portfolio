import { experience } from "@/lib/data";
import { Section } from "./section";
import { Reveal } from "./reveal";

export default function Experience() {
  return (
    <Section
      id="experience"
      num="04"
      label="Experience"
      title={
        <>
          Five years.{" "}
          <span className="italic text-muted">
            Agencies, startups, and independent work.
          </span>
        </>
      }
    >
      <ol className="divide-y divide-hairline border-y border-hairline">
        {experience.map((e, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <li className="grid gap-6 py-10 md:grid-cols-[240px_1fr] md:gap-16 md:py-14">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-soft tabular-nums">
                  {String(experience.length - i).padStart(2, "0")}
                </span>
                <span className="font-mono text-sm font-medium text-fg">
                  {e.period}
                </span>
              </div>
              <div className="space-y-3">
                <h3 className="fraunces-display text-h3 text-fg">{e.title}</h3>
                <p className="max-w-2xl leading-relaxed text-muted">{e.copy}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
