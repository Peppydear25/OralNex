import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { CategoryCards } from "../app/components/category-cards";
import { collections } from "../app/data/catalog";

vi.mock("../app/components/category-image", () => ({ CategoryImage: () => null }));

describe("category cards", () => {
  it("shows an empty state when the catalog has no categories", () => {
    const html = renderToStaticMarkup(<CategoryCards collections={[]} />);
    expect(html).toContain("No categories have been added yet");
  });

  it("links categories to their dedicated pages", () => {
    const category = collections[0];
    const html = renderToStaticMarkup(<CategoryCards collections={[category]} />);
    expect(html).toContain(category.name);
    expect(html).toContain(`/shop/${encodeURIComponent(category.slug)}`);
  });
});
