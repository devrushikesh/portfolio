"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";
import { SendIcon, SparkleIcon, XIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const WELCOME: Message = {
  id: 0,
  role: "assistant",
  content:
    "Hi — I'm an AI assistant wired into this portfolio. Ask me anything about the work here: what they've built, the stack, how they deploy, anything.",
};

const SUGGESTIONS = [
  "What can this person build?",
  "How do they handle deploys?",
  "Tell me about the AI project",
  "Why should I hire them?",
];

async function streamChat(
  messages: { role: string; content: string }[],
  onDelta: (chunk: string) => void,
) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      message = data.message ?? message;
    } catch {
      /* keep default */
    }
    throw new Error(message);
  }

  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const raw of lines) {
      const line = raw.trim();
      if (!line.startsWith("data:")) continue;
      const payload = line.slice(5).trim();
      if (payload === "[DONE]") return;
      try {
        const json = JSON.parse(payload);
        const delta = json.choices?.[0]?.delta?.content;
        if (typeof delta === "string") onDelta(delta);
      } catch {
        /* partial SSE frame — skip */
      }
    }
  }
}

export function ChatWidget() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const idRef = useRef(1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 300);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [messages, busy, open]);

  const checkConfig = useCallback(async () => {
    try {
      const res = await fetch("/api/chat", { method: "POST" });
      setConfigured(res.status !== 503);
      if (res.status !== 503) {
        setMessages([WELCOME]);
        setError(null);
      }
    } catch {
      setConfigured(false);
    }
  }, []);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || busy) return;

      const history = [
        ...messages.map((m) => ({ role: m.role, content: m.content })),
        { role: "user" as const, content },
      ];
      setMessages((prev) => [
        ...prev,
        { id: idRef.current++, role: "user", content },
      ]);
      setInput("");
      setBusy(true);
      setError(null);

      const assistantId = idRef.current++;
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "" },
      ]);

      try {
        await streamChat(history, (chunk) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, content: m.content + chunk }
                : m,
            ),
          );
        });
      } catch (err) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    m.content ||
                    "I couldn't reach the model right now. Please email directly — the inbox is always open.",
                }
              : m,
          ),
        );
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setBusy(false);
      }
    },
    [messages, busy],
  );

  const configuredState =
    configured ?? false;

  return (
    <>
      <motion.button
        type="button"
        onClick={() => {
          if (configured === null) checkConfig();
          setOpen((v) => !v);
        }}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/30 transition-colors hover:bg-accent-hover"
        initial={reduce ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ delay: 1, duration: 0.3 }}
      >
        <SparkleIcon className="h-5 w-5" />
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-label="AI assistant"
            className="fixed bottom-20 right-5 z-50 flex h-[min(520px,calc(100dvh-6rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-elevated shadow-2xl shadow-black/20 dark:shadow-black/50"
            initial={{ opacity: 0, y: reduce ? 0 : 16, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 16, scale: reduce ? 1 : 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <SparkleIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight text-fg">
                    Ask about my work
                  </p>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-faint">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        configuredState ? "bg-success" : "bg-warning",
                      )}
                    />
                    {configuredState ? "AI online" : "AI offline"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-sunken hover:text-fg"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            <div ref={bodyRef} className="flex-1 overflow-y-auto px-4 py-4">
              {configuredState ? (
                <>
                  <ul className="space-y-3">
                    {messages.map((m) => (
                      <li
                        key={m.id}
                        className={cn(
                          "max-w-[85%] whitespace-pre-wrap rounded-xl px-3 py-2 text-[13px] leading-relaxed",
                          m.role === "user"
                            ? "ml-auto rounded-br-sm bg-accent text-white"
                            : "mr-auto rounded-bl-sm border border-border bg-sunken text-fg",
                        )}
                      >
                        {m.content}
                        {m.role === "assistant" && busy && m.content === "" ? (
                          <span className="inline-flex gap-1 pl-1">
                            {[0, 1, 2].map((i) => (
                              <span
                                key={i}
                                className="h-1.5 w-1.5 animate-bounce rounded-full bg-fg-faint"
                                style={{ animationDelay: `${i * 120}ms` }}
                              />
                            ))}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                  {error && !busy ? (
                    <p className="mt-3 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-fg-muted">
                      {error}
                    </p>
                  ) : null}
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-sm leading-relaxed text-fg-muted">
                    This widget is an AI assistant backed by your own LLM key.
                  </p>
                  <p className="mt-2 font-mono text-xs text-fg-faint">
                    Add USER_LLM_API_KEY to .env to activate.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="rounded-md bg-accent px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
                    >
                      Email instead
                    </a>
                    {profile.social.github.startsWith("[") ? null : (
                      <a
                        href={profile.social.github}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md border border-border px-3.5 py-2 text-xs font-medium text-fg transition-colors hover:border-fg-faint"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {configuredState ? (
              <div className="border-t border-border p-3">
                {messages.length <= 1 ? (
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className="rounded-full border border-border bg-sunken px-2.5 py-1 text-[11px] text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                ) : null}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(input);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about the work…"
                    aria-label="Message the assistant"
                    className="h-10 flex-1 rounded-md border border-border bg-sunken px-3 text-sm text-fg placeholder:text-fg-faint focus:border-accent focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || busy}
                    aria-label="Send message"
                    className="flex h-10 w-10 items-center justify-center rounded-md bg-accent text-white transition-colors hover:bg-accent-hover disabled:opacity-40 disabled:hover:bg-accent"
                  >
                    <SendIcon className="h-4 w-4" />
                  </button>
                </form>
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
