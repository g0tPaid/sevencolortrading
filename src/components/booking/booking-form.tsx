"use client";

import { useMemo, useState } from "react";
import { CalendarCheck, Copy, Check } from "lucide-react";
import { whatsappHref } from "@/lib/whatsapp";

const services = [
  "Sourcing consultation",
  "QC inspection",
  "Private label",
  "Dropshipping setup",
  "Shipping/DDP quote",
] as const;

const slots = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00", "18:30"];

const inputClass =
  "glass-input w-full rounded-2xl px-4 py-3 text-ink outline-none placeholder:text-muted/70";

export function BookingForm() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const today = useMemo(
    () =>
      new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(
        new Date(),
      ),
    [],
  );

  function summary(form: HTMLFormElement) {
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    return [
      "Hi Sourcing Center, I would like to book a consultation.",
      "",
      `Name: ${get("name")}`,
      `WhatsApp/phone: ${get("phone")}`,
      `Country: ${get("country")}`,
      `Service: ${get("service")}`,
      `Preferred date: ${get("date")}`,
      `Preferred time: ${get("time")} (Asia/Shanghai, China time)`,
      `Product/details: ${get("details") || "-"}`,
      "",
      "Please confirm this booking on WhatsApp. Thank you.",
    ].join("\n");
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = summary(e.currentTarget);
    setSubmitted(true);
    window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
  }

  async function onCopy(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    await navigator.clipboard.writeText(summary(form));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="glass-panel rounded-[1.75rem] p-6 sm:p-8"
      aria-label="Book a Sourcing Center consultation"
    >
      <div className="mb-6 flex items-start gap-3">
        <span className="rounded-2xl bg-accent/10 p-3 text-accent">
          <CalendarCheck className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Book a consultation
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
            Pick a time. We confirm on WhatsApp.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            No payment and no account needed. Submitting opens WhatsApp to
            +86 180 5926 2730 with your booking summary ready to send. Your
            booking is confirmed only when we reply on WhatsApp.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Name *</span>
          <input required name="name" autoComplete="name" className={inputClass} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">WhatsApp / phone *</span>
          <input
            required
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+1 / +44 / +971 ..."
            className={inputClass}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Country *</span>
          <input
            required
            name="country"
            autoComplete="country-name"
            placeholder="United States"
            className={inputClass}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Service *</span>
          <select required name="service" defaultValue={services[0]} className={inputClass}>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Preferred date *</span>
          <input required type="date" name="date" min={today} className={inputClass} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">
            Preferred time (Asia/Shanghai) *
          </span>
          <select required name="time" defaultValue={slots[1]} className={inputClass}>
            {slots.map((s) => (
              <option key={s} value={s}>
                {s} China time
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block text-muted">Product / details</span>
          <textarea
            name="details"
            rows={4}
            placeholder="What product, quantity if you know it, destination country, or a product link..."
            className={`${inputClass} resize-y`}
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden />
          Book via WhatsApp
        </button>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5"
        >
          {copied ? (
            <Check className="h-4 w-4" aria-hidden />
          ) : (
            <Copy className="h-4 w-4" aria-hidden />
          )}
          {copied ? "Copied" : "Copy booking summary"}
        </button>
      </div>

      {submitted ? (
        <p className="mt-4 text-sm text-muted" role="status">
          WhatsApp should have opened with your summary. Press send there, and
          we will reply to confirm your time.
        </p>
      ) : null}
    </form>
  );
}
