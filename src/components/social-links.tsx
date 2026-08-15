import { profile } from "@/lib/data";
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  XIcon,
} from "@/components/icons";
import { cn } from "@/lib/utils";

const items = [
  { href: profile.social.github, label: "GitHub", Icon: GithubIcon },
  { href: profile.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: profile.social.x, label: "X", Icon: XIcon },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
];

/**
 * Social icon row. Unconfigured placeholder links render as inert, muted
 * tiles instead of dead anchors, so the page never 404s during preview.
 */
export function SocialLinks({
  size = "md",
  className,
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const tile = cn(
    "flex items-center justify-center rounded-lg border border-border transition-colors",
    size === "sm" ? "h-9 w-9" : "h-10 w-10",
  );

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {items.map(({ href, label, Icon }) => {
        const configured =
          href.startsWith("http") || href.startsWith("mailto:");
        if (!configured) {
          return (
            <span
              key={label}
              title="Add this link in src/lib/data.ts"
              className={cn(
                tile,
                "cursor-not-allowed border-dashed text-fg-faint",
              )}
            >
              <Icon className="h-4.5 w-4.5" />
            </span>
          );
        }
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className={cn(tile, "text-fg-muted hover:border-fg-faint hover:text-fg")}
          >
            <Icon className="h-4.5 w-4.5" />
          </a>
        );
      })}
    </div>
  );
}
