import { profile, skillGroups, projects, experience } from "@/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Chat proxy for the portfolio AI assistant.
 *
 * Reads your own LLM credentials from env vars (set them in `.env.local`
 * locally / Vercel env vars in production). These are YOUR keys — never
 * commit real values.
 *
 *   USER_LLM_API_KEY   required
 *   USER_LLM_BASE_URL  default https://api.openai.com/v1
 *   USER_LLM_PATH      default /chat/completions (change for non-OpenAI-compatible providers)
 *   USER_LLM_MODEL     default gpt-4o-mini
 *
 * Returns 503 when unconfigured so the widget can show a friendly fallback.
 */
export async function POST(req: Request) {
  const apiKey = process.env.USER_LLM_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error: "not_configured",
        message:
          "The AI chat is not configured yet. Add USER_LLM_API_KEY to your environment to activate it.",
      },
      { status: 503 },
    );
  }

  let userMessages: { role: string; content: string }[];
  try {
    const body = await req.json();
    userMessages = body.messages;
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const baseUrl = (process.env.USER_LLM_BASE_URL ?? "https://api.openai.com/v1").replace(
    /\/+$/,
    "",
  );
  const path = process.env.USER_LLM_PATH ?? "/chat/completions";
  const model = process.env.USER_LLM_MODEL ?? "gpt-4o-mini";

  const upstream = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: buildSystemPrompt() }, ...userMessages],
      stream: true,
      temperature: 0.4,
      max_tokens: 450,
    }),
    signal: AbortSignal.timeout(30_000),
  });

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "");
    const status = upstream.status === 401 || upstream.status === 403 ? 502 : 500;
    return Response.json(
      {
        error: "upstream_error",
        message:
          status === 502
            ? "The LLM provider rejected the API key."
            : "The LLM provider returned an error.",
        detail: detail.slice(0, 300),
      },
      { status },
    );
  }

  // Pass the SSE stream straight through to the client.
  return new Response(upstream.body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

function buildSystemPrompt() {
  const skills = skillGroups
    .map((g) => `${g.title}: ${g.tags.join(", ")}`)
    .join("\n");
  const projs = projects
    .map((p) => `- ${p.title} (${p.category}): ${p.tagline}`)
    .join("\n");
  const exp = experience
    .map((e) => `- ${e.role} @ ${e.company} (${e.period})`)
    .join("\n");

  return [
    `You are the portfolio assistant for ${profile.name}, a ${profile.role}.`,
    "You answer questions from recruiters, hiring managers, and potential clients about this developer's background.",
    "Rules:",
    "- Be concise (2-5 sentences), confident, plain language.",
    "- Answer ONLY from the profile below. Never invent employers, projects, or metrics.",
    "- If something isn't covered, say so briefly and pivot to what IS covered.",
    "- End by offering to talk about one project they found interesting.",
    "",
    `Tagline: ${profile.tagline}`,
    "",
    `Skills:\n${skills}`,
    "",
    `Projects:\n${projs}`,
    "",
    `Experience:\n${exp}`,
    "",
    `Contact: ${profile.email}`,
  ].join("\n");
}
