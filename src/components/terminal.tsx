"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type LineKind = "input" | "out" | "ok";

type ScriptLine = {
  text: string;
  kind: LineKind;
};

type DoneLine = ScriptLine & { id: number };

/**
 * A scripted end-to-end session: clone → branch → test → containers →
 * migrate → deploy → health check. Plays once when scrolled into view, then
 * holds its final state. Every command is distinct — nothing repeats.
 */
const SCRIPT: ScriptLine[] = [
  { text: "git clone [repo-url] && cd [project]", kind: "input" },
  { text: "Cloning into '[project]'… done (main)", kind: "out" },
  { text: "git checkout -b feat/health-checks", kind: "input" },
  { text: "✓ Switched to a new branch 'feat/health-checks'", kind: "ok" },
  { text: "npm install && npm test", kind: "input" },
  { text: "added 482 packages · audit: 0 vulnerabilities", kind: "out" },
  { text: "✓ 214 tests passed · coverage 87%", kind: "ok" },
  { text: "docker compose up -d --build", kind: "input" },
  { text: "✓ web      running    (healthy)", kind: "ok" },
  { text: "✓ api      running    (healthy)", kind: "ok" },
  { text: "✓ worker   running    (healthy)", kind: "ok" },
  { text: "npx prisma migrate deploy", kind: "input" },
  { text: "✓ 3 migrations applied in 0.9s", kind: "ok" },
  { text: "./scripts/deploy.sh --env production", kind: "input" },
  { text: "→ building … migrating … switching traffic", kind: "out" },
  { text: "✓ Deployed v1.4.2 · 14/14 checks green", kind: "ok" },
  { text: "curl -s https://[your-domain]/api/health", kind: "input" },
  { text: '{"status":"ok","version":"1.4.2"}', kind: "out" },
  { text: "● live · monitoring enabled · zero-downtime", kind: "ok" },
];

const colorFor = (kind: LineKind) => {
  switch (kind) {
    case "input":
      return "text-fg";
    case "out":
      return "text-fg-muted";
    case "ok":
      return "text-success";
  }
};

export function Terminal() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState<DoneLine[]>([]);
  const [typing, setTyping] = useState<{ line: ScriptLine; text: string } | null>(
    null,
  );
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const idRef = useRef(0);
  const playedRef = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || playedRef.current) return;
    playedRef.current = true;

    let cancelled = false;
    const timeouts: number[] = [];
    const pushDone = (line: ScriptLine) =>
      setDone((prev) => [...prev, { ...line, id: idRef.current++ }]);

    const typeLine = (line: ScriptLine, index: number) => {
      if (cancelled) return;
      if (reduce) {
        pushDone(line);
        scheduleNext(index + 1);
        return;
      }
      const cps = line.kind === "input" ? 40 : 900;
      setTyping({ line, text: "" });
      for (let i = 0; i < line.text.length; i++) {
        const t = window.setTimeout(() => {
          if (cancelled) return;
          setTyping((prev) =>
            prev && prev.line === line
              ? { line, text: line.text.slice(0, i + 1) }
              : prev,
          );
        }, (i / cps) * 1000);
        timeouts.push(t);
      }
      const finish = window.setTimeout(() => {
        if (cancelled) return;
        setTyping(null);
        pushDone(line);
        scheduleNext(index + 1);
      }, (line.text.length / cps) * 1000 + 120);
      timeouts.push(finish);
    };

    const scheduleNext = (index: number) => {
      if (cancelled) return;
      if (index >= SCRIPT.length) {
        setFinished(true);
        return;
      }
      const line = SCRIPT[index];
      const delay = index === 0 ? 300 : line.kind === "input" ? 240 : 160;
      const t = window.setTimeout(() => typeLine(line, index), delay);
      timeouts.push(t);
    };

    scheduleNext(0);
    return () => {
      cancelled = true;
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [started, reduce]);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [done, typing]);

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-xl border border-border bg-elevated shadow-2xl shadow-black/10 dark:shadow-black/40"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono text-[11px] text-fg-faint">
            [user]@[host]: ~/work/[project]
          </span>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-success">
          <span
            className={cnPulse(finished)}
            style={{ ["--pulse-color" as string]: "var(--success)" }}
          />
          {finished ? "Live" : "Deploying"}
        </span>
      </div>

      <div
        ref={bodyRef}
        className="h-[300px] overflow-y-auto overscroll-contain p-4 font-mono text-[12.5px] leading-[1.7] sm:text-[13px]"
        aria-hidden="true"
      >
        {done.map((line) => (
          <p key={line.id} className={colorFor(line.kind)}>
            {line.kind === "input" ? (
              <>
                <span className="mr-2 text-accent">$</span>
                {line.text}
              </>
            ) : (
              line.text
            )}
          </p>
        ))}
        {typing ? (
          <p className={colorFor(typing.line.kind)}>
            {typing.line.kind === "input" ? (
              <>
                <span className="mr-2 text-accent">$</span>
                {typing.text}
                <span className="animate-blink">▍</span>
              </>
            ) : (
              <>
                {typing.text}
                <span className="animate-blink">▍</span>
              </>
            )}
          </p>
        ) : finished ? (
          <p className="text-fg-faint">▍</p>
        ) : started ? (
          <p className="text-fg-faint">
            <span className="mr-2 text-accent">$</span>
            <span className="animate-blink">▍</span>
          </p>
        ) : (
          <p className="text-fg-faint">waiting for signal…</p>
        )}
      </div>
    </div>
  );
}

function cnPulse(finished: boolean) {
  return finished
    ? "h-1.5 w-1.5 rounded-full bg-success"
    : "animate-pulse-dot h-1.5 w-1.5 rounded-full bg-success";
}
