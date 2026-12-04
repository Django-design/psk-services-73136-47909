// Sends an email (and optional Telegram message) to the Best HR team whenever a new row
// is inserted into public.manpower_inquiries. Triggered by a Supabase Database Webhook.
//
// Required secrets:  RESEND_API_KEY, WEBHOOK_SECRET
// Optional secrets:  RESEND_FROM, NOTIFY_TO (comma-separated), TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

const escapeHtml = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Constant-time string comparison for the shared secret.
const safeEqual = (a: string, b: string) => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

interface Inquiry {
  id?: string;
  created_at?: string;
  company_name?: string;
  contact_name?: string;
  email?: string;
  phone?: string | null;
  destination_country?: string;
  industry?: string;
  headcount?: string;
  timeline?: string;
  skill_tier?: string;
  message?: string | null;
}

serve(async (req: Request): Promise<Response> => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const secret = Deno.env.get("WEBHOOK_SECRET");
  if (!secret) {
    console.error("WEBHOOK_SECRET is not configured");
    return json({ error: "Server misconfigured" }, 500);
  }
  if (!safeEqual(req.headers.get("x-webhook-secret") ?? "", secret)) {
    return json({ error: "Unauthorized" }, 401);
  }

  let payload: { type?: string; table?: string; record?: Inquiry };
  try {
    payload = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  if (payload.type !== "INSERT" || payload.table !== "manpower_inquiries" || !payload.record) {
    return json({ ignored: true });
  }

  const r = payload.record;
  const advisory = (r.message ?? "").includes("ADVISORY REQUEST");
  const accounting = r.industry === "Accounting & Payroll Outsourcing";
  const subject = accounting
    ? `New accounting outsourcing inquiry: ${r.destination_country ?? "?"} – ${r.company_name ?? "Unknown company"} (${r.headcount ?? "?"})`
    : `${advisory ? "[Advisory] " : ""}New demand inquiry: ${r.destination_country ?? "?"} – ${r.company_name ?? "Unknown company"} (${r.headcount ?? "?"} workers)`;

  const rows: [string, unknown][] = [
    ["Company", r.company_name],
    ["Contact", r.contact_name],
    ["Email", r.email],
    ["Phone / WhatsApp", r.phone],
    [accounting ? "Client country" : "Country", r.destination_country],
    ["Sector / service", r.industry],
    [accounting ? "Team size" : "Workers needed", r.headcount],
    ["Timeline", r.timeline],
    ["Skill level", r.skill_tier],
  ];
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#111">
      <h2 style="margin:0 0 12px">${escapeHtml(subject)}</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows.map(([k, v]) => `<tr><td style="padding:8px;border:1px solid #ddd;background:#f6f6f6;width:160px"><strong>${k}</strong></td><td style="padding:8px;border:1px solid #ddd">${escapeHtml(v)}</td></tr>`).join("")}
      </table>
      <h3 style="margin:20px 0 6px">Details</h3>
      <p style="white-space:pre-wrap;background:#f6f6f6;padding:12px;border-radius:6px">${escapeHtml(r.message)}</p>
      <p style="color:#666;font-size:12px">Reply to this email to answer the employer directly.</p>
    </div>`;

  let emailOk = false;
  try {
    const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
    const from = Deno.env.get("RESEND_FROM") || "Best HR Solutions <noreply@hrsolutions.com.np>";
    const to = (Deno.env.get("NOTIFY_TO") || "admin@hrsolutions.com.np").split(",").map((s) => s.trim()).filter(Boolean);
    const result = await resend.emails.send({ from, to, reply_to: r.email, subject, html });
    if (result.error) throw new Error(JSON.stringify(result.error));
    emailOk = true;
  } catch (err) {
    console.error("Email send failed:", err);
  }

  // Optional instant phone alert via Telegram (free). Skipped if not configured.
  const tgToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
  const tgChat = Deno.env.get("TELEGRAM_CHAT_ID");
  if (tgToken && tgChat) {
    try {
      const text = `${subject}\n${r.contact_name ?? ""} · ${r.email ?? ""}${r.phone ? " · " + r.phone : ""}\n${r.industry ?? ""} · ${r.timeline ?? ""}`;
      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChat, text }),
      });
    } catch (err) {
      console.error("Telegram send failed:", err);
    }
  }

  return emailOk ? json({ success: true }) : json({ error: "Notification failed" }, 500);
});
