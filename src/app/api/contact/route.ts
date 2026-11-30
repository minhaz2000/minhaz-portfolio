import { Resend } from "resend";
import { z } from "zod";
import { contactSchema, type ContactResponse } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";

/**
 * POST /api/contact
 * Validates the form (zod), drops honeypot spam, rate-limits per IP,
 * then sends the message with Resend to CONTACT_TO_EMAIL
 * (reply-to = the visitor's email).
 *
 * Environment variables (see .env.example):
 *   RESEND_API_KEY      required
 *   CONTACT_TO_EMAIL    required
 *   CONTACT_FROM_EMAIL  optional, defaults to onboarding@resend.dev
 */

const isDev = process.env.NODE_ENV !== "production";

function json(body: ContactResponse, status = 200) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  // 1. rate limit (per IP)
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!rateLimit(ip)) {
    return json({ ok: false, error: "Too many messages. Please wait a few minutes and try again." }, 429);
  }

  // 2. parse + validate
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }
  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) {
    // honeypot filled → pretend it worked, so bots learn nothing
    if (parsed.error.issues.some((i) => i.path[0] === "company")) return json({ ok: true });
    return json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors },
      400,
    );
  }
  const { name, email, subject, message } = parsed.data;

  // 3. configuration check
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
  const missing = [!apiKey && "RESEND_API_KEY", !to && "CONTACT_TO_EMAIL"].filter(Boolean);
  if (missing.length) {
    const detail = `Missing environment variable(s): ${missing.join(", ")}. Add them to .env.local (local) or to Vercel → Project → Settings → Environment Variables (live site), then restart / redeploy.`;
    console.error(`[contact] ${detail}`);
    return json(
      {
        ok: false,
        // the detailed reason is only shown during development
        error: isDev ? `Email is not configured. ${detail}` : "Sorry, the message could not be sent right now. Please email me directly.",
      },
      503,
    );
  }

  // 4. send
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `Portfolio contact form <${from}>`,
      to: to!,
      replyTo: email,
      subject: `[Portfolio] ${subject}: ${name}`,
      text: `New message from the portfolio contact form\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`,
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return json(
        {
          ok: false,
          error: isDev
            ? `Resend rejected the email: ${error.message}`
            : "Sorry, the message could not be sent right now. Please email me directly.",
        },
        502,
      );
    }
    return json({ ok: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return json({ ok: false, error: "Sorry, something went wrong. Please email me directly." }, 500);
  }
}
