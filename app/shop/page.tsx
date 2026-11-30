import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { CategoryCards } from "../components/category-cards";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { getPublicCatalog } from "../data/server-catalog";

export const metadata: Metadata = {
  title: "Shop Dental & Medical Supplies",
  description:
    "Shop nitrile examination gloves and disposable surgical face masks for dental, clinical, workplace, and everyday care needs.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop Dental & Medical Supplies",
    description:
      "Browse nitrile examination gloves and disposable surgical face masks with clear specifications and volume pricing.",
    url: "/shop",
  },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedCategory = params.category;
  const initialCategory = Array.isArray(requestedCategory)
    ? requestedCategory[0]
    : requestedCategory;
  const catalog = await getPublicCatalog();
  if (!catalog) throw new Error("The public catalog is unavailable.");
  if (initialCategory?.trim()) {
    const collection = catalog.collections.find(
      (item) =>
        item.slug.toLowerCase() === initialCategory.trim().toLowerCase() ||
        item.name.toLowerCase() === initialCategory.trim().toLowerCase(),
    );
    if (collection) permanentRedirect(`/shop/${encodeURIComponent(collection.slug)}`);
  }
  return (
    <>
      <SiteHeader />
      <main className="bg-white text-[#323232]">
        <h1 className="sr-only">Shop OralNex dental and medical supplies by category</h1>
        <section
          className="store-container pt-4 pb-10 sm:pt-6 sm:pb-14"
          aria-labelledby="shop-category-title"
        >
          <div className="mb-7 text-center sm:mb-9">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-[#08788c]">
              Explore OralNex
            </p>
            <h2
              className="text-2xl font-semibold tracking-tight text-[#172d36] sm:text-4xl"
              id="shop-category-title"
            >
              Shop by category
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[#0a8d99]" aria-hidden="true" />
          </div>
          <CategoryCards collections={catalog.collections} eagerImages={2} compact />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
