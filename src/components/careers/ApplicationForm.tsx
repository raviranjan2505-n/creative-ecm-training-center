"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass, textareaClass } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "resume", string>>;

export function ApplicationForm({ jobTitle }: { jobTitle: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  function validate(formData: FormData): Errors {
    const next: Errors = {};
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const resume = String(formData.get("resume") ?? "").trim();

    if (name.length < 2) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (!resume) next.resume = "Add a link to your resume or portfolio.";
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    try {
      // Replace with a real API call, e.g.:
      // await fetch("/api/careers/apply", { method: "POST", body: formData });
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("success");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-6">
        <CheckCircle2 className="h-8 w-8 text-green-600" aria-hidden="true" />
        <div>
          <p className="font-semibold text-navy">Application received</p>
          <p className="mt-1 text-sm text-muted">
            Thanks for applying for {jobTitle} — our team will review your application and reach
            out if there&apos;s a fit.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="applicant-name" label="Full Name" required error={errors.name}>
          <input
            id="applicant-name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            className={cn(inputClass, errors.name && "border-red-400")}
            disabled={status === "submitting"}
          />
        </FormField>
        <FormField id="applicant-email" label="Email" required error={errors.email}>
          <input
            id="applicant-email"
            name="email"
            type="email"
            required
            placeholder="you@email.com"
            className={cn(inputClass, errors.email && "border-red-400")}
            disabled={status === "submitting"}
          />
        </FormField>
      </div>

      <FormField id="resume" label="Resume / Portfolio Link" required error={errors.resume}>
        <input
          id="resume"
          name="resume"
          type="url"
          required
          placeholder="https://"
          className={cn(inputClass, errors.resume && "border-red-400")}
          disabled={status === "submitting"}
        />
      </FormField>

      <FormField id="cover-note" label="Cover Note">
        <textarea
          id="cover-note"
          name="coverNote"
          rows={4}
          placeholder="Tell us why you're a good fit (optional)"
          className={textareaClass}
          disabled={status === "submitting"}
        />
      </FormField>

      {status === "error" && (
        <p className="flex items-center gap-2 text-sm font-medium text-red-600">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          Something went wrong. Please try again.
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting...
          </>
        ) : (
          "Submit Application"
        )}
      </Button>
    </form>
  );
}
