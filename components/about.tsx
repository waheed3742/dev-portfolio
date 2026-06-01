import { Section } from "./section";
import { Reveal } from "./reveal";
import { site } from "@/lib/data";

export default function About() {
  return (
    <Section
      id="about"
      num="01"
      label="About"
      title={
        <>
          I work with teams that need
          <br className="hidden md:block" /> the{" "}
          <span className="italic text-accent">whole stack owned</span>, not divided.
        </>
      }
    >
      <div className="grid gap-14 md:grid-cols-[1fr_1fr] md:gap-24">
        <Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-muted md:text-[19px]">
            <p>
              I&apos;m {site.firstName} — a full-stack engineer who&apos;s spent the
              last five years building the systems that actually run businesses.
              Billing backends, multi-tenant SaaS platforms, integration layers,
              and the production APIs everything else hangs off.
            </p>
            <p>
              My range is deliberate. Laravel on the server, the MERN stack on
              interfaces and integrations — which means I can take an idea from
              schema to shipped product without handing off between specialists.
              Most clients bring me in for the full cycle: discovery,
              architecture, build, and the six months after launch when the real
              work happens.
            </p>
            <p>
              I take on one or two engagements at a time, on fixed scopes, with a
              weekly demo cadence.{" "}
              <span className="text-fg">
                Fewer projects, shipped better — that&apos;s the model.
              </span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <aside className="relative">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-sm border border-hairline bg-surface">
              {/* Replace with a real headshot at public/photo.jpg (800×1000 recommended). */}
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface via-bg to-surface">
                <span className="fraunces-display text-[140px] italic leading-none text-accent/30">
                  M
                  <span className="text-fg/10">W</span>
                </span>
              </div>
              <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-soft">
                Lahore · UTC+5
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-6 border-t border-hairline pt-6 md:mt-8 md:pt-8">
              <div>
                <div className="eyebrow mb-2">Currently</div>
                <p className="text-sm text-fg">
                  Two active engagements. One slot opens next month.
                </p>
              </div>
              <div>
                <div className="eyebrow mb-2">Based in</div>
                <p className="text-sm text-fg">
                  Pakistan · overlapping cleanly with EU &amp; UK mornings.
                </p>
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
