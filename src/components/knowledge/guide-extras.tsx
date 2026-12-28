import Link from "next/link";
import { knowledgeArticles } from "@/lib/content";
import { guideExtras, relatedGuides } from "@/lib/guide-extras";

const link = "font-medium text-ink underline decoration-accent/40 underline-offset-4";
const heading = "mt-12 font-display text-2xl font-semibold text-ink";

/** Extra sections, questions, sources and next guides under each buying guide. */
export function GuideExtras({ slug }: { slug: string }) {
  const extra = guideExtras[slug];
  const related = relatedGuides(slug)
    .map((id) => knowledgeArticles.find((article) => article.slug === id))
    .filter((article) => article !== undefined);
  return (
    <>
      {extra?.sections.map((section) => {
        const List = section.ordered ? "ol" : "ul";
        return (
          <section key={section.title}>
            <h2 className={heading}>{section.title}</h2>
            {section.list ? (
              <List className={`mt-5 space-y-2 pl-5 text-base leading-relaxed ${section.ordered ? "list-decimal" : "list-disc"}`}>
                {section.list.map((item) => <li key={item}>{item}</li>)}
              </List>
            ) : null}
            {section.text?.map((text) => <p key={text} className="mt-4 text-base leading-relaxed">{text}</p>)}
          </section>
        );
      })}
      {extra?.faqs.length ? (
        <>
          <h2 className={heading}>Common questions</h2>
          <dl className="mt-6 space-y-4">
            {extra.faqs.map((item) => (
              <div key={item.q} className="glass-card rounded-2xl p-5">
                <dt className="font-medium text-ink">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed" data-seo-answer>{item.a}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : null}
      {extra?.sources ? (
        <p className="mt-8 text-sm leading-relaxed">
          Official sources, checked in December 2026:{" "}
          {extra.sources.map((source, i) => (
            <span key={source.href}>
              {i ? "; " : ""}
              <a href={source.href} target="_blank" rel="noopener noreferrer" className={link}>{source.label}</a>
            </span>
          ))}
          . Rules change, so confirm them with a customs broker before you order. This is general information, not legal advice.
        </p>
      ) : null}
      {related.length ? (
        <nav aria-label="Related guides">
          <h2 className={heading}>Read next</h2>
          <ul className="mt-5 space-y-3">
            {related.map((article) => <li key={article.slug}><Link href={`/knowledge/${article.slug}`} className={link}>{article.title}</Link></li>)}
          </ul>
        </nav>
      ) : null}
    </>
  );
}
