"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { SERVICE_FORM_OPTIONS } from "@/config/site";
import { enquirySchema } from "@/lib/validations/enquiry";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (
        siteKey: string,
        options: { action: string }
      ) => Promise<string>;
    };
  }
}

export function ContactForm() {
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  useEffect(() => {
    if (!recaptchaSiteKey || typeof document === "undefined") return;
    if (document.getElementById("recaptcha-v3-script")) return;
    const script = document.createElement("script");
    script.id = "recaptcha-v3-script";
    script.src = `https://www.google.com/recaptcha/api.js?render=${recaptchaSiteKey}`;
    script.async = true;
    document.head.appendChild(script);
  }, [recaptchaSiteKey]);
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service");
  const matchedService = SERVICE_FORM_OPTIONS.find(
    (s) => s.toLowerCase() === initialService?.toLowerCase()
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: matchedService || SERVICE_FORM_OPTIONS[0],
    budget: "",
    timeline: "",
    description: "",
    referenceUrl: "",
    consent: false,
    utmSource: searchParams.get("utm_source") || "",
    utmMedium: searchParams.get("utm_medium") || "",
    utmCampaign: searchParams.get("utm_campaign") || "",
    website: "", // honeypot
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      setError(
        parsed.error.issues[0]?.message ||
          "Please review your form fields and try again."
      );
      return;
    }

    setLoading(true);
    try {
      let captchaToken: string | undefined;
      if (recaptchaSiteKey && window.grecaptcha) {
        captchaToken = await new Promise<string | undefined>((resolve) => {
          window.grecaptcha?.ready(() => {
            window.grecaptcha
              ?.execute(recaptchaSiteKey, { action: "contact_enquiry" })
              .then(resolve)
              .catch(() => resolve(undefined));
          });
        });
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, captchaToken }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "Unable to submit enquiry.");
        return;
      }

      setSuccess(
        payload.message ||
          "Thank you! Your project enquiry has been sent to The Krishyn."
      );
      setForm({
        name: "",
        email: "",
        company: "",
        service: SERVICE_FORM_OPTIONS[0],
        budget: "",
        timeline: "",
        description: "",
        referenceUrl: "",
        consent: false,
        utmSource: searchParams.get("utm_source") || "",
        utmMedium: searchParams.get("utm_medium") || "",
        utmCampaign: searchParams.get("utm_campaign") || "",
        website: "",
      });
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-3xl border border-[#0B0B0D]/10 bg-white p-8 shadow-sm sm:p-10"
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-600/30 bg-emerald-600/10 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
          >
            Full Name *
          </label>
          <Input
            id="name"
            tone="light"
            required
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
          >
            Email Address *
          </label>
          <Input
            id="email"
            type="email"
            tone="light"
            required
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
          >
            Company or Brand (Optional)
          </label>
          <Input
            id="company"
            tone="light"
            placeholder="Studio, startup, or personal"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
          >
            Service Required *
          </label>
          <Select
            id="service"
            tone="light"
            value={form.service}
            onChange={(e) =>
              setForm({
                ...form,
                service: e.target.value as (typeof SERVICE_FORM_OPTIONS)[number],
              })
            }
          >
            {SERVICE_FORM_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="budget"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
          >
            Project Budget (Optional)
          </label>
          <Input
            id="budget"
            tone="light"
            placeholder="e.g., $2,000 – $5,000"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
          />
        </div>

        <div>
          <label
            htmlFor="timeline"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
          >
            Project Timeline (Optional)
          </label>
          <Input
            id="timeline"
            tone="light"
            placeholder="e.g., 4–6 weeks"
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="referenceUrl"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
        >
          Reference URL (Optional)
        </label>
        <Input
          id="referenceUrl"
          type="url"
          tone="light"
          placeholder="https://..."
          value={form.referenceUrl}
          onChange={(e) => setForm({ ...form, referenceUrl: e.target.value })}
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
        >
          Project Description *
        </label>
        <Textarea
          id="description"
          tone="light"
          rows={5}
          required
          placeholder="Tell us about your goals, scope, and what you want to create..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>

      <label className="flex items-start gap-3 text-xs leading-relaxed text-[#0B0B0D]/80 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          className="mt-0.5 h-4 w-4 rounded border-[#0B0B0D]/25 accent-[#0B0B0D]"
        />
        <span>
          I agree to the{" "}
          <Link href="/privacy-policy" className="font-semibold underline">
            Privacy Policy
          </Link>{" "}
          and consent to The Krishyn storing only the necessary details above to
          respond to my enquiry.
        </span>
      </label>

      <div className="pt-2">
        <Button
          type="submit"
          variant="dark"
          size="lg"
          disabled={loading}
          className="w-full sm:w-auto"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Enquiry...
            </>
          ) : (
            <>
              Send Project Enquiry
              <Send className="h-4 w-4 text-[#C5F467]" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
