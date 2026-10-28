import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

// POST /api/brief — receives the contact form from the home page and emails it
// to the studio inbox through the Resend API.
//
// Required environment variable (Cloudflare): RESEND_API_KEY (wrangler secret put RESEND_API_KEY)
// Optional: BRIEF_TO_EMAIL (defaults to the studio inbox), RESEND_FROM (defaults
// to Resend's sandbox sender; set your verified domain sender for production).

const TO_EMAIL = "mirsadatbinrakib01@gmail.com";

const briefSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(200),
  budget: z.string().trim().max(40).optional().default(""),
  msg: z.string().trim().max(5000).optional().default(""),
  company: z.string().max(200).optional().default(""), // honeypot — must stay empty
});

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function getEnv(key: string): string | undefined {
  const p = (globalThis as any).process?.env;
  return p && p[key] ? String(p[key]) : undefined;
}

// Small per-isolate rate limit: 5 briefs per IP per 10 minutes.
const hits = new Map<string, { n: number; t: number }>();
const RATE = 5;
const WINDOW_MS = 10 * 60 * 1000;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const hit = hits.get(ip);
  if (!hit || now - hit.t > WINDOW_MS) {
    hits.set(ip, { n: 1, t: now });
    if (hits.size > 500) {
      for (const [k, v] of hits) if (now - v.t > WINDOW_MS) hits.delete(k);
    }
    return false;
  }
  hit.n += 1;
  return hit.n > RATE;
}

async function sendBriefEmail(fields: z.infer<typeof briefSchema>) {
  const apiKey = getEnv("RESEND_API_KEY");
  if (!apiKey) {
    return { ok: false as const, status: 503 as const, error: "Email service is not configured yet" };
  }
  const from = getEnv("RESEND_FROM") || "MIRRIN Website <onboarding@resend.dev>";
  const to = getEnv("BRIEF_TO_EMAIL") || TO_EMAIL;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: fields.email,
      subject: `New brief — ${fields.name}${fields.budget ? ` (${fields.budget})` : ""}`,
      text: [
        `Name: ${fields.name}`,
        `Email: ${fields.email}`,
        `Budget: ${fields.budget || "—"}`,
        "",
        fields.msg || "(no project details)",
        "",
        `— sent from mirrin.ca contact form`,
      ].join("\n"),
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("brief email failed:", res.status, detail.slice(0, 300));
    return { ok: false as const, status: 502 as const, error: "Could not send the brief" };
  }
  return { ok: true as const };
}

export const Route = createFileRoute("/api/brief")({
  server: {
    handlers: {
      POST: async (...args: any[]) => {
        try {
          const req: Request = (args[0] && args[0].request) || args[0];
          const ip =
            req.headers.get("cf-connecting-ip") ||
            req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
            "unknown";
          if (rateLimited(ip)) {
            return json({ ok: false, error: "Too many briefs sent — try again later" }, 429);
          }

          const body = await req.json().catch(() => null);
          const parsed = briefSchema.safeParse(body);
          if (!parsed.success) {
            const first = parsed.error.issues[0]?.message || "Invalid submission";
            return json({ ok: false, error: first }, 400);
          }

          // Honeypot filled → pretend success, send nothing.
          if (parsed.data.company) return json({ ok: true });

          const result = await sendBriefEmail(parsed.data);
          if (!result.ok) {
            return json({ ok: false, error: result.error }, result.status);
          }
          return json({ ok: true });
        } catch (err) {
          console.error("brief handler error:", err);
          return json({ ok: false, error: "Unexpected server error" }, 500);
        }
      },
    },
  },
  component: () => null,
});
