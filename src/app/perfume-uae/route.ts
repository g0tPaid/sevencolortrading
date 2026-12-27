import { perfumeHello } from "@/lib/perfume-page";
import { whatsappHref } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

/** Short link for Instagram: opens WhatsApp, where SoloFlow replies with the perfume page. */
export function GET() {
  return new Response(null, {
    status: 302,
    headers: { Location: whatsappHref(perfumeHello), "X-Robots-Tag": "noindex", "Cache-Control": "no-store" },
  });
}
