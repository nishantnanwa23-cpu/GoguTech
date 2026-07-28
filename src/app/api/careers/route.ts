import { NextResponse } from "next/server";
import { getTransport, escapeHtml } from "@/lib/mailer";
import { site } from "@/lib/site";

const REQUIRED_FIELDS = ["fullName", "email", "areaOfInterest", "consent"] as const;
const EMAIL_RE = /^\S+@\S+\.\S+$/;

const FIELD_LABELS: Record<string, string> = {
  fullName: "Full name",
  email: "Email",
  areaOfInterest: "Area of interest",
  linkedin: "LinkedIn / portfolio URL",
  message: "Background",
};

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  for (const field of REQUIRED_FIELDS) {
    const value = body[field];
    if (field === "consent") {
      if (value !== true) {
        return NextResponse.json({ error: "Consent is required." }, { status: 400 });
      }
      continue;
    }
    if (typeof value !== "string" || value.trim() === "") {
      return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 });
    }
  }

  const email = String(body.email);
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  const transport = getTransport();
  if (!transport) {
    return NextResponse.json(
      { error: "Email delivery is not configured yet." },
      { status: 503 }
    );
  }

  const rows = Object.entries(FIELD_LABELS)
    .map(([key, label]) => {
      const value = body[key];
      if (typeof value !== "string" || value.trim() === "") return "";
      return `<tr><td style="padding:6px 12px;color:#64748b;font-size:13px;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 12px;font-size:13px;">${escapeHtml(value).replace(/\n/g, "<br/>")}</td></tr>`;
    })
    .join("");

  try {
    await transport.sendMail({
      from: `"Gogu Technologies Website" <${process.env.GMAIL_USER}>`,
      to: site.email,
      replyTo: email,
      subject: `New talent submission — ${String(body.fullName)}`,
      html: `<table style="border-collapse:collapse;font-family:sans-serif;">${rows}</table>`,
    });
  } catch (error) {
    console.error("Failed to send careers email", error);
    return NextResponse.json({ error: "Failed to send message." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
