import { NextResponse } from "next/server";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Contact form endpoint.
 * Validates input server-side. Delivery is not wired yet — connect an email
 * provider (Resend, Postmark, SES…) or CRM where marked below.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (clip(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clip(body.name, 120);
  const email = clip(body.email, 200);
  const company = clip(body.company, 160);
  const details = clip(body.details, 5000);
  const interests = Array.isArray(body.interests)
    ? body.interests.filter((x): x is string => typeof x === "string").slice(0, 10)
    : [];

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Name is required.";
  if (!emailRe.test(email)) errors.email = "A valid email is required.";
  if (details.length < 10) errors.details = "Project details are required.";
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // TODO: deliver the enquiry (email provider / CRM / webhook).
  if (process.env.NODE_ENV !== "production") {
    console.info("[contact] enquiry received", { name, email, company, interests, length: details.length });
  }

  return NextResponse.json({ ok: true });
}
