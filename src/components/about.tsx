import { profile } from "@/lib/data";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { MailIcon } from "@/components/icons";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="I build systems, not just features."
      description="A quick sketch of how I work and what I care about."
    >
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="space-y-5">
          {profile.bio.map((para, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-base leading-relaxed text-fg-muted sm:text-lg">
                {para}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="lg:pt-1">
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-xl border border-border bg-elevated">
              <div className="border-b border-border px-5 py-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">
                  Profile
                </p>
              </div>
              <dl className="divide-y divide-border">
                {profile.currently.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 px-5 py-3"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider text-fg-faint">
                      {row.label}
                    </dt>
                    <dd className="text-right text-sm font-medium text-fg">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-center gap-2 border-t border-border px-5 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
              >
                <MailIcon className="h-4 w-4" />
                {profile.email}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
