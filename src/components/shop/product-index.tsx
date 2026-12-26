import Link from "next/link";
import type { PublicShopProduct } from "@/lib/shop/managed-model";
import { productText } from "@/lib/shop/product-seo";
import { categoryLabel, productPath } from "@/lib/shop/storefront";

/** Every product as a plain link, since the grid above shows only the first ones. */
export function ProductIndex({ products }: { products: PublicShopProduct[] }) {
  if (!products.length) return null;
  const categories = [...new Set(products.map((p) => p.category))];
  return (
    <details className="mt-6 rounded-2xl border border-line bg-paper p-4">
      <summary className="cursor-pointer font-semibold">All {products.length} products by category</summary>
      <div className="mt-4 columns-1 gap-8 sm:columns-2 lg:columns-3">
        {categories.map((category) => (
          <section key={category} className="mb-5 break-inside-avoid">
            <h2 className="text-sm font-semibold">{categoryLabel(category)}</h2>
            <ul>{products.filter((p) => p.category === category).map((p) => <li key={p.id}><Link href={productPath(p.id)} prefetch={false} className="block py-1.5 text-sm text-muted hover:text-ink hover:underline">{productText(p).title}</Link></li>)}</ul>
          </section>
        ))}
      </div>
    </details>
  );
}
