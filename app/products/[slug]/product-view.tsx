import Link from "next/link";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import type { Product } from "../../data/catalog";
import { ProductDetail } from "./product-detail";
import { ProductInformation } from "./product-information";

export function ProductView({ product }: { product: Product }) {
  return (
    <>
      <SiteHeader />
      <main className="min-w-0 overflow-x-clip bg-white pb-20 text-[#253138]">
        <div className="mx-auto w-[calc(100%-3rem)] max-w-[1280px] pt-7 text-sm text-slate-500 max-sm:w-[calc(100%-1.75rem)] max-sm:pt-5">
          <Link className="no-underline transition hover:text-[#08788c]" href="/shop">
            Shop supplies
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-slate-700">{product.name}</span>
        </div>
        <ProductDetail product={product} />
        <ProductInformation product={product} />
      </main>
      <SiteFooter />
    </>
  );
}
