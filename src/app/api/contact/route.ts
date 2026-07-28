import { NextResponse } from "next/server";
import { getTransport, escapeHtml } from "@/lib/mailer";
import { site } from "@/lib/site";

const REQUIRED_FIELDS = [
  "fullName",
  "workEmail",
  "companyName",
  "serviceOfInterest",
  "businessChallenge",
  "consent",
] as const;

const EMAIL_RE = /^\S+@\S+\.\S+$/;

const FIELD_LABELS: Record<string, string> = {
  fullName: "Full name",
  workEmail: "Work email",
  phone: "Phone number",
  companyName: "Company name",
  jobTitle: "Job title",
  industry: "Industry",
  companySize: "Company size",
  serviceOfInterest: "Service of interest",
  projectStage: "Project stage",
  timeline: "Estimated timeline",
  budget: "Budget range",
  businessChallenge: "Business challenge",
  desiredOutcome: "Desired outcome",
  additionalDetails: "Additional details",
};

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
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

  const workEmail = String(body.workEmail);
  if (!EMAIL_RE.test(workEmail)) {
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
      replyTo: workEmail,
      subject: `New consultation request — ${String(body.companyName)}`,
      html: `<table style="border-collapse:collapse;font-family:sans-serif;">${rows}</table>`,
    });
  } catch (error) {
    console.error("Failed to send contact email", error);
    return NextResponse.json({ error: "Failed to send message." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
