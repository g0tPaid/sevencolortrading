import type { Metadata } from "next";
import { PerfumePage } from "@/components/perfume/perfume-page";
import { perfumeMetadata } from "@/lib/route-seo";

export const metadata: Metadata = perfumeMetadata("ar");

export default function Page() {
  return <PerfumePage lang="ar" />;
}
