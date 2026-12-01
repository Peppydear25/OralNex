import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "../../components/product-card";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { getPublicCatalog } from "../../data/server-catalog";

type CategoryPageProps = { params: Promise<{ category: string }> };

const categoryCopy: Record<string, { title: string; description: string }> = {
  gloves: {
    title: "Nitrile Exam Gloves",
    description:
      "Shop OralNex nitrile exam gloves for dental practices, clinics, and everyday care. Compare available colors, sizes, box quantities, and prices.",
  },
  masks: {
    title: "Disposable Surgical Face Masks",
    description:
      "Shop OralNex disposable surgical face masks for dental practices, clinics, workplaces, and everyday care. Compare product details and box quantities.",
  },
};

async function getCategory(slug: string) {
  const catalog = await getPublicCatalog();
  if (!catalog) throw new Error("The public catalog is unavailable.");
  const collection = catalog.collections.find((item) => item.slug === slug);
  const products = catalog.products.filter(
    (product) => product.category === collection?.name && product.status !== "draft",
  );
  return { collection, products };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const { collection, products } = await getCategory(category);
  if (!collection || products.length === 0) return { robots: { index: false, follow: false } };

  const copy = categoryCopy[category];
  const title = copy?.title ?? collection.name;
  const description =
    copy?.description ??
    `Shop ${collection.name} at OralNex. Compare available products, prices, and ordering details.`;
  const canonical = `/shop/${encodeURIComponent(collection.slug)}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "website" },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const { collection, products } = await getCategory(category);
  if (!collection) notFound();

  const copy = categoryCopy[category];
  return (
    <>
      <SiteHeader />
      <main className="store-container py-10 sm:py-14">
        <Link href="/shop" className="text-sm font-semibold text-[#08788c]">
          ← All categories
        </Link>
        <h1 className="mt-5 text-2xl font-semibold text-[#172d36] sm:text-4xl">
          {copy?.title ?? collection.name}
        </h1>
        {!copy && (
          <p className="mt-4 max-w-[70ch] text-base leading-7 text-slate-600">
            Browse {collection.name} at OralNex and compare product details before you order.
          </p>
        )}
        {products.length === 0 ? (
          <p className="mt-8 rounded-xl bg-slate-50 p-8 text-sm text-slate-600">
            No products are available in this category yet. Please check back soon.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard key={product.slug} product={product} eagerImage={index === 0} />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
