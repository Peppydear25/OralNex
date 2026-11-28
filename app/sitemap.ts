import type { MetadataRoute } from "next";
import { getPublicCatalog } from "./data/server-catalog";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await getPublicCatalog();
  if (!catalog) throw new Error("The public catalog is unavailable; sitemap generation failed.");
  const staticPages = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/shipping-policy",
    "/privacy-policy",
    "/terms-of-service",
  ];

  return [
    ...staticPages.map((path) => ({ url: `${siteUrl}${path}` })),
    ...catalog.collections
      .filter((collection) =>
        catalog.products.some(
          (product) => product.category === collection.name && product.status !== "draft",
        ),
      )
      .map((collection) => ({ url: `${siteUrl}/shop/${encodeURIComponent(collection.slug)}` })),
    ...catalog.products
      .filter((product) => product.status !== "draft")
      .map((product) => ({ url: `${siteUrl}/products/${product.slug}` })),
  ];
}
