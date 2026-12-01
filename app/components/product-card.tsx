import Link from "next/link";
import type { Product } from "../data/catalog";
import { CategoryImage } from "./category-image";

const currencyFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function ProductCard({
  product,
  eagerImage = false,
}: {
  product: Product;
  eagerImage?: boolean;
}) {
  const productName = /^oralnex\b/i.test(product.name) ? product.name : `OralNex ${product.name}`;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#172d36] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Link
        href={`/products/${encodeURIComponent(product.slug)}`}
        aria-label={`View ${productName}`}
        className="relative block aspect-[5/4] overflow-hidden border-b border-slate-100 bg-[#f5f8fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08788c]"
      >
        <CategoryImage
          src={product.image}
          alt=""
          fit="cover"
          loading={eagerImage ? "eager" : "lazy"}
          sizes="(min-width: 1280px) 380px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 45vw"
        />
      </Link>
      <div className="flex flex-1 flex-col px-3 py-4 sm:px-6 sm:py-6">
        <div className="flex items-center justify-between gap-1.5">
          <p className="text-[10px] font-bold tracking-[0.12em] text-slate-400 uppercase sm:text-xs">
            {product.category}
          </p>
          <span
            className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold whitespace-nowrap sm:px-2 sm:text-xs ${product.stock ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}
          >
            <span aria-hidden="true">● </span>
            {product.stock ? "In stock" : "Out of stock"}
          </span>
        </div>
        <h2 className="mt-1.5 text-sm font-semibold leading-5 text-[#172d36] sm:text-lg sm:leading-6">
          <Link
            href={`/products/${encodeURIComponent(product.slug)}`}
            className="text-[#172d36] no-underline hover:text-[#08788c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08788c]"
          >
            {productName}
          </Link>
        </h2>
        {product.packaging && (
          <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-semibold text-slate-600 sm:text-xs">
            <span className="rounded-md bg-slate-100 px-2 py-1">
              {product.packaging.piecesPerBox} / Box
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-1">
              {product.packaging.boxesPerCarton} Boxes / Carton
            </span>
          </div>
        )}
        <div className="mt-1 border-t border-slate-100 pt-2 sm:mt-2 sm:pt-2">
          <div>
            <div className="flex flex-wrap items-baseline gap-x-1">
              <strong className="text-lg font-bold text-[#172d36] sm:text-2xl">
                {currencyFormatter.format(product.price)}
              </strong>
              {product.packaging && <span className="text-xs text-slate-400">/ box</span>}
            </div>
            {product.oldPrice && product.oldPrice > product.price && (
              <del className="text-xs text-slate-400">
                {currencyFormatter.format(product.oldPrice)}
              </del>
            )}
          </div>
        </div>
        <Link
          href={`/products/${encodeURIComponent(product.slug)}`}
          className="mt-auto flex min-h-11 items-center justify-center gap-2 pt-3 text-center text-xs font-semibold text-[#08788c] no-underline hover:text-[#066678] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08788c] sm:text-sm"
        >
          View Details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
