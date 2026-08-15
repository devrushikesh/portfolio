"use client";

import { useState, type FormEvent } from "react";
import { SendIcon } from "@/components/icons";

/**
 * Lightweight contact form. No backend by default — submits by opening a
 * pre-filled mailto: link. Swap for a form API/server action when you deploy
 * your own endpoint.
 */
export function ContactForm({ to }: { to: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(`[Portfolio] Message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const inputClasses =
    "w-full rounded-md border border-border bg-sunken px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-faint transition-colors focus:border-accent focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-fg-faint"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            className={inputClasses}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-fg-faint"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@company.com"
            className={inputClasses}
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-fg-faint"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="What are you building? What role are you hiring for?"
          className={inputClasses}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
        >
          Send message
          <SendIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
        {sent ? (
          <p className="text-sm text-success">
            Your email client should open — or email me directly at{" "}
            <a href={`mailto:${to}`} className="underline">
              {to}
            </a>
          </p>
        ) : (
          <p className="text-sm text-fg-faint">
            Opens your email client with everything pre-filled.
          </p>
        )}
      </div>
    </form>
  );
}
