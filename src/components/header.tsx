"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { MenuIcon, MoonIcon, SunIcon, XIcon } from "@/components/icons";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClasses =
    "text-sm text-fg-muted transition-colors duration-200 hover:text-fg";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled || open
          ? "border-b border-border bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2 font-mono text-sm tracking-tight text-fg"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent font-semibold text-white transition-transform duration-200 group-hover:scale-105">
            <span className="text-xs">
              {profile.name.replace(/[\[\]]/g, "").trim().slice(0, 1) || "S"}
            </span>
          </span>
          <span>{profile.name}</span>
        </a>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary"
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href} className={linkClasses}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-fg-muted transition-colors hover:border-fg-faint hover:text-fg"
          >
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden rounded-md bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-80 md:inline-block"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-fg-muted transition-colors hover:text-fg md:hidden"
          >
            {open ? (
              <XIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Mobile"
          className="border-t border-border bg-bg/95 backdrop-blur-md md:hidden"
        >
          <ul className="mx-auto flex w-full max-w-6xl flex-col px-6 py-4">
            {nav.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-border py-3 text-base text-fg last:border-b-0"
                >
                  {item.label}
                  <span className="font-mono text-xs text-fg-faint">
                    0{i + 1}
                  </span>
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-md bg-fg px-4 py-3 text-center text-sm font-medium text-bg"
              >
                Get in touch
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
