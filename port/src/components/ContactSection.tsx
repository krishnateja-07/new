"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter at least 2 characters for your name.";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please add a short subject (minimum 3 characters).";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatusMessage({
          type: "error",
          text:
            data.error ||
            "Unable to send message right now. Please use the direct email link.",
        });
      } else {
        setStatusMessage({
          type: "success",
          text:
            data.message ||
            "Message validated and received! Thank you for reaching out.",
        });
        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
          website: "",
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending message. You can also reach out directly by email.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-sky-400">
              (05) GET IN TOUCH
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s build something{" "}
              <span className="font-serif-italic font-normal text-sky-400">
                impactful.
              </span>
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-slate-400">
            {portfolioConfig.contact.responseSla}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email Card */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-950/70 text-sky-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                      EMAIL
                    </p>
                    <a
                      href={`mailto:${portfolioConfig.contact.email}`}
                      className="text-sm font-medium text-white transition hover:text-sky-300"
                    >
                      {portfolioConfig.contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/70 px-2.5 py-1.5 font-mono-tech text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href={portfolioConfig.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-950/70 text-sky-300">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                    GITHUB
                  </p>
                  <p className="text-sm font-medium text-white">
                    {portfolioConfig.contact.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-sky-400" />
            </a>

            {/* LinkedIn Card */}
            <a
              href={portfolioConfig.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-950/70 text-sky-300">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                    LINKEDIN
                  </p>
                  <p className="text-sm font-medium text-white">
                    {portfolioConfig.contact.linkedinHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-sky-400" />
            </a>
          </div>

          {/* Right Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8"
            >
              {/* Hidden honeypot field */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono-tech text-xs uppercase tracking-wider text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Alex Johnson"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#040917]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono-tech text-xs uppercase tracking-wider text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="alex@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#040917]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono-tech text-xs uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject)
                      setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Hackathon collaboration / Internship inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-slate-700/80 bg-[#040917]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono-tech text-xs uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message)
                      setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about your project, team, or opportunity..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-[#040917]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`rounded-xl px-4 py-3 text-xs ${
                    statusMessage.type === "success"
                      ? "border border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                      : "border border-rose-400/30 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-chamfer inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>

                <a
                  href={`mailto:${portfolioConfig.contact.email}?subject=${encodeURIComponent(
                    form.subject || "Portfolio Inquiry"
                  )}&body=${encodeURIComponent(form.message)}`}
                  className="text-xs font-medium text-slate-400 underline underline-offset-4 transition hover:text-sky-300"
                >
                  Or open in default email client
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
