import Link from "next/link";
import type { Collection } from "../data/catalog";
import { CategoryImage } from "./category-image";

export function CategoryCards({
  collections,
  eagerImages = 0,
  compact = false,
}: {
  collections: Collection[];
  eagerImages?: number;
  compact?: boolean;
}) {
  if (collections.length === 0) {
    return (
      <p className="rounded-xl bg-slate-50 p-8 text-center text-sm text-slate-600">
        No categories have been added yet. Please check back soon.
      </p>
    );
  }

  return (
    <div
      className={`relative z-10 mx-auto grid w-full max-w-[900px] grid-cols-2 justify-items-center gap-5 sm:gap-12 lg:gap-20 ${compact ? "pt-0" : "pt-20 sm:pt-28 lg:pt-36"}`}
    >
      {collections.map((category, index) => (
        <Link
          className="group flex w-full max-w-[300px] min-w-0 flex-col items-center gap-4 text-center text-[#172d36] no-underline focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08788c] sm:gap-5 [&_img]:motion-safe:transition-transform [&_img]:motion-safe:duration-500 [&_img]:motion-safe:group-hover:scale-105 [&_img]:motion-safe:group-focus-visible:scale-105"
          href={`/shop/${encodeURIComponent(category.slug)}`}
          key={category.slug}
        >
          <span className="relative block aspect-square w-full overflow-hidden rounded-full bg-[#f5f5f5] [&_img]:mix-blend-multiply">
            <CategoryImage
              key={category.image}
              src={category.image}
              sizes="(min-width: 640px) 300px, 45vw"
              loading={index < eagerImages ? "eager" : "lazy"}
              fit="contain"
            />
          </span>
          <h3 className="text-base font-semibold leading-tight underline decoration-1 underline-offset-4 sm:text-xl">
            {category.name}
          </h3>
        </Link>
      ))}
    </div>
  );
}
