"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product, ProductOption } from "../../data/catalog";
import { isOptionValueAvailable } from "../../lib/product-options";

type Props = {
  name: string;
  images: string[];
  onSale: boolean;
  product: Product;
  colorOption?: ProductOption;
  selectedColor?: string;
  onColorChange: (color: string) => void;
};

export function ProductGallery({
  name,
  images,
  onSale,
  product,
  colorOption,
  selectedColor,
  onColorChange,
}: Props) {
  const [selected, setSelected] = useState(0);
  const activeImage = images[selected] ?? images[0] ?? "/logo.jpg";

  return (
    <div>
      <div className="group relative h-[400px] w-full max-w-[620px] overflow-hidden rounded-2xl bg-slate-50 max-sm:h-[280px]">
        <Image
          className="z-10 object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-[1.015]"
          src={activeImage}
          alt={`${name} – image ${selected + 1}`}
          fill
          preload={selected === 0}
          quality={75}
          sizes="(max-width: 1023px) calc(100vw - 28px), (max-width: 1328px) 50vw, 620px"
        />
        {colorOption && selectedColor && (
          <div
            className="absolute left-4 top-4 z-20 flex min-h-10 items-center gap-2 rounded-full border border-white/80 bg-white/95 px-3.5 py-2 text-sm font-semibold text-slate-800 shadow-[0_4px_16px_rgba(15,23,42,.14)] backdrop-blur-sm sm:left-5 sm:top-5"
            aria-label={`Color: ${selectedColor}`}
          >
            <span
              className="size-3.5 rounded-full border border-slate-300 shadow-sm"
              style={{ backgroundColor: colorSwatch(selectedColor) }}
              aria-hidden="true"
            />
            {colorOption.values.length > 1 ? (
              <select
                className="cursor-pointer bg-transparent pr-1 outline-none focus-visible:ring-2 focus-visible:ring-[#08788c]"
                aria-label="Color"
                value={selectedColor}
                onChange={(event) => onColorChange(event.target.value)}
              >
                {colorOption.values.map((color) => (
                  <option
                    key={color}
                    value={color}
                    disabled={!isOptionValueAvailable(product, colorOption.name, color)}
                  >
                    {color}
                  </option>
                ))}
              </select>
            ) : (
              <span>{selectedColor}</span>
            )}
          </div>
        )}
        {onSale && (
          <span className="absolute right-4 top-4 z-20 rounded-full bg-[#e65345] px-3 py-2 text-xs font-bold text-white sm:right-5 sm:top-5">
            Sale
          </span>
        )}
      </div>
      {images.length > 1 && (
        <div
          className="mt-3 flex gap-2.5 overflow-x-auto pb-1 [&_button]:flex [&_button]:size-[72px] [&_button]:shrink-0 [&_button]:items-center [&_button]:justify-center [&_button]:rounded-lg [&_button]:border [&_button]:border-slate-200 [&_button]:bg-white [&_button]:overflow-hidden [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
          aria-label={`${name} images`}
        >
          {images.map((image, index) => (
            <button
              className={
                selected === index
                  ? "border-[#0e96aa]! ring-2 ring-cyan-100"
                  : "hover:border-slate-400"
              }
              type="button"
              key={`${image}-${index}`}
              onClick={() => setSelected(index)}
              aria-label={`View image ${index + 1}`}
              aria-pressed={selected === index}
            >
              <Image src={image} alt="" width={72} height={72} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function colorSwatch(color: string) {
  const swatches: Record<string, string> = {
    blue: "#2563eb",
    black: "#1f2937",
    white: "#fff",
    purple: "#9333ea",
    pink: "#ec4899",
    green: "#16a34a",
  };
  return swatches[color.trim().toLowerCase()] ?? "#94a3b8";
}
