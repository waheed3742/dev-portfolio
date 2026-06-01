import { skills } from "@/lib/data";
import { Section } from "./section";
import { Reveal } from "./reveal";

export default function Skills() {
  return (
    <Section
      id="skills"
      num="02"
      label="Skills"
      title={
        <>
          A stack chosen for <span className="italic text-accent">ownership</span>,
          <br className="hidden md:block" /> not resume padding.
        </>
      }
    >
      <div className="grid gap-px bg-hairline md:grid-cols-2">
        {skills.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <div className="flex h-full flex-col gap-5 bg-bg p-8 md:p-12">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs text-soft">§{s.id}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-soft">
                  {s.stack.length} tools
                </span>
              </div>

              <h3 className="fraunces-display text-h3 text-fg">{s.group}</h3>

              <p className="leading-relaxed text-muted">{s.copy}</p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {s.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-hairline bg-surface/50 px-2.5 py-1 font-mono text-[11px] text-fg/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
