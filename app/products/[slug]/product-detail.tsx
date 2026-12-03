"use client";

import { useState } from "react";
import type { Product } from "../../data/catalog";
import { getInitialOptionSelection, getProductOptions } from "../../lib/product-options";
import { ProductGallery } from "./product-gallery";
import { PurchasePanel } from "./purchase-panel";

export function ProductDetail({ product }: { product: Product }) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() =>
    getInitialOptionSelection(product),
  );
  const colorOption = getProductOptions(product).find(
    (option) => option.name.trim().toLowerCase() === "color",
  );

  return (
    <section className="mx-auto mt-6 grid min-w-0 w-[calc(100%-3rem)] max-w-[1280px] grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-10 max-xl:gap-8 max-lg:grid-cols-1 max-lg:gap-8 max-sm:mt-5 max-sm:w-[calc(100%-1.75rem)]">
      <ProductGallery
        name={product.name}
        images={product.images?.length ? product.images : [product.image]}
        onSale={Boolean(product.oldPrice && product.oldPrice > product.price)}
        colorOption={colorOption}
        selectedColor={colorOption ? selectedOptions[colorOption.name] : undefined}
        onColorChange={(color) => {
          if (colorOption)
            setSelectedOptions((current) => ({ ...current, [colorOption.name]: color }));
        }}
        product={product}
      />
      <div className="min-w-0 [overflow-wrap:anywhere] [&_h1]:text-[clamp(28px,2.5vw,32px)] [&_h1]:font-semibold [&_h1]:leading-[1.16] [&_h1]:tracking-[-.035em] max-sm:[&_h1]:text-2xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-[#08788c]">
          {product.category}
        </p>
        <h1>{product.name}</h1>
        <div className="mt-7 max-sm:mt-6">
          <PurchasePanel
            product={product}
            selectedOptions={selectedOptions}
            setSelectedOptions={setSelectedOptions}
          />
        </div>
      </div>
    </section>
  );
}
