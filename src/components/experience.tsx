import { experience, profile } from "@/lib/data";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/icons";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Building it myself, end to end."
      description="Independent work and education — real systems owned from idea to deploy."
    >
      <div className="relative">
        <div
          className="absolute left-[7px] top-1 bottom-1 w-px bg-border sm:left-[9px]"
          aria-hidden="true"
        />
        <ol className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.07}>
              <li className="relative pl-8 sm:pl-12">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 sm:h-[19px] sm:w-[19px]",
                    job.current
                      ? "border-accent bg-accent"
                      : "border-border bg-elevated",
                  )}
                >
                  {job.current ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-bg" />
                  ) : null}
                </span>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold tracking-tight text-fg">
                    {job.role}
                  </h3>
                  <span className="font-mono text-xs text-fg-faint">
                    {job.company}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs text-fg-faint">
                  {job.period}
                  {job.current ? (
                    <span className="rounded-full border border-accent/40 bg-accent-soft px-2 py-0.5 text-[10px] uppercase tracking-widest text-accent">
                      Current
                    </span>
                  ) : null}
                </p>
                <ul className="mt-3 max-w-3xl space-y-2">
                  {job.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-fg-faint" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal delay={0.2}>
        <a
          href={profile.social.resume}
          className="group mt-12 inline-flex items-center gap-2 text-sm font-medium text-fg"
        >
          <span className="border-b border-fg-faint pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent">
            Full résumé (PDF)
          </span>
          <ArrowRightIcon className="h-4 w-4 text-fg-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent" />
        </a>
      </Reveal>
    </Section>
  );
}
