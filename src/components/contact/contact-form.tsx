"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";

type FormValues = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
  website: string;
};
type FormKey = "name" | "email" | "description";

const initial: FormValues = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  description: "",
  website: "",
};
const projectTypes = [
  "Web Development",
  "Custom Software",
  "AI Agent",
  "Business Automation",
  "UI/UX",
  "Other",
];
const budgets = [
  "Not sure yet",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Prefer to discuss",
];

export function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<FormKey, string>>>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "not-configured" | "error"
  >("idle");
  const [copied, setCopied] = useState(false);
  const [publicCode, setPublicCode] = useState<string | null>(null);
  const [notificationSent, setNotificationSent] = useState(false);

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field === "name" || field === "email" || field === "description")
      setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== "sending") setStatus("idle");
    setCopied(false);
  }

  function validate() {
    const next: Partial<Record<FormKey, string>> = {};
    if (values.name.trim().length < 2)
      next.name = "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    if (values.description.trim().length < 20)
      next.description = "Tell us a little more (at least 20 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        const data: { publicCode?: string; notificationSent?: boolean } =
          await response.json();
        setPublicCode(data.publicCode ?? null);
        setNotificationSent(Boolean(data.notificationSent));
        setStatus("sent");
        setValues(initial);
        return;
      }
      const data: { code?: string } = await response.json();
      setStatus(data.code === "not_configured" ? "not-configured" : "error");
    } catch {
      setStatus("error");
    }
  }

  async function copyBrief() {
    const text = `CITRUS project inquiry\n\nName: ${values.name.trim()}\nEmail: ${values.email.trim()}\nCompany: ${values.company.trim() || "Not supplied"}\nProject type: ${values.projectType || "Not supplied"}\nBudget: ${values.budget || "Not supplied"}\n\nProject:\n${values.description.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-top">
        <span className="mono">YOUR PROJECT / THE DETAILS</span>
        <span className="form-required">* Required</span>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">
            Name <span>*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Your name"
          />
          {errors.name && (
            <small id="name-error" className="field-error">
              {errors.name}
            </small>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">
            Email <span>*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="you@company.com"
          />
          {errors.email && (
            <small id="email-error" className="field-error">
              {errors.email}
            </small>
          )}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="contact-company">
          Company <span className="optional">Optional</span>
        </label>
        <input
          id="contact-company"
          name="company"
          value={values.company}
          onChange={(event) => update("company", event.target.value)}
          autoComplete="organization"
          placeholder="Company or team name"
        />
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-type">Project type</label>
          <select
            id="contact-type"
            value={values.projectType}
            onChange={(event) => update("projectType", event.target.value)}
          >
            <option value="">Select a type</option>
            {projectTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="contact-budget">Budget range</label>
          <select
            id="contact-budget"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
          >
            <option value="">Select a range</option>
            {budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="contact-description">
          Project description <span>*</span>
        </label>
        <textarea
          id="contact-description"
          name="description"
          rows={6}
          value={values.description}
          onChange={(event) => update("description", event.target.value)}
          required
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? "description-error" : undefined
          }
          placeholder="What are you building? What problem should it solve?"
        />
        {errors.description && (
          <small id="description-error" className="field-error">
            {errors.description}
          </small>
        )}
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <button
        className="form-submit"
        disabled={status === "sending"}
        type="submit"
      >
        {status === "sending" ? "Sending…" : "Send project inquiry"}
        <ArrowUpRight size={18} aria-hidden="true" />
      </button>
      <p className="form-disclosure">
        With a connected database, an anonymous order entry appears on the
        Orders page. Your name, email, budget, and description stay private.
      </p>
      <div className="form-status" role="status" aria-live="polite">
        {status === "sent" && (
          <div className="status-success-block">
            <p className="status-success">
              <Check size={17} /> Your inquiry was recorded. Its public status
              starts as pending.
            </p>
            {publicCode && (
              <Link href={`/orders#order-${publicCode}`}>
                Follow anonymous order {publicCode} →
              </Link>
            )}
            {!notificationSent && (
              <p className="status-notice">
                The notification channel has not confirmed delivery. The order
                record is saved.
              </p>
            )}
          </div>
        )}
        {status === "not-configured" && (
          <div className="status-not-configured">
            <p>
              The order database has not been connected yet. Your inquiry was
              not saved or sent. Copy your brief below to keep it or share it
              through another channel.
            </p>
            <button type="button" onClick={copyBrief}>
              <Copy size={16} />
              {copied ? "Copied to clipboard" : "Copy project brief"}
            </button>
          </div>
        )}
        {status === "error" && (
          <p className="status-error">
            We could not record or copy the inquiry. Please try again, or copy
            the details directly from the form.
          </p>
        )}
      </div>
    </form>
  );
}
