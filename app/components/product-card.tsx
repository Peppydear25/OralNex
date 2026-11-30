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
  const packaging = product.packaging
    ? `, Box of ${product.packaging.piecesPerBox} · ${product.packaging.boxesPerCarton} boxes per carton`
    : "";

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#172d36] no-underline shadow-sm transition-colors hover:border-[#08788c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08788c]"
    >
      <div className="relative aspect-[4/3] bg-[#f1f7f7]">
        <CategoryImage
          src={product.image}
          alt=""
          fit="contain"
          loading={eagerImage ? "eager" : "lazy"}
          sizes="(min-width: 1280px) 380px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 94vw"
        />
      </div>
      <div className="flex flex-1 flex-col items-center px-5 py-6 text-center sm:px-6">
        <h2 className="text-base font-semibold leading-6 underline decoration-1 underline-offset-4 sm:text-lg">
          {productName}
          {packaging}
        </h2>
        <div className="mt-6 flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1">
          <strong className="text-xl font-semibold text-[#006c80]">
            {currencyFormatter.format(product.price)}
          </strong>
          {product.oldPrice && product.oldPrice > product.price && (
            <del className="text-sm text-slate-500">
              {currencyFormatter.format(product.oldPrice)}
            </del>
          )}
        </div>
        <span className="mt-6 flex min-h-11 items-center justify-center gap-2 self-stretch rounded-full bg-[#e8f4f6] px-4 text-sm font-semibold text-[#08788c] transition-colors group-hover:bg-[#08788c] group-hover:text-white">
          View product details <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
