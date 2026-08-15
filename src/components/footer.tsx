import { profile } from "@/lib/data";
import { SocialLinks } from "@/components/social-links";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-8 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-mono text-sm text-fg">
            {profile.name.replace(/[\[\]]/g, "")}
          </p>
          <p className="mt-1 text-sm text-fg-muted">
            © {year} · Built end-to-end, shipped to production.
          </p>
        </div>

        <SocialLinks size="sm" />
      </div>
    </footer>
  );
}
