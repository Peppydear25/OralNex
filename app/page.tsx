import type { Metadata } from "next";
import Image from "next/image";
import { FileText, Phone, ShoppingBasket } from "lucide-react";
import { StaticHero } from "./components/static-hero";
import { CategoryCards } from "./components/category-cards";
import { FeaturedProducts } from "./components/featured-products";
import { HomeMotion } from "./components/home-motion";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { getPublicCatalog } from "./data/server-catalog";

export const metadata: Metadata = {
  title: "Nitrile Exam Gloves & Surgical Face Masks",
  description:
    "Shop nitrile examination gloves and disposable surgical face masks for dental practices, clinics, and everyday care at OralNex.",
  alternates: { canonical: "/" },
};

export default async function Home() {
  const catalog = await getPublicCatalog();

  return (
    <main className="homepage min-w-0 w-full overflow-x-clip">
      <HomeMotion />
      <SiteHeader />

      <section className="w-full overflow-hidden" aria-label="Shop nitrile gloves and face masks">
        <StaticHero />
      </section>

      <section
        data-home-reveal
        className="home-container relative isolate my-12 py-8 sm:my-16 sm:py-12"
        id="categories"
        aria-labelledby="categories-title"
      >
        <h2 className="sr-only" id="categories-title">
          Shop by category
        </h2>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 block overflow-hidden text-center font-serif text-[clamp(2.75rem,10vw,10rem)] font-black italic leading-none tracking-[-0.07em] text-[#caf2f2] uppercase select-none"
        >
          Categories
        </span>
        {catalog ? (
          <CategoryCards collections={catalog.collections} />
        ) : (
          <p className="text-sm text-slate-600">Categories are temporarily unavailable.</p>
        )}
      </section>

      {catalog && <FeaturedProducts products={catalog.products} />}

      <section
        data-home-reveal
        className="bg-[#ffffff] py-12 sm:py-16"
        aria-labelledby="product-spotlight-title"
      >
        <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1304px] items-center gap-8 sm:w-[calc(100%-3rem)] lg:grid-cols-2 lg:gap-10">
          <Image
            src="/product-spotlight.jpeg"
            alt="OralNex nitrile exam gloves product packaging"
            width={1200}
            height={896}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full"
          />
          <div className="max-w-[600px]">
            <h2
              id="product-spotlight-title"
              className="text-xl font-normal leading-tight text-[#172d36] sm:text-2xl"
            >
              OralNex
            </h2>
            <h3 className="mt-4 text-base font-bold uppercase leading-tight text-[#172d36] sm:text-lg">
              Nitrile Exam Gloves
            </h3>
            <p className="mt-4 text-sm leading-6 text-[#172d36] sm:text-base sm:leading-7">
              OralNex nitrile exam gloves are single-use, powder-free, non-sterile, and latex-free,
              offering an ambidextrous fit with reliable sensitivity and protection for routine
              exams and general care.
            </p>
          </div>
        </div>
      </section>

      <section
        data-home-reveal
        className="home-container my-14 sm:my-20"
        aria-labelledby="why-choose-oralnex-title"
      >
        <div className="mb-8 text-center sm:mb-10">
          <h2
            id="why-choose-oralnex-title"
            className="text-2xl font-semibold leading-tight text-[#172d36] sm:text-4xl"
          >
            Why Choose OralNex?
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8">
            <span className="grid size-12 place-items-center text-black" aria-hidden="true">
              <FileText className="size-9" strokeWidth={1.8} />
            </span>
            <h3 className="mt-5 text-base font-semibold text-[#172d36] sm:text-lg">
              Details you can compare
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Review product specifications, available options, and packaging before you choose.
            </p>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8">
            <span className="grid size-12 place-items-center text-black" aria-hidden="true">
              <ShoppingBasket className="size-9" strokeWidth={1.8} />
            </span>
            <h3 className="mt-5 text-base font-semibold text-[#172d36] sm:text-lg">
              Clear ordering
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              See quantities and prices before checkout, with delivery options shown as you order.
            </p>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8">
            <span className="grid size-12 place-items-center text-black" aria-hidden="true">
              <Phone className="size-9" strokeWidth={1.8} />
            </span>
            <h3 className="mt-5 text-base font-semibold text-[#172d36] sm:text-lg">
              Support when you need it
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Contact our team with questions about products, orders, or delivery.
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
