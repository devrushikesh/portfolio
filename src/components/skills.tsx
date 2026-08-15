import { skillGroups } from "@/lib/data";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Deep enough to own a system, broad enough to ship one."
      description="Not a flat list of logos — grouped by where I actually apply them."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal
            key={group.id}
            delay={(i % 3) * 0.08}
            className={cn(group.highlight && "sm:col-span-2 lg:col-span-3")}
          >
            <div
              className={cn(
                "group relative h-full overflow-hidden rounded-xl border bg-elevated p-6 transition-all duration-300 hover:-translate-y-0.5",
                group.highlight
                  ? "border-accent/40 hover:border-accent/60"
                  : "border-border hover:border-fg-faint/50",
              )}
            >
              <div
                className={cn(
                  "pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100",
                  group.highlight ? "bg-accent-glow" : "bg-sunken",
                )}
              />
              <div
                className={cn(
                  "flex items-baseline justify-between",
                  group.highlight && "lg:items-center",
                )}
              >
                <div className={cn(group.highlight && "lg:flex lg:gap-8")}>
                  <p className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div className={cn(group.highlight && "lg:mt-0")}>
                    <h3
                      className={cn(
                        "mt-1 flex items-center gap-2 text-lg font-semibold tracking-tight text-fg",
                        group.highlight && "lg:text-xl",
                      )}
                    >
                      {group.title}
                      {group.highlight ? (
                        <span className="rounded-full border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                          Primary focus
                        </span>
                      ) : null}
                    </h3>
                  </div>
                </div>
              </div>

              <div className={cn(group.highlight && "lg:flex lg:items-start lg:gap-8")}>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed text-fg-muted",
                    group.highlight && "lg:mt-1 lg:max-w-xs",
                  )}
                >
                  {group.blurb}
                </p>
                <ul
                  className={cn(
                    "mt-4 flex flex-wrap gap-2",
                    group.highlight && "lg:mt-0 lg:flex-1 lg:justify-end",
                  )}
                >
                  {group.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-border bg-sunken px-2.5 py-1 font-mono text-xs text-fg-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
