"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const categories = [
  "Software Engineering",
  "Cloud and DevOps",
  "Solution Architecture",
  "Artificial Intelligence",
  "Quality Engineering",
  "Project and Program Management",
  "Business Analysis",
  "Technology Consulting",
];

const inputClasses =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-950 placeholder:text-slate-400 focus-visible:border-accent-blue";

export function TalentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextErrors: Record<string, string> = {};

    for (const field of ["fullName", "email", "areaOfInterest", "consent"]) {
      const value = formData.get(field);
      if (field === "consent") {
        if (value !== "on") nextErrors[field] = "Please confirm consent to continue.";
      } else if (!value || String(value).trim() === "") {
        nextErrors[field] = "This field is required.";
      }
    }

    const email = String(formData.get("email") ?? "");
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitError("");
    setSubmitting(true);

    const payload: Record<string, unknown> = Object.fromEntries(formData.entries());
    payload.consent = formData.get("consent") === "on";

    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
        <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-accent-blue/15 text-accent-cyan">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h3 className="font-display mt-5 text-xl font-semibold text-white">
          Thank you for your interest
        </h3>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-slate-400">
          Your profile has been received. The Gogu Technologies team will
          keep it on file for relevant future opportunities.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-9"
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-white">
            Full name <span className="text-accent-cyan">*</span>
          </label>
          <input id="fullName" name="fullName" type="text" className={`mt-1.5 ${inputClasses}`} autoComplete="name" />
          {errors.fullName && <p className="mt-1.5 text-xs text-red-400" role="alert">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-white">
            Email <span className="text-accent-cyan">*</span>
          </label>
          <input id="email" name="email" type="email" className={`mt-1.5 ${inputClasses}`} autoComplete="email" />
          {errors.email && <p className="mt-1.5 text-xs text-red-400" role="alert">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="areaOfInterest" className="block text-sm font-medium text-white">
            Area of interest <span className="text-accent-cyan">*</span>
          </label>
          <select id="areaOfInterest" name="areaOfInterest" defaultValue="" className={`mt-1.5 ${inputClasses}`}>
            <option value="" disabled>Select an area</option>
            {categories.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {errors.areaOfInterest && <p className="mt-1.5 text-xs text-red-400" role="alert">{errors.areaOfInterest}</p>}
        </div>
        <div>
          <label htmlFor="linkedin" className="block text-sm font-medium text-white">
            LinkedIn or portfolio URL
          </label>
          <input id="linkedin" name="linkedin" type="url" className={`mt-1.5 ${inputClasses}`} />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="block text-sm font-medium text-white">
          Tell us about your background
        </label>
        <textarea id="message" name="message" rows={4} className={`mt-1.5 ${inputClasses}`} />
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id="talent-consent"
          name="consent"
          type="checkbox"
          className="mt-1 size-4 rounded border-slate-300 text-accent-blue focus-visible:outline-2 focus-visible:outline-accent-blue"
        />
        <label htmlFor="talent-consent" className="text-sm leading-relaxed text-slate-400">
          I consent to Gogu Technologies Inc. storing my information for
          future career opportunities, in accordance with the{" "}
          <a href="/privacy-policy" className="text-accent-cyan underline underline-offset-2">
            Privacy Policy
          </a>
          . <span className="text-accent-cyan">*</span>
        </label>
      </div>
      {errors.consent && <p className="mt-1.5 text-xs text-red-400" role="alert">{errors.consent}</p>}

      {submitError && (
        <p className="mt-4 text-sm text-red-400" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-8 inline-flex items-center justify-center rounded-full bg-accent-blue px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-blue-light disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Submit Profile"}
      </button>
    </form>
  );
}
