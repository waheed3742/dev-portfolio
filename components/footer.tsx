import { site } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto max-w-container px-6 py-16 md:px-12 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="fraunces-display text-5xl italic text-fg md:text-6xl">
              {site.name}
              <span className="text-accent">.</span>
            </div>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              {site.role} · {site.positioning}. Available for a small number
              of serious engagements.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-14 gap-y-3 md:grid-cols-2">
            <a href={`mailto:${site.email}`} className="link-underline text-sm text-fg">
              Email
            </a>
            {/* <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="link-underline text-sm text-fg">
              Book a call
            </a> */}
            <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="link-underline text-sm text-fg">
              LinkedIn
            </a>
            <a href={site.social.github} target="_blank" rel="noreferrer" className="link-underline text-sm text-fg">
              GitHub
            </a>
          </nav>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-3 px-6 py-6 font-mono text-[11px] tracking-wide text-soft md:flex-row md:items-center md:px-12">
          <span>© {year} {site.name}. All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {site.availability}
          </span>
        </div>
      </div>
    </footer>
  );
}
