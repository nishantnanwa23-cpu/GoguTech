"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";

const serviceOptions = [
  ...services.map((s) => s.title),
  "Digital Transformation",
  "Technology Advisory",
  "Other",
];

const industryOptions = [...industries.map((i) => i.title), "Other"];

const companySizes = [
  "1–20 employees",
  "21–100 employees",
  "101–500 employees",
  "501–2,000 employees",
  "2,000+ employees",
];

const projectStages = [
  "Exploring options",
  "Defining requirements",
  "Ready to start",
  "Currently in progress",
];

const timelines = [
  "Immediately",
  "1–3 months",
  "3–6 months",
  "6+ months",
  "Not sure yet",
];

const budgets = [
  "Under $25,000",
  "$25,000–$100,000",
  "$100,000–$250,000",
  "$250,000+",
  "Prefer not to say",
];

const requiredFields = [
  "fullName",
  "workEmail",
  "companyName",
  "serviceOfInterest",
  "businessChallenge",
  "consent",
] as const;

type FieldName = (typeof requiredFields)[number];

const inputClasses =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-950 placeholder:text-slate-400 focus-visible:border-accent-blue";

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-navy-950">
        {label}
        {required && <span className="text-accent-blue"> *</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p className="mt-1.5 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitError, setSubmitError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextErrors: Partial<Record<FieldName, string>> = {};

    for (const field of requiredFields) {
      const value = formData.get(field);
      if (field === "consent") {
        if (value !== "on") nextErrors[field] = "Please confirm consent to continue.";
      } else if (!value || String(value).trim() === "") {
        nextErrors[field] = "This field is required.";
      }
    }

    const email = String(formData.get("workEmail") ?? "");
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      nextErrors.workEmail = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitError("");
    setSubmitting(true);

    const payload: Record<string, unknown> = Object.fromEntries(formData.entries());
    payload.consent = formData.get("consent") === "on";

    try {
      const res = await fetch("/api/contact", {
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
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-accent-blue/10 text-accent-blue">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h3 className="font-display mt-5 text-xl font-semibold text-navy-950">
          Thank you for reaching out
        </h3>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-slate-500">
          Your request has been received. A member of the Gogu Technologies
          team will review your submission and follow up with you.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-2xl border border-slate-200 bg-white p-7 sm:p-9"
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
        <Field id="fullName" label="Full name" required error={errors.fullName}>
          <input id="fullName" name="fullName" type="text" className={inputClasses} autoComplete="name" />
        </Field>
        <Field id="workEmail" label="Work email" required error={errors.workEmail}>
          <input id="workEmail" name="workEmail" type="email" className={inputClasses} autoComplete="email" />
        </Field>
        <Field id="phone" label="Phone number">
          <input id="phone" name="phone" type="tel" className={inputClasses} autoComplete="tel" />
        </Field>
        <Field id="companyName" label="Company name" required error={errors.companyName}>
          <input id="companyName" name="companyName" type="text" className={inputClasses} autoComplete="organization" />
        </Field>
        <Field id="jobTitle" label="Job title">
          <input id="jobTitle" name="jobTitle" type="text" className={inputClasses} autoComplete="organization-title" />
        </Field>
        <Field id="industry" label="Industry">
          <select id="industry" name="industry" className={inputClasses} defaultValue="">
            <option value="" disabled>Select an industry</option>
            {industryOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field id="companySize" label="Company size">
          <select id="companySize" name="companySize" className={inputClasses} defaultValue="">
            <option value="" disabled>Select company size</option>
            {companySizes.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field id="serviceOfInterest" label="Service of interest" required error={errors.serviceOfInterest}>
          <select id="serviceOfInterest" name="serviceOfInterest" className={inputClasses} defaultValue="">
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field id="projectStage" label="Project stage">
          <select id="projectStage" name="projectStage" className={inputClasses} defaultValue="">
            <option value="" disabled>Select project stage</option>
            {projectStages.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field id="timeline" label="Estimated timeline">
          <select id="timeline" name="timeline" className={inputClasses} defaultValue="">
            <option value="" disabled>Select a timeline</option>
            {timelines.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Budget range">
          <select id="budget" name="budget" className={inputClasses} defaultValue="">
            <option value="" disabled>Select a budget range</option>
            {budgets.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-6 space-y-6">
        <Field id="businessChallenge" label="Business challenge" required error={errors.businessChallenge}>
          <textarea id="businessChallenge" name="businessChallenge" rows={3} className={inputClasses} />
        </Field>
        <Field id="desiredOutcome" label="Desired outcome">
          <textarea id="desiredOutcome" name="desiredOutcome" rows={3} className={inputClasses} />
        </Field>
        <Field id="additionalDetails" label="Additional details">
          <textarea id="additionalDetails" name="additionalDetails" rows={3} className={inputClasses} />
        </Field>
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          className="mt-1 size-4 rounded border-slate-300 text-accent-blue focus-visible:outline-2 focus-visible:outline-accent-blue"
        />
        <label htmlFor="consent" className="text-sm leading-relaxed text-slate-600">
          I consent to Gogu Technologies Inc. contacting me about my request in
          accordance with the{" "}
          <a href="/privacy-policy" className="text-accent-blue underline underline-offset-2">
            Privacy Policy
          </a>
          . <span className="text-accent-blue">*</span>
        </label>
      </div>
      {errors.consent && (
        <p className="mt-1.5 text-xs text-red-600" role="alert">{errors.consent}</p>
      )}

      {submitError && (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-8 inline-flex items-center justify-center rounded-full bg-accent-blue px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-blue-light disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Submit Request"}
      </button>
    </form>
  );
}
