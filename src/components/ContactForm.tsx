"use client";
import { useState, type FormEvent } from "react";
import { services } from "@/lib/services";

type Errors = Partial<Record<"name" | "email" | "service", string>>;
type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border bg-paper/10 px-4 py-3 text-base text-paper placeholder:text-paper/60 outline-none transition focus:border-paper md:text-sm";

function validate(data: FormData): Errors {
  const e: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  if (name.length < 2) e.name = "Please enter your name so we know who to ask for.";
  if (!email) e.email = "Please enter your email so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "That email looks incomplete. Check it has an @ and a domain, like name@company.com.";
  if (!data.get("service")) e.service = "Pick the service you're most interested in. Choose “Not sure yet” if you'd like advice.";
  return e;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const body = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(body.message ?? "Something went wrong on our side.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong on our side.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-md bg-paper/10 p-6">
        <p className="font-display text-2xl font-semibold">Thanks, request received.</p>
        <p className="mt-2 text-paper/80">We’ll email you within one working day to pick a time.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm underline underline-offset-4">
          Send another request
        </button>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm text-paper">
        <span aria-hidden>⚠ </span>
        {errors[k]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-3" aria-describedby="form-status">
      <div>
        <label htmlFor="name" className="sr-only">Full name</label>
        <input id="name" name="name" autoComplete="name" placeholder="Full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={`${field} ${errors.name ? "border-paper" : "border-paper/30"}`} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="email" className="sr-only">Work email</label>
        <input id="email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="Work email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={`${field} ${errors.email ? "border-paper" : "border-paper/30"}`} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="service" className="sr-only">Service you’re interested in</label>
        <select id="service" name="service" defaultValue="" aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} className={`${field} ${errors.service ? "border-paper" : "border-paper/30"} [&>option]:text-ink`}>
          <option value="" disabled>Interested in…</option>
          {services.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          <option>The full stack</option>
          <option>Not sure yet</option>
        </select>
        {err("service")}
      </div>
      <button
        disabled={status === "sending"}
        className="mt-1 w-full rounded-xl bg-ink px-6 py-3.5 text-sm font-medium text-paper transition hover:bg-ink-2 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Book a strategy call →"}
      </button>
      <p id="form-status" role="status" aria-live="polite" className="text-sm text-paper/90">
        {status === "error" ? <>⚠ {message}</> : "No spam. We reply within one working day."}
      </p>
    </form>
  );
}
