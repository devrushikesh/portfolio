import { notes } from "@/lib/data";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ChevronRightIcon } from "@/components/icons";

function isConfigured(href: string) {
  return Boolean(href) && !href.startsWith("[");
}

export function Notes() {
  return (
    <Section
      id="notes"
      eyebrow="Notes"
      title="Writing about what I've shipped."
      description="Short technical write-ups — the trade-offs that aren't obvious until you hit them."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((note, i) => (
          <Reveal key={note.id} delay={i * 0.08} className="h-full">
            <article className="group flex h-full flex-col rounded-xl border border-border bg-elevated p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-fg-faint/50">
              <div className="flex items-center gap-3 font-mono text-[11px] text-fg-faint">
                <span>{note.date}</span>
                <span aria-hidden="true">·</span>
                <span>{note.readTime}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-fg">
                {note.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                {note.excerpt}
              </p>
              <div className="mt-auto pt-5">
                {isConfigured(note.href) ? (
                  <a
                    href={note.href}
                    className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    Read
                    <ChevronRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-fg-faint">
                    Link — add in src/lib/data.ts
                  </span>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
