import { processSteps } from "@/lib/data";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export function Process() {
  return (
    <Section
      id="process"
      eyebrow="How I work"
      title="Own it from idea to production."
      description="One loop, applied to everything — features, apps, and infrastructure alike."
    >
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {processSteps.map((step, i) => (
          <Reveal key={step.step} delay={i * 0.08} className="h-full">
            <li className="group relative flex h-full flex-col rounded-xl border border-border bg-elevated p-5 transition-colors duration-300 hover:border-accent/40">
              <span className="font-mono text-xs text-accent">{step.step}</span>
              <h3 className="mt-3 text-base font-semibold tracking-tight text-fg">
                {step.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">
                {step.body}
              </p>
              {i < processSteps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3.5 top-1/2 hidden -translate-y-1/2 text-fg-faint lg:block"
                >
                  →
                </span>
              ) : null}
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
