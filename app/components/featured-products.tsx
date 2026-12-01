"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "../data/catalog";
import { CategoryImage } from "./category-image";

const currencyFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function FeaturedProducts({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const featured = products.filter((product) => product.status !== "draft").slice(0, 6);
  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollLeft(track.scrollLeft > 1);
    setCanScrollRight(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(updateArrows);
    observer.observe(track);
    updateArrows();
    return () => observer.disconnect();
  }, [updateArrows, featured.length]);

  const scrollProducts = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  if (featured.length === 0) return null;

  return (
    <section
      data-home-reveal
      className="bg-[#f5f5f5] py-12 sm:py-16"
      aria-labelledby="featured-products-title"
    >
      <div className="home-container">
        <div className="mb-7 text-center sm:mb-9">
          <h2
            id="featured-products-title"
            className="text-2xl font-semibold leading-tight text-[#172d36] sm:text-4xl"
          >
            Featured Products
          </h2>
        </div>
        <div className="relative mx-auto max-w-[1120px]">
          <button
            type="button"
            onClick={() => scrollProducts(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous featured products"
            className="absolute -left-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-[#172d36] shadow-md disabled:opacity-40 sm:hidden"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <div
            ref={trackRef}
            onScroll={updateArrows}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 sm:grid sm:grid-cols-2 sm:justify-items-center sm:gap-5 sm:overflow-visible sm:pb-0 xl:grid-cols-3 xl:gap-6"
            role="region"
            aria-label="Featured products"
            tabIndex={0}
          >
            {featured.map((product) => (
              <article
                key={product.slug}
                className="group flex w-[calc((100%-0.75rem)/2)] max-w-[350px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#172d36] shadow-sm transition-colors hover:border-[#08788c] sm:w-full sm:shrink"
              >
                <Link
                  href={`/products/${encodeURIComponent(product.slug)}`}
                  className="relative block aspect-[4/3] max-h-[250px] overflow-hidden bg-[#f1f7f7]"
                  aria-label={`View ${product.name}`}
                >
                  <CategoryImage
                    src={product.image}
                    alt=""
                    sizes="(min-width: 1280px) 350px, (min-width: 640px) 48vw, 45vw"
                    fit="cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-3 text-center sm:p-5">
                  <h3 className="min-h-12 text-sm font-semibold leading-5 sm:text-base sm:leading-6">
                    <Link
                      href={`/products/${encodeURIComponent(product.slug)}`}
                      className="hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08788c]"
                    >
                      {product.name}
                      {product.packaging && (
                        <span>
                          {`, Box of ${product.packaging.piecesPerBox} · ${product.packaging.boxesPerCarton} boxes per carton`}
                        </span>
                      )}
                    </Link>
                  </h3>
                  <div className="mt-auto flex flex-wrap items-baseline justify-center gap-x-2 gap-y-0.5 pt-4 sm:pt-5">
                    <strong className="text-base font-semibold text-[#075c6b] sm:text-lg">
                      {currencyFormatter.format(product.price)}
                    </strong>
                    {product.oldPrice && product.oldPrice > product.price && (
                      <del className="text-xs text-slate-500 sm:text-sm">
                        {currencyFormatter.format(product.oldPrice)}
                      </del>
                    )}
                  </div>
                  <Link
                    href={`/products/${encodeURIComponent(product.slug)}`}
                    className="mt-3 self-center py-2 text-xs font-medium text-slate-600 underline underline-offset-4 hover:text-[#08788c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08788c] sm:mt-4 sm:text-sm"
                  >
                    View full details
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollProducts(1)}
            disabled={!canScrollRight}
            aria-label="Next featured products"
            className="absolute -right-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-[#172d36] shadow-md disabled:opacity-40 sm:hidden"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
