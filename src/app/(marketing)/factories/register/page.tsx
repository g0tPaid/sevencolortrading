import type { Metadata } from "next";
import Link from "next/link";
import { FactoryGrowthPill } from "@/components/factories/factory-growth-pill";
import { FactoryRegisterForm } from "@/components/factories/factory-register-form";
import { FactoryLabel } from "@/components/layout/factory-label";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
import { CtaBand } from "@/components/shared/page-shell";
import { Container } from "@/components/ui/primitives";
import { company } from "@/lib/content";
import { whatsappPresets } from "@/lib/whatsapp";
import { pages } from "@/lib/route-seo";

export const metadata: Metadata = pages.factoriesRegister;

const joinBenefits = [
  {
    en: "Reach overseas buyers through Seven Color Trading’s sourcing network.",
    zh: "对接海外买家：进入已通过 Seven Color Trading 采购的进口商与品牌的供应商短名单。",
  },
  {
    en: "Get considered for buyer RFQs and hosted factory visits from the China desk.",
    zh: "询盘与访厂：有机会承接买家询盘，并纳入中国团队安排的访华验厂行程。",
  },
  {
    en: "Partner with a China–UAE trade company that already runs sourcing, photo/video QC, and 3PL hubs in China and the UAE.",
    zh: "中阿贸易伙伴：与已负责采购、验货，并在厦门、阿联酋自营仓储（3PL）的贸易公司合作。",
  },
  {
    en: "Applications are reviewed for license, capacity, and buyer fit, not an automatic public listing.",
    zh: "审核入驻：中国团队审核执照、产能与匹配度；提交申请不会自动公开展示。",
  },
] as const;

function FactoryJoinBrief() {
  return (
    <article className="glass-card rounded-[1.5rem] p-6 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">为什么入驻</p>
      <h2 className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">Why join</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Apply to join Seven Color Trading’s vendor shortlist for Sourcing Center buyers. We are a
        China–UAE sourcing partner, not a public marketplace.
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted" lang="zh-CN">
        入驻 Seven Color Trading 供应商库，对接 Sourcing Center 的海外买家。我们是中阿采购合作方，不是公开集市。
      </p>
      <ul className="mt-5 space-y-3.5">
        {joinBenefits.map((item) => (
          <li key={item.en} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            <div>
              <p className="text-sm leading-relaxed text-ink">{item.en}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted" lang="zh-CN">
                {item.zh}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function FactoryRegisterPage() {
  return (
    <>
      <WhatsAppPrefill message={whatsappPresets.factories} />
      <Container className="pb-16 pt-28 sm:pt-32">
        <p className="section-kicker">
          {company.legalName} · China · 工厂登记
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          <FactoryLabel />: register as a vendor
        </h1>
        <p className="mt-2 font-display text-xl text-accent sm:text-2xl">工厂供应商登记</p>
        <FactoryGrowthPill className="mt-5" />
        <p className="mt-4 max-w-2xl text-muted sm:text-lg">
          Apply to supply Sourcing Center buyers through {company.legalNameFull}. We work
          with verified factories across China, this is not a marketplace free-for-all.
        </p>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          申请成为供应商，向 Sourcing Center 买家供货。我们只合作经核实的工厂，不会对所有申请自动上架。
        </p>

        <a href="#freight-forwarders" className="mt-5 inline-flex rounded-full border border-accent/30 px-5 py-2.5 text-sm font-semibold text-accent hover:bg-accent-soft">
          Register as a freight forwarder · 货运代理登记
        </a>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28">
            <FactoryJoinBrief />
          </div>
          <FactoryRegisterForm />
        </div>

        <section id="freight-forwarders" aria-labelledby="freight-forwarders-title" className="mt-12 grid scroll-mt-28 items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-card rounded-[1.5rem] p-6">
            <h2 id="freight-forwarders-title" className="font-display text-2xl font-semibold text-ink">Freight forwarder registration</h2>
            <p className="mt-2 text-accent" lang="zh-CN">货运代理合作登记</p>
            <p className="mt-4 text-muted">Apply to support Sourcing Center shipments. Tell us which freight services and trade lanes your company handles so our logistics team can review your application.</p>
            <p className="mt-2 text-sm text-muted" lang="zh-CN">欢迎申请成为物流合作伙伴。请填写贵公司的货运服务及主要航线，供我们的物流团队审核。</p>
          </div>
          <FactoryRegisterForm freightForwarder />
        </section>

        <aside className="mt-10 glass-card rounded-[1.5rem] p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Optional next step · 可选下一步
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">
            Build an international presence, separately from vendor registration
          </h2>
          <p className="mt-2 font-display text-lg text-accent">国际化形象服务，与供应商登记相互独立</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
            Registering as a vendor is free and is never tied to a purchase. If you also want a
            professional English factory website or marketplace listings for overseas buyers, see
            Factory International Growth Services.
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted" lang="zh-CN">
            供应商登记免费，绝不要求先购买任何套餐。若您还希望面向海外买家做专业英文工厂官网或平台商品上架，可了解工厂出海形象服务。
          </p>
          <Link
            href="/factory-growth"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:opacity-90"
          >
            Factory growth · 工厂国际形象
          </Link>
        </aside>
      </Container>
      <CtaBand
        title="Already a buyer?"
        description="Send an RFQ and a relationship manager replies within 24 hours from China or the UAE."
        whatsappMessage={whatsappPresets.rfq}
      />
    </>
  );
}
