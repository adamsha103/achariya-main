// Receives every website form and passes it to the Google Sheet (Apps Script web app in google-sheets/Code.gs).
// Needs SHEETS_WEBHOOK_URL and SHEETS_SECRET in the environment (Vercel settings, or .env.local on this machine).

import { isValidPhone } from "@/lib/submitForm";

const FORMS = {
  school: ["studentName", "parentName", "phone", "email", "region", "campus", "grade", "message", "sourcePage"],
  college: ["studentName", "parentName", "phone", "email", "college", "programme", "message", "sourcePage"],
  contact: ["studentName", "parentName", "phone", "email", "region", "campus", "grade", "message"],
} as const;
type FormName = keyof typeof FORMS;

export async function POST(request: Request) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) return Response.json({ ok: false, error: "not configured" }, { status: 503 });

  let body: { form?: string; fields?: Record<string, unknown>; website?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad request" }, { status: 400 });
  }
  // "website" is a hidden field people never see; bots that fill every box fill it too
  if (body.website) return Response.json({ ok: true });
  if (!body.form || !(body.form in FORMS)) return Response.json({ ok: false, error: "unknown form" }, { status: 400 });

  // Keep only the known fields of that form, as short plain text
  const form = body.form as FormName;
  const fields: Record<string, string> = {};
  for (const key of FORMS[form]) {
    const v = body.fields?.[key];
    if (typeof v === "string") fields[key] = v.trim().slice(0, 2000);
  }
  // Every field is required except the message (and the form location, which the site fills in)
  const missing = FORMS[form].filter((k) => k !== "message" && k !== "sourcePage" && !fields[k]);
  if (missing.length) return Response.json({ ok: false, error: `missing: ${missing.join(", ")}` }, { status: 400 });
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return Response.json({ ok: false, error: "invalid email" }, { status: 400 });

  // Phone: only a valid 10-digit mobile number is saved.
  // A +91 (12 digits) or a leading 0 (11 digits) is dropped; then it must be exactly 10 digits starting 6-9.
  // Extra digits are never cut off: a wrong number is refused, not trimmed.
  const raw = (fields.phone ?? "").replace(/\D/g, "");
  const phone = raw.length === 12 && raw.startsWith("91") ? raw.slice(2) : raw.length === 11 && raw.startsWith("0") ? raw.slice(1) : raw;
  if (!isValidPhone(phone)) return Response.json({ ok: false, error: "invalid phone" }, { status: 400 });
  fields.phone = phone;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: process.env.SHEETS_SECRET ?? "", form, fields }),
      redirect: "follow",
      cache: "no-store",
    });
    const out = await res.json().catch(() => null);
    if (!out?.ok) return Response.json({ ok: false, error: "sheet refused" }, { status: 502 });
    return Response.json({ ok: true, id: out.id });
  } catch {
    return Response.json({ ok: false, error: "sheet unreachable" }, { status: 502 });
  }
}
