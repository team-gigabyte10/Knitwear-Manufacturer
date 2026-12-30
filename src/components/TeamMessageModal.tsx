"use client";

import React, { useState } from "react";
import { X, Send, Loader2, CheckCircle2 } from "lucide-react";
import type { TeamMember } from "@/data/team";

interface TeamMessageModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

export function TeamMessageModal({ member, onClose }: TeamMessageModalProps) {
  const [form, setForm] = useState({
    senderName: "",
    company: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [success, setSuccess] = useState<{ referenceId: string; message: string } | null>(null);

  if (!member) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch("/api/team-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientId: member.id,
          recipientName: member.name,
          department: member.department,
          ...form,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Please check your inputs and try again.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }
      setSuccess({ referenceId: data.referenceId, message: data.message });
    } catch {
      setError("Network error. Please try again or email directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Message ${member.name}`}
    >
      <div
        className="fixed inset-0 bg-foreground/50 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-sm border border-border bg-background shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle bg-surface px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              Direct Message · {member.department}
            </p>
            <h2 className="mt-0.5 font-display text-lg font-semibold text-foreground">
              {member.name}
            </h2>
            <p className="text-xs text-muted">{member.role}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm p-1 text-muted hover:bg-background hover:text-foreground"
            aria-label="Close message dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {success ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-sage" />
              <h3 className="mt-3 font-display text-xl font-semibold text-foreground">
                Message Sent
              </h3>
              <p className="mt-1.5 text-sm text-muted">{success.message}</p>
              <p className="mt-2 text-xs text-muted">
                Reference ID: <strong className="text-foreground">{success.referenceId}</strong>
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-sm bg-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-background hover:bg-accent"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div className="rounded-sm border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="tm-senderName" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
                    Your Name *
                  </label>
                  <input
                    id="tm-senderName"
                    name="senderName"
                    required
                    value={form.senderName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="mt-1 w-full rounded-sm border border-border bg-surface-elevated px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
                  />
                  {fieldErrors.senderName && (
                    <p className="mt-1 text-xs text-red-700">{fieldErrors.senderName[0]}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="tm-company" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
                    Company
                  </label>
                  <input
                    id="tm-company"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Brand / company"
                    className="mt-1 w-full rounded-sm border border-border bg-surface-elevated px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tm-email" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
                  Work Email *
                </label>
                <input
                  id="tm-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="mt-1 w-full rounded-sm border border-border bg-surface-elevated px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-red-700">{fieldErrors.email[0]}</p>
                )}
              </div>

              <div>
                <label htmlFor="tm-subject" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
                  Subject *
                </label>
                <input
                  id="tm-subject"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder={`Inquiry for ${member.department}`}
                  className="mt-1 w-full rounded-sm border border-border bg-surface-elevated px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1 text-xs text-red-700">{fieldErrors.subject[0]}</p>
                )}
              </div>

              <div>
                <label htmlFor="tm-message" className="block text-xs font-semibold uppercase tracking-wider text-foreground">
                  Message *
                </label>
                <textarea
                  id="tm-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share your question, audit request, or meeting availability..."
                  className="mt-1 w-full rounded-sm border border-border bg-surface-elevated px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-red-700">{fieldErrors.message[0]}</p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-sm border border-border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted hover:border-foreground hover:text-foreground"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-sm bg-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-accent disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
