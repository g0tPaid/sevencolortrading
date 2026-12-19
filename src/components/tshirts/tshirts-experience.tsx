"use client";

import { useMemo, useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/whatsapp";

type Colour = "Black" | "White";
type Side = "Front" | "Back";
type OrderType = "Print on Demand (POD)" | "Bulk order";

const placements = ["Heart logo", "Big back print"] as const;
const inputClass =
  "glass-input w-full rounded-2xl px-4 py-3 text-ink outline-none placeholder:text-muted/70";

function Tee({ colour, side }: { colour: Colour; side: Side }) {
  const dark = colour === "Black";
  const body = dark ? "#171717" : "#ffffff";
  const edge = dark ? "#2b2b2b" : "#d8d2c8";
  const word = dark ? "#ffffff" : "#111111";
  return (
    <svg viewBox="0 0 520 560" role="img" aria-label={`${colour} custom t-shirt, ${side.toLowerCase()} view`} className="mx-auto w-full max-w-[430px] drop-shadow-2xl">
      <path d="M165 58 L82 92 L38 205 L128 242 L128 502 Q128 522 148 522 L372 522 Q392 522 392 502 L392 242 L482 205 L438 92 L355 58 Q322 104 260 104 Q198 104 165 58 Z" fill={body} stroke={edge} strokeWidth="3" />
      <path d="M178 62 Q205 96 260 96 Q315 96 342 62" fill="none" stroke={edge} strokeWidth="5" />
      <path d="M128 242 L92 168 M392 242 L428 168" stroke={edge} strokeWidth="3" />
      {side === "Front" ? (
        <>
          <image href="/seven-color-mark-clear.png" x="312" y="150" width="54" height="54" />
          <text x="339" y="228" textAnchor="middle" fontSize="19" fontWeight="800" fill={word}>your logo</text>
        </>
      ) : (
        <>
          <image href="/seven-color-mark-clear.png" x="185" y="150" width="150" height="150" />
          <text x="260" y="345" textAnchor="middle" fontSize="38" fontWeight="900" fill={word}>your brand</text>
          <text x="260" y="385" textAnchor="middle" fontSize="22" fontWeight="700" fill="#e31c23">www.yourbrand.com</text>
        </>
      )}
    </svg>
  );
}

export function TshirtsExperience() {
  const [colour, setColour] = useState<Colour>("Black");
  const [side, setSide] = useState<Side>("Front");
  const [chosen, setChosen] = useState<string[]>([...placements]);
  const [orderType, setOrderType] = useState<OrderType>("Print on Demand (POD)");
  const [quantity, setQuantity] = useState("50");
  const [country, setCountry] = useState("");
  const [sizes, setSizes] = useState("");
  const [copied, setCopied] = useState(false);

  const summary = useMemo(
    () =>
      [
        "Hi Sourcing Center, I would like a custom t-shirts quote.",
        "",
        `Order type: ${orderType}`,
        `Colour: ${colour}`,
        `Print placements: ${chosen.join(", ") || "To discuss"}`,
        `Quantity: ${quantity || "To discuss"}`,
        `Sizes: ${sizes || "To discuss"}`,
        `Ship to country: ${country || "To discuss"}`,
        "",
        "Please quote by quantity and print, starting with a sample. Thank you.",
      ].join("\n"),
    [orderType, colour, chosen, quantity, sizes, country],
  );

  const toggle = (p: string) =>
    setChosen((c) => (c.includes(p) ? c.filter((x) => x !== p) : [...c, p]));

  const pill = (active: boolean) =>
    `rounded-full px-5 py-2.5 text-sm font-semibold transition ${active ? "bg-accent text-white" : "border border-line text-ink hover:bg-ink/5"}`;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2">
      <div className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap justify-center gap-2" aria-label="T-shirt colour">
          {(["Black", "White"] as Colour[]).map((c) => (
            <button key={c} type="button" onClick={() => setColour(c)} className={pill(colour === c)}>{c}</button>
          ))}
          {(["Front", "Back"] as Side[]).map((s) => (
            <button key={s} type="button" onClick={() => setSide(s)} className={pill(side === s)}>{s}</button>
          ))}
        </div>
        <div className="rounded-[1.5rem] bg-[#f6f1e7] px-4 py-8">
          <Tee colour={colour} side={side} />
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          {colour} cotton tee, {side.toLowerCase()} view.{" "}
          {side === "Front" ? "Small heart logo." : "Big back print with your website."}{" "}
          Your artwork replaces the sample mark.
        </p>
      </div>

      <form
        className="glass-panel rounded-[1.75rem] p-6 sm:p-8"
        aria-label="Custom t-shirts quote builder"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(whatsappHref(summary), "_blank", "noopener,noreferrer");
        }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Quote builder</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-ink">Build your tee. Get a real quote.</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Print on Demand (POD) or bulk. No invented prices. We quote by quantity, print placements and shipping, and start with a sample you approve from QC photos and video.
        </p>
        <fieldset className="mt-6">
          <legend className="mb-2 text-sm text-muted">Order type</legend>
          <div className="flex flex-wrap gap-2">
            {(["Print on Demand (POD)", "Bulk order"] as OrderType[]).map((t) => (
              <button key={t} type="button" aria-pressed={orderType === t} onClick={() => setOrderType(t)} className={pill(orderType === t)}>{t}</button>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">POD: we print when your customer orders, sample first so you approve quality before selling.</p>
        </fieldset>
        <fieldset className="mt-6">
          <legend className="mb-2 text-sm text-muted">Print placements</legend>
          <div className="flex flex-wrap gap-2">
            {placements.map((p) => (
              <button key={p} type="button" aria-pressed={chosen.includes(p)} onClick={() => toggle(p)} className={pill(chosen.includes(p))}>{p}</button>
            ))}
          </div>
        </fieldset>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1.5 block text-muted">Quantity</span>
            <input inputMode="numeric" value={quantity} onChange={(e) => setQuantity(e.target.value)} className={inputClass} placeholder="50" />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block text-muted">Ship to country</span>
            <input value={country} onChange={(e) => setCountry(e.target.value)} autoComplete="country-name" className={inputClass} placeholder="United States" />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block text-muted">Sizes needed</span>
            <input value={sizes} onChange={(e) => setSizes(e.target.value)} className={inputClass} placeholder="S, M, L, XL mix" />
          </label>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90">
            <MessageCircle className="h-4 w-4" aria-hidden /> Get quote on WhatsApp
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5"
            onClick={async () => {
              await navigator.clipboard.writeText(summary);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2500);
            }}
          >
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
            {copied ? "Copied" : "Copy summary"}
          </button>
          <a href="/book" className="inline-flex items-center rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5">
            Book a consultation
          </a>
        </div>
        <p className="mt-4 text-sm text-muted">WhatsApp +86 180 5926 2730. Send your logo file there and we check print size and placement.</p>
      </form>
    </div>
  );
}
