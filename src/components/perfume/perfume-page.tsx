import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { perfumeCopy, perfumeFromAed, perfumeMessage, perfumePaths, type PerfumeLang } from "@/lib/perfume-page";
import { faqPageJsonLd } from "@/lib/seo";
import { breadcrumbGraph } from "@/lib/structured-data";
import { whatsappHref } from "@/lib/whatsapp";
import { PerfumeOrder } from "./perfume-order";
import styles from "./perfume.module.css";

const proofPhotos = ["/perfume/bottle-hand.webp", "/proof/logo-gift-boxes.webp", "/proof/branded-parcels.webp", "/proof/carton-weighing.webp"];

export function PerfumePage({ lang }: { lang: PerfumeLang }) {
  const t = perfumeCopy[lang];
  const other: PerfumeLang = lang === "ar" ? "en" : "ar";
  const photoLink = whatsappHref(perfumeMessage(lang));

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={styles.page}>
      <JsonLd data={faqPageJsonLd([...t.faqs])} />
      <JsonLd
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: t.title, path: perfumePaths[lang] },
        ])}
      />
      <header className={styles.header}>
        <Link href="/" className={styles.brand} dir="ltr">
          <Image src="/seven-color-mark-clear.png" alt="" width={26} height={26} />
          sourcing.center
        </Link>
        <Link href={perfumePaths[other]} hrefLang={other} lang={other} className={styles.lang}>
          {t.otherLang}
        </Link>
      </header>

      <main id="main">
        <section className={styles.hero}>
          <div className={styles.photo}>
            <Image
              src="/perfume/bottle-hero.webp"
              alt={t.bottleAlt}
              fill
              priority
              sizes="(min-width: 900px) 50vw, 100vw"
              className={styles.bottleImage}
            />
          </div>
          <div className={styles.heroText}>
            <h1>{t.title}</h1>
            <p data-seo-answer>{t.lead}</p>
            <div className={styles.price}>
              <p>
                {t.price[0]}{" "}
                <strong>
                  <b>{perfumeFromAed}</b> {t.price[1]}
                </strong>{" "}
                {t.price[2]}
              </p>
              <small>{t.priceNote}</small>
            </div>
            <div className={styles.actions}>
              <a href="#choose" className={styles.primary}>
                {t.start}
              </a>
              <a href={photoLink} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
                {t.whatsapp}
              </a>
            </div>
          </div>
        </section>

        <PerfumeOrder lang={lang} />

        <section className={styles.steps} aria-labelledby="steps-title">
          <div className={styles.section}>
            <h2 id="steps-title">{t.stepsTitle}</h2>
            <ol>
              {t.steps.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="proof-title">
          <h2 id="proof-title">{t.proofTitle}</h2>
          <div className={styles.proof}>
            {proofPhotos.map((src, i) => (
              <figure key={src}>
                <span>
                  <Image src={src} alt={t.proof[i]} fill sizes="(min-width: 900px) 360px, 70vw" />
                </span>
                <figcaption>{t.proof[i]}</figcaption>
              </figure>
            ))}
          </div>
          <div className={styles.storage}>
            <h3>{t.storageTitle}</h3>
            <p>{t.storageText}</p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title">{t.faqTitle}</h2>
          <div className={styles.faqs}>
            {t.faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.end}>
          <h2>{t.endTitle}</h2>
          <p>{t.endText}</p>
          <a href={photoLink} target="_blank" rel="noopener noreferrer" className={styles.primary}>
            {t.whatsapp}
          </a>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>{t.branch}</p>
        <nav aria-label={t.links.home}>
          <Link href="/pricing">{t.links.pricing}</Link>
          <Link href="/shop/policies/privacy">{t.links.privacy}</Link>
          <Link href="/">{t.links.home}</Link>
          {t.linksNote ? <span>({t.linksNote})</span> : null}
        </nav>
      </footer>
    </div>
  );
}
