import { profile, projects, type Project } from "@/lib/data";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ProjectVisual } from "@/components/project-visual";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
} from "@/components/icons";

function isConfigured(href: string) {
  return Boolean(href) && !href.startsWith("[");
}

function ProjectLink({
  href,
  label,
  muted,
}: {
  href: string;
  label: string;
  muted?: boolean;
}) {
  if (!isConfigured(href)) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 font-mono text-xs text-fg-faint",
          muted && "opacity-70",
        )}
        title="Add this link in src/lib/data.ts"
      >
        {label} — add link
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group/link inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-colors hover:text-accent-hover",
        muted && "text-fg-muted hover:text-fg",
      )}
    >
      {label}
      <ExternalLinkIcon className="h-3 w-3 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
    </a>
  );
}

function WriteupRow({ label, text }: { label: string; text: string }) {
  return (
    <p className="text-sm leading-relaxed text-fg-muted">
      <span className="mr-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
        {label}
      </span>
      {text}
    </p>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const featured = project.featured;

  return (
    <Reveal
      delay={(index % 3) * 0.08}
      className={cn(featured && "sm:col-span-2 lg:col-span-3")}
    >
      <article
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-xl border bg-elevated transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/40",
          featured
            ? "border-border hover:border-accent/40 lg:grid lg:grid-cols-2"
            : "border-border hover:border-fg-faint/50",
        )}
      >
        <ProjectVisual variant={project.variant} />

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-border bg-sunken px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-fg-muted">
              {project.category}
            </span>
            {featured ? (
              <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                Featured
              </span>
            ) : null}
          </div>

          <h3 className="mt-3 text-lg font-semibold tracking-tight text-fg sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">
            {project.tagline}
          </p>

          <div className="mt-4 space-y-2.5">
            <WriteupRow label="Problem" text={project.problem} />
            <WriteupRow label="Approach" text={project.approach} />
            <WriteupRow label="Outcome" text={project.outcome} />
          </div>

          <div className="mt-4 flex gap-2 rounded-lg border border-accent/30 bg-accent-soft px-3.5 py-2.5">
            <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
            <p className="text-[13px] leading-relaxed text-fg">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                Hard part:{" "}
              </span>
              {project.challenge}
            </p>
          </div>

          <div className="mt-auto pt-5">
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border bg-sunken px-2 py-0.5 font-mono text-[11px] text-fg-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <ProjectLink href={project.live} label="Live demo" />
              <ProjectLink href={project.repo} label="GitHub" muted />
              {project.caseStudy ? (
                <ProjectLink href={project.caseStudy} label="Case study" muted />
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Built end-to-end, shipped to production."
      description="Selected work that shows the full range — product, infrastructure, automation, and AI."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-10 flex justify-center">
          {isConfigured(profile.social.github) ? (
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <span className="font-mono text-xs">More on GitHub</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          ) : null}
        </div>
      </Reveal>
    </Section>
  );
}
