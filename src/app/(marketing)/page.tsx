import type { Metadata } from "next";
import Link from "next/link";
import { BrandStatement } from "@/components/home/brand-statement";
import { HomeServices, HomeSteps } from "@/components/home/home-services";
import { WhatsAppPrefill } from "@/components/layout/whatsapp-prefill";
import { V2Cta } from "@/components/v2/v2-cta";
import { V2Hero } from "@/components/v2/v2-hero";
import { V2Trust } from "@/components/v2/v2-trust";
import { CommonQuestions } from "@/components/seo/common-questions";
import { QcApprovalBand } from "@/components/trust/qc-approval";
import { RealProof } from "@/components/trust/real-proof";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/primitives";
import { pages } from "@/lib/route-seo";
import { homepageAggregateFaqJsonLd } from "@/lib/seo";
import { homepageAggregateFaqs } from "@/lib/v2-content";
import { whatsappPresets } from "@/lib/whatsapp";

export const metadata: Metadata = pages.home;

export default function HomePage() {
  return (
    <>
      <JsonLd data={homepageAggregateFaqJsonLd()} />
      <WhatsAppPrefill message={whatsappPresets.home} />
      <V2Hero />
      <HomeServices />
      <RealProof />
      <QcApprovalBand />
      <HomeSteps />
      <V2Trust />
      <Container className="pb-4">
        <CommonQuestions items={homepageAggregateFaqs} heading="Common questions" />
        <p className="mt-6 text-sm text-muted">
          Full list:{" "}
          <Link href="/faq" className="font-medium text-ink underline decoration-accent/40 underline-offset-4">
            sourcing.center/faq
          </Link>
          .
        </p>
      </Container>
      <V2Cta />
      <BrandStatement />
    </>
  );
}
