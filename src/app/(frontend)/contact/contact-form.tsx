"use client";

import { useActionState } from "react";
import { Icon } from "@/components/icons";
import { submitContact, type ContactState } from "./actions";

const initial: ContactState = { ok: false, message: "" };


const field =
  "w-full rounded-lg border bg-surface px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100";

export function ContactForm({
  serviceOptions,
  submitLabel,
  successTitle,
}: {
  serviceOptions: string[];
  submitLabel: string;
  successTitle: string;
}) {
  const [state, action, pending] = useActionState(submitContact, initial);

  if (state.ok) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-16 text-center" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <Icon name="check" className="size-7" />
        </span>
        <h3 className="mt-5 text-2xl font-bold">{successTitle}</h3>
        <p className="mt-2 max-w-sm text-ink-500">{state.message}</p>
      </div>
    );
  }

  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" id="name" error={err.name}>
          <input id="name" name="name" autoComplete="name" placeholder="John Doe" required
            aria-invalid={!!err.name} aria-describedby={err.name ? "name-error" : undefined}
            className={`${field} ${err.name ? "border-red-400" : "border-line"}`} />
        </Field>
        <Field label="Email address" id="email" error={err.email}>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required
            aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined}
            className={`${field} ${err.email ? "border-red-400" : "border-line"}`} />
        </Field>
      </div>

      <Field label="Service needed" id="service" error={err.service}>
        <select id="service" name="service" defaultValue="" required
          aria-invalid={!!err.service} aria-describedby={err.service ? "service-error" : undefined}
          className={`${field} ${err.service ? "border-red-400" : "border-line"}`}>
          <option value="" disabled>Select a service</option>
          {serviceOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>

      <Field label="Your message" id="message" error={err.message}>
        <textarea id="message" name="message" rows={5} required
          placeholder="Tell us about your project, or the process you'd like AI to handle…"
          aria-invalid={!!err.message} aria-describedby={err.message ? "message-error" : undefined}
          className={`${field} resize-y ${err.message ? "border-red-400" : "border-line"}`} />
      </Field>

      {state.message && !state.ok && (
        <p className="text-sm font-medium text-red-600" role="alert">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700 disabled:opacity-60"
      >
        {pending ? "Sending…" : submitLabel}
        <Icon name="mail" className="size-4" />
      </button>
    </form>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-widest text-ink-500">
        {label}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
