import { MetaPixel } from "@/components/analytics/meta-pixel";
import { PageviewBeacon } from "@/components/analytics/pageview-beacon";
import { WhatsAppProvider } from "@/components/layout/whatsapp-context";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";

/** A page of its own for perfume sellers, so it has a short header instead of the full site menu. */
export default function PerfumeLayout({ children }: { children: React.ReactNode }) {
  return (
    <WhatsAppProvider>
      {children}
      <WhatsAppFloat />
      <PageviewBeacon />
      <MetaPixel />
    </WhatsAppProvider>
  );
}
