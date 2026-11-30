"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { contact, identity } from "@/data/content";
import { contactSchema, type ContactInput, type ContactResponse } from "@/lib/contact-schema";
import { z } from "zod";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof ContactInput, string[]>>;
type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "mt-2 block w-full rounded-md border bg-navy-900/60 px-3.5 py-2.5 text-slate-100 placeholder:text-slate-500 transition-colors focus:border-accent focus:outline-none focus-visible:outline-none";

/** Field error message, linked to its input via aria-describedby. */
function ErrorText({ name, message }: { name: keyof ContactInput; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${name}-error`} className="mt-1.5 text-sm text-red-300">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // instant client-side check (the server checks again)
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setFieldErrors(z.flattenError(parsed.error).fieldErrors);
      setStatus("error");
      setError("Please check the highlighted fields.");
      return;
    }

    setStatus("sending");
    setFieldErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body = (await res.json()) as ContactResponse;
      if (body.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setError(body.error);
        setFieldErrors(body.fieldErrors ?? {});
      }
    } catch {
      setStatus("error");
      setError(`Network error. Please try again, or email ${identity.email}.`);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-line p-8">
        <CheckCircle2 className="size-6 text-accent" aria-hidden="true" />
        <p className="mt-4 font-serif text-2xl text-white">Thank you, your message was sent.</p>
        <p className="mt-2 text-slate-400">I will reply to the email address you entered.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-xs uppercase tracking-wider text-slate-300 underline decoration-line underline-offset-4 hover:text-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldError = (name: keyof ContactInput) => fieldErrors[name]?.[0];
  const errorProps = (name: keyof ContactInput) => ({
    "aria-invalid": Boolean(fieldError(name)) || undefined,
    "aria-describedby": fieldError(name) ? `${name}-error` : undefined,
    className: cn(inputClass, fieldError(name) ? "border-red-400/70" : "border-line"),
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Name
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required {...errorProps("name")} />
          <ErrorText name="name" message={fieldError("name")} />
        </div>
        <div>
          <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required {...errorProps("email")} />
          <ErrorText name="email" message={fieldError("email")} />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
          Subject
        </label>
        <select id="subject" name="subject" defaultValue={contact.subjects[0]} {...errorProps("subject")}>
          {contact.subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <ErrorText name="subject" message={fieldError("subject")} />
      </div>

      <div>
        <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
          Message
        </label>
        <textarea id="message" name="message" rows={6} required {...errorProps("message")} />
        <ErrorText name="message" message={fieldError("message")} />
      </div>

      {/* honeypot: hidden from people and screen readers; bots often fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-navy-950 transition-colors hover:bg-accent-strong disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          <Send className="size-4" aria-hidden="true" />
        </button>
        <p role="alert" aria-live="assertive" className="text-sm text-red-300">
          {status === "error" ? error : ""}
        </p>
      </div>
    </form>
  );
}
