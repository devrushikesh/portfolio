import { profile } from "@/lib/data";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { SocialLinks } from "@/components/social-links";
import {
  ArrowRightIcon,
  MailIcon,
} from "@/components/icons";

function isConfigured(href: string) {
  return Boolean(href) && !href.startsWith("[");
}

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something worth deploying."
      description="Whether you're hiring, looking for a contractor, or want to talk systems — my inbox is open."
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <Reveal>
            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-3 rounded-xl border border-border bg-elevated px-5 py-4 transition-all duration-200 hover:border-accent/50 hover:shadow-lg hover:shadow-accent-glow/20"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <MailIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-fg-faint">
                    Email me directly
                  </span>
                  <span className="block text-sm font-medium text-fg">
                    {profile.email}
                  </span>
                </span>
              </a>

              {isConfigured("[CAL_LINK]") ? (
                <a
                  href="[CAL_LINK]"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex w-full items-center justify-between rounded-xl border border-border bg-elevated px-5 py-4 transition-all duration-200 hover:border-accent/50 hover:shadow-lg hover:shadow-accent-glow/20"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <ArrowRightIcon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs text-fg-faint">
                        Prefer to talk live?
                      </span>
                      <span className="block text-sm font-medium text-fg">
                        Schedule a 30-min call
                      </span>
                    </span>
                  </span>
                  <ArrowRightIcon className="h-4 w-4 text-fg-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              ) : null}

              <SocialLinks className="pt-2" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-xl border border-border bg-elevated p-6 sm:p-8">
            <ContactForm to={profile.email} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
