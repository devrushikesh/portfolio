import { cn } from "@/lib/utils";

type Variant = "webapp" | "pipeline" | "automation" | "ai" | "mobile";

const PIPE_STAGES = ["Build", "Test", "Deploy", "Live"];

function WebAppMock() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-fg-faint/40" />
        <span className="h-2 w-2 rounded-full bg-fg-faint/40" />
        <span className="h-2 w-2 rounded-full bg-fg-faint/40" />
        <div className="ml-3 h-4 flex-1 max-w-[60%] rounded-sm bg-sunken" />
      </div>
      <div className="flex flex-1">
        <div className="hidden w-1/4 flex-col gap-2 border-r border-border p-3 sm:flex">
          <div className="h-2 w-3/4 rounded-sm bg-accent/40" />
          <div className="h-2 w-1/2 rounded-sm bg-sunken" />
          <div className="h-2 w-2/3 rounded-sm bg-sunken" />
          <div className="h-2 w-1/2 rounded-sm bg-sunken" />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="h-3 w-2/5 rounded-sm bg-fg/70" />
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md border border-border p-2.5">
                <div className="h-8 rounded-sm bg-accent/15" />
                <div className="mt-2 h-2 w-3/4 rounded-sm bg-sunken" />
                <div className="mt-1.5 h-2 w-1/2 rounded-sm bg-sunken" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PipelineMock() {
  return (
    <div className="flex h-full items-center justify-center gap-1 px-4 sm:gap-2">
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex h-10 w-16 items-center justify-center rounded-md border border-border bg-sunken font-mono text-[10px] text-fg-muted">
          git push
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-fg-faint/40" />
      </div>
      <span className="text-fg-faint">→</span>
      {PIPE_STAGES.map((stage, i) => (
        <div key={stage} className="flex items-center gap-1 sm:gap-2">
          <div
            className={cn(
              "flex h-10 items-center justify-center rounded-md border px-2 font-mono text-[10px] sm:px-3 sm:text-[11px]",
              i === PIPE_STAGES.length - 1
                ? "border-accent/50 bg-accent-soft text-accent"
                : "border-border bg-elevated text-fg-muted",
            )}
          >
            {stage}
          </div>
          {i < PIPE_STAGES.length - 1 ? (
            <span className="text-fg-faint">→</span>
          ) : null}
        </div>
      ))}
      <span
        className="animate-pulse-dot ml-1 h-2 w-2 rounded-full bg-success"
        style={{ ["--pulse-color" as string]: "var(--success)" }}
      />
    </div>
  );
}

function AutomationMock() {
  const lines = [
    { icon: "→", text: "03:14:02  webhook received — invoice.created", cls: "text-fg-muted" },
    { icon: "✓", text: "03:14:03  synced invoice → accounting API", cls: "text-success" },
    { icon: "✓", text: "03:14:03  emailed customer + posted to Slack", cls: "text-success" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-2 bg-sunken/60 p-4 font-mono text-[10.5px]">
      {lines.map((line, i) => (
        <p key={i} className={cn("truncate", line.cls)}>
          <span className="mr-1.5">{line.icon}</span>
          {line.text}
        </p>
      ))}
      <p className="truncate text-fg-faint">
        <span className="mr-1.5">▸</span>
        scheduler: 14 jobs · 0 failures (30d)
      </p>
    </div>
  );
}

function AiMock() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-4">
      <div className="flex justify-end">
        <div className="max-w-[75%] rounded-lg rounded-br-sm border border-border bg-elevated px-3 py-2 text-[11px] text-fg">
          What changed on the order endpoint?
        </div>
      </div>
      <div className="flex items-end gap-2">
        <div className="mb-0.5 flex h-6 w-6 items-center justify-center rounded-md bg-accent text-[10px] font-semibold text-white">
          AI
        </div>
        <div className="max-w-[80%] rounded-lg rounded-bl-sm border border-accent/40 bg-accent-soft px-3 py-2 text-[11px] leading-relaxed text-fg">
          It now validates the payload and returns <span className="font-mono text-accent">400</span> on
          invalid input. Source: <span className="font-mono text-accent">[doc-link]</span>
        </div>
      </div>
    </div>
  );
}

function MobileMock() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="flex h-[90%] w-[46%] flex-col rounded-lg border-2 border-fg/20 bg-elevated p-2.5">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-sunken" />
        <div className="flex-1 space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md bg-sunken p-2">
              <div className="h-2 w-2/3 rounded-sm bg-fg/30" />
              <div className="mt-1.5 h-2 w-1/2 rounded-sm bg-fg/15" />
            </div>
          ))}
          <div className="flex gap-1.5 pt-1">
            <div className="h-5 flex-1 rounded-full bg-sunken" />
            <div className="h-5 w-5 rounded-full bg-accent/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

const RENDERERS: Record<Variant, () => React.ReactNode> = {
  webapp: WebAppMock,
  pipeline: PipelineMock,
  automation: AutomationMock,
  ai: AiMock,
  mobile: MobileMock,
};

export function ProjectVisual({ variant }: { variant: Variant }) {
  const Renderer = RENDERERS[variant] ?? WebAppMock;
  return (
    <div className="h-44 overflow-hidden border-b border-border bg-sunken/50">
      <Renderer />
    </div>
  );
}
