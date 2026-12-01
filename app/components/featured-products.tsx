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
                className="group flex w-[calc((100%-0.75rem)/2)] max-w-[350px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#172d36] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:w-full sm:shrink motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <Link
                  href={`/products/${encodeURIComponent(product.slug)}`}
                  className="relative block aspect-[5/4] overflow-hidden border-b border-slate-100 bg-[#f5f8fa]"
                  aria-label={`View ${product.name}`}
                >
                  <CategoryImage
                    src={product.image}
                    alt=""
                    sizes="(min-width: 1280px) 350px, (min-width: 640px) 48vw, 45vw"
                    fit="contain"
                  />
                </Link>
                <div className="flex flex-1 flex-col px-3 py-4 sm:px-6 sm:py-6">
                  <p className="text-[10px] font-bold tracking-[0.12em] text-slate-400 uppercase sm:text-xs">
                    {product.category}
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold leading-5 sm:text-lg sm:leading-6">
                    <Link
                      href={`/products/${encodeURIComponent(product.slug)}`}
                      className="text-[#172d36] no-underline hover:text-[#08788c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08788c]"
                    >
                      {/^oralnex\b/i.test(product.name) ? product.name : `OralNex ${product.name}`}
                    </Link>
                  </h3>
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
                  <div className="mt-1 flex flex-wrap items-end justify-between gap-x-2 gap-y-2 border-t border-slate-100 pt-2 sm:mt-2 sm:pt-2">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-1">
                        <strong className="text-lg font-bold text-[#172d36] sm:text-2xl">
                          {currencyFormatter.format(product.price)}
                        </strong>
                        {product.packaging && <span className="text-xs text-slate-400">/ box</span>}
                      </div>
                      {product.packaging && (
                        <p className="text-[10px] text-slate-400 sm:text-xs">
                          {currencyFormatter.format(
                            product.price * product.packaging.boxesPerCarton,
                          )}{" "}
                          per carton
                        </p>
                      )}
                      {product.oldPrice && product.oldPrice > product.price && (
                        <del className="text-xs text-slate-400">
                          {currencyFormatter.format(product.oldPrice)}
                        </del>
                      )}
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap sm:text-xs ${product.stock ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}
                    >
                      <span aria-hidden="true">● </span>
                      {product.stock ? "In stock" : "Out of stock"}
                    </span>
                  </div>
                  <Link
                    href={`/products/${encodeURIComponent(product.slug)}`}
                    className="mt-auto self-center pt-4 text-center text-xs font-semibold text-[#08788c] no-underline hover:text-[#066678] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08788c] sm:text-sm"
                  >
                    View Details <span aria-hidden="true">→</span>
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
