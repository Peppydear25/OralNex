import type { Metadata } from "next";
import Image from "next/image";
import { StaticHero } from "./components/static-hero";
import { CategoryCards } from "./components/category-cards";
import { FeaturedProducts } from "./components/featured-products";
import { HomeBenefits } from "./components/home-benefits";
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
      <SiteHeader />

      <section className="w-full overflow-hidden" aria-label="Shop nitrile gloves and face masks">
        <StaticHero />
      </section>

      <section
        className="home-container my-12 sm:my-16"
        id="categories"
        aria-labelledby="categories-title"
      >
        <div className="mb-6 text-center sm:mb-8">
          <div>
            <span
              className="mx-auto mb-4 block h-1 w-14 rounded-full bg-[#08788c]"
              aria-hidden="true"
            />
            <h2
              className="text-3xl font-semibold leading-tight text-[#172d36] sm:text-4xl"
              id="categories-title"
            >
              Shop by category
            </h2>
          </div>
        </div>
        {catalog ? (
          <CategoryCards collections={catalog.collections} />
        ) : (
          <p className="text-sm text-slate-600">Categories are temporarily unavailable.</p>
        )}
      </section>

      <HomeBenefits />

      {catalog && <FeaturedProducts products={catalog.products} />}

      <section
        className="border-y border-[#d9e9ec] bg-[#f5fafb] py-14 sm:py-20"
        aria-labelledby="product-spotlight-title"
      >
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1280px] sm:w-[calc(100%-3rem)]">
          <div className="mb-8 text-center sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#08788c]">
              A closer look
            </p>
            <h2
              id="product-spotlight-title"
              className="mt-2 text-3xl font-semibold leading-tight text-[#172d36] sm:text-4xl"
            >
              Product Spotlight
            </h2>
          </div>
          <div className="grid items-center gap-8 rounded-3xl border border-[#dcebed] bg-white p-4 shadow-[0_16px_40px_rgba(15,45,55,.04)] sm:p-7 lg:grid-cols-2 lg:gap-12 lg:p-9">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/Glove1.jpg"
                alt="OralNex nitrile exam gloves packaging artwork"
                width={1600}
                height={666}
                sizes="(min-width: 1024px) 620px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="max-w-[540px] px-2 pb-3 sm:px-3 lg:py-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#08788c]">
                OralNex essential
              </p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight text-[#172d36] sm:text-3xl">
                Nitrile Exam Gloves
              </h3>
              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                Black OralNex nitrile exam gloves are single-use, powder-free, non-sterile, and
                latex-free, offering an ambidextrous fit with reliable sensitivity and protection
                for routine exams and general care.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-[#075c6b] sm:text-sm">
                <span className="rounded-full bg-[#e8f4f6] px-3 py-2">Powder-free</span>
                <span className="rounded-full bg-[#e8f4f6] px-3 py-2">Latex-free</span>
                <span className="rounded-full bg-[#e8f4f6] px-3 py-2">Ambidextrous</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-container my-14 sm:my-20" aria-labelledby="why-choose-oralnex-title">
        <div className="mb-8 text-center sm:mb-10">
          <h2
            id="why-choose-oralnex-title"
            className="text-3xl font-semibold leading-tight text-[#172d36] sm:text-4xl"
          >
            Why Choose OralNex?
          </h2>
          <p className="mx-auto mt-3 max-w-[58ch] text-sm leading-6 text-slate-600 sm:text-base">
            Useful information and clear choices from product page to checkout.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <span
              className="grid size-12 place-items-center rounded-xl bg-[#e8f4f6] text-[#08788c]"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-6"
              >
                <path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h5" />
              </svg>
            </span>
            <h3 className="mt-5 text-lg font-semibold text-[#172d36]">Details you can compare</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Review product specifications, available options, and packaging before you choose.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <span
              className="grid size-12 place-items-center rounded-xl bg-[#e8f4f6] text-[#08788c]"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-6"
              >
                <path d="M3 7h18M5 7l1 12h12l1-12M9 11v4M15 11v4M8 7l2-3h4l2 3" />
              </svg>
            </span>
            <h3 className="mt-5 text-lg font-semibold text-[#172d36]">Clear ordering</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              See quantities and prices before checkout, with delivery options shown as you order.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <span
              className="grid size-12 place-items-center rounded-xl bg-[#e8f4f6] text-[#08788c]"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-6"
              >
                <path d="M6 4h4l1 4-2 2a15 15 0 0 0 5 5l2-2 4 1v4a2 2 0 0 1-2 2C10 20 4 14 4 6a2 2 0 0 1 2-2Z" />
              </svg>
            </span>
            <h3 className="mt-5 text-lg font-semibold text-[#172d36]">Support when you need it</h3>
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
