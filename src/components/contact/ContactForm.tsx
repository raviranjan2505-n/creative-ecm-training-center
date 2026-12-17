"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass, textareaClass } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { courses } from "@/data/courses";

type Status = "idle" | "submitting" | "success" | "error";

type Errors = Partial<Record<"name" | "phone" | "subject", string>>;

const subjects = [
  "General enquiry",
  ...courses.map((c) => `Course: ${c.name}`),
  ...services.map((s) => `Service: ${s.title}`),
];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  function validate(formData: FormData): Errors {
    const next: Errors = {};
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").replace(/[\s-]/g, "");
    const subject = String(formData.get("subject") ?? "").trim();

    if (name.length < 2) next.name = "Enter your full name.";
    if (!/^(\+91)?0?[6-9]\d{9}$/.test(phone)) next.phone = "Enter a valid 10-digit mobile number.";
    if (!subject) next.subject = "Select what you are interested in.";
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const text = [
      `Hello ${siteConfig.shortName}, I have an enquiry.`,
      `Name: ${String(formData.get("name")).trim()}`,
      `Phone: ${String(formData.get("phone")).trim()}`,
      `Interested in: ${String(formData.get("subject"))}`,
      String(formData.get("message") ?? "").trim() && `Message: ${String(formData.get("message")).trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    setStatus("submitting");
    const opened = window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    if (opened === null && typeof window !== "undefined") {
      // Pop-up blocked — fall back to same-tab navigation.
      window.location.href = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
    }
    setStatus("success");
    event.currentTarget.reset();
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-6">
        <CheckCircle2 className="h-8 w-8 text-green-600" aria-hidden="true" />
        <div>
          <p className="font-semibold text-navy">WhatsApp is opening</p>
          <p className="mt-1 text-sm text-muted">
            Press send in WhatsApp to deliver your enquiry. Prefer to talk? Call {siteConfig.phones[0].display}.
          </p>
        </div>
        <Button variant="secondary" onClick={() => setStatus("idle")} type="button">
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label="Name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            className={cn(inputClass, errors.name && "border-red-400")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            disabled={status === "submitting"}
          />
        </FormField>
        <FormField id="phone" label="Mobile number" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            placeholder="98765 43210"
            className={cn(inputClass, errors.phone && "border-red-400")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            disabled={status === "submitting"}
          />
        </FormField>
      </div>

      <FormField id="subject" label="I am interested in" required error={errors.subject}>
        <select
          id="subject"
          name="subject"
          required
          defaultValue=""
          className={cn(inputClass, errors.subject && "border-red-400")}
          aria-invalid={Boolean(errors.subject)}
          disabled={status === "submitting"}
        >
          <option value="" disabled>
            Select a course or service
          </option>
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="message" label="Message (optional)">
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your car, or the course you want..."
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
            Opening...
          </>
        ) : (
          "Send on WhatsApp →"
        )}
      </Button>
    </form>
  );
}
