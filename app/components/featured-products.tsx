import Link from "next/link";
import type { Product } from "../data/catalog";
import { CategoryImage } from "./category-image";

const currencyFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function FeaturedProducts({ products }: { products: Product[] }) {
  const featured = products.filter((product) => product.status !== "draft").slice(0, 6);
  if (featured.length === 0) return null;

  return (
    <section className="bg-[#f5f5f5] py-12 sm:py-16" aria-labelledby="featured-products-title">
      <div className="home-container">
        <div className="mb-7 text-center sm:mb-9">
          <span
            className="mx-auto mb-4 block h-1 w-14 rounded-full bg-[#08788c]"
            aria-hidden="true"
          />
          <h2
            id="featured-products-title"
            className="text-3xl font-semibold leading-tight text-[#172d36] sm:text-4xl"
          >
            Featured Products
          </h2>
        </div>
        <div className="mx-auto flex max-w-[1180px] flex-wrap justify-center gap-5 lg:gap-6">
          {featured.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${encodeURIComponent(product.slug)}`}
              className="group flex w-full max-w-[360px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#172d36] no-underline transition-colors hover:border-[#08788c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08788c] sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-1rem)]"
              aria-label={`View ${product.name}, ${currencyFormatter.format(product.price)}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f1f7f7]">
                <CategoryImage
                  src={product.image}
                  alt=""
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 48vw, 94vw"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                <h3 className="text-lg font-semibold leading-6 group-hover:underline group-hover:underline-offset-4">
                  {product.name}
                </h3>
                <div className="mt-auto flex flex-wrap items-baseline gap-2">
                  <strong className="text-xl font-semibold">
                    {currencyFormatter.format(product.price)}
                  </strong>
                  {product.oldPrice && product.oldPrice > product.price && (
                    <del className="text-sm text-slate-500">
                      {currencyFormatter.format(product.oldPrice)}
                    </del>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
