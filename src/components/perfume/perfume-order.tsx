"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useWhatsAppPrefill } from "@/components/layout/whatsapp-context";
import {
  perfumeCities,
  perfumeCopy,
  perfumeMessage,
  quantities,
  type PerfumeLang,
} from "@/lib/perfume-page";
import { inRange, itemSize, itemsIn, sizeRanges, type PerfumeGroup, type SizeRange } from "@/lib/perfume-catalogue";
import { whatsappHref } from "@/lib/whatsapp";
import styles from "./perfume.module.css";

const groups: PerfumeGroup[] = ["perfume", "dukhoon"];
const PAGE = 24;

/** Tap the products, then send them as one ready-made WhatsApp message. */
export function PerfumeOrder({ lang }: { lang: PerfumeLang }) {
  const t = perfumeCopy[lang];
  const [group, setGroup] = useState<PerfumeGroup>("perfume");
  const [size, setSize] = useState<SizeRange | null>(null);
  const [shown, setShown] = useState(PAGE);
  const [items, setItems] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<string | null>(null);
  const [logo, setLogo] = useState(false);
  const [city, setCity] = useState<string | null>(null);
  const [sendVisible, setSendVisible] = useState(false);
  const sendRef = useRef<HTMLDivElement>(null);
  const { setMessage } = useWhatsAppPrefill();
  const message = perfumeMessage(lang, { items, quantity, logo, city });

  // The floating WhatsApp button sends the same message as the button here.
  useEffect(() => {
    setMessage(message);
    return () => setMessage(undefined);
  }, [message, setMessage]);

  // The bar at the bottom of the phone screen hides once the full send button is on screen.
  useEffect(() => {
    if (!sendRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setSendVisible(entry.isIntersecting));
    observer.observe(sendRef.current);
    return () => observer.disconnect();
  }, []);

  const list = itemsIn(group).filter((item) => inRange(item, size));
  const unit = group === "perfume" ? t.ml : t.grams;
  const toggle = (id: string) =>
    setItems((now) => (now.includes(id) ? now.filter((item) => item !== id) : [...now, id]));

  return (
    <section id="choose" className={styles.section} aria-labelledby="choose-title">
      <h2 id="choose-title">{t.pickTitle}</h2>
      <p className={styles.sub}>{t.pickLead}</p>
      <div className={styles.groups} role="group" aria-label={t.pickTitle}>
        {groups.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={group === id}
            onClick={() => {
              setGroup(id);
              setSize(null);
              setShown(PAGE);
            }}
          >
            {t.groups[id]} <bdi>{itemsIn(id).length}</bdi>
          </button>
        ))}
      </div>
      <div className={styles.sizes} role="group" aria-label={t.sizeFilter}>
        <span>{t.sizeFilter}</span>
        {[null, ...sizeRanges].map((range) => (
          <button
            key={range?.id ?? "all"}
            type="button"
            aria-pressed={size === (range?.id ?? null)}
            onClick={() => {
              setSize(range?.id ?? null);
              setShown(PAGE);
            }}
          >
            {range ? (
              <>
                <bdi dir="ltr">{range.label}</bdi> {unit}
              </>
            ) : (
              t.allSizes
            )}
          </button>
        ))}
      </div>
      <div className={styles.items}>
        {list.slice(0, shown).map((item) => (
          <label key={item.code} className={styles.item}>
            <input
              type="checkbox"
              checked={items.includes(item.code)}
              onChange={() => toggle(item.code)}
              className="sr-only"
            />
            <span className={styles.itemImage}>
              <Image src={item.image} alt="" fill sizes="(min-width: 900px) 270px, 50vw" />
              <span className={styles.tick} aria-hidden>
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
            <span className={styles.itemName}>{item[lang]}</span>
            <span className={styles.itemSize}>
              {item.noSize ? null : <span>{itemSize(item, lang) ?? t.askSize}</span>}
              <bdi dir="ltr">{item.code}</bdi>
            </span>
          </label>
        ))}
      </div>
      {list.length > shown ? (
        <button type="button" className={styles.more} onClick={() => setShown((now) => now + PAGE)}>
          {t.more} (<bdi>{list.length - shown}</bdi>)
        </button>
      ) : null}
      <p className={styles.note}>{t.pickNote}</p>

      <div className={styles.order}>
        <fieldset className={styles.quantity}>
          <legend>{t.quantity}</legend>
          <div>
            {[...quantities, null].map((value) => (
              <label key={value ?? "unsure"} className={styles.chip}>
                <input
                  type="radio"
                  name="quantity"
                  checked={quantity === value}
                  onChange={() => setQuantity(value)}
                  className="sr-only"
                />
                <span>{value ? <bdi dir="ltr">{value}</bdi> : t.unsure}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className={styles.quantity}>
          <legend>{t.city}</legend>
          <div>
            {perfumeCities.map((place) => (
              <label key={place.id} className={styles.chip}>
                <input
                  type="radio"
                  name="city"
                  checked={city === place.id}
                  onChange={() => setCity(place.id)}
                  className="sr-only"
                />
                <span>{place[lang]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className={styles.logo}>
          <input type="checkbox" checked={logo} onChange={(event) => setLogo(event.target.checked)} />
          <span>{t.logo}</span>
        </label>
        <div className={styles.send} ref={sendRef}>
          <p aria-live="polite" className={styles.count}>
            {items.length ? `${t.chosen} ${items.length}` : ""}
          </p>
          <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className={styles.primary}>
            {t.send}
          </a>
          <p className={styles.note}>{t.sendHint}</p>
        </div>
      </div>

      {items.length && !sendVisible ? (
        <div className={styles.bar}>
          <span>
            {t.chosen} {items.length}
          </span>
          <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className={styles.primary}>
            {t.barSend}
          </a>
        </div>
      ) : null}
    </section>
  );
}
