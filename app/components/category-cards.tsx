import Link from "next/link";
import type { Collection } from "../data/catalog";
import { CategoryImage } from "./category-image";

export function CategoryCards({
  collections,
  eagerImages = 0,
}: {
  collections: Collection[];
  eagerImages?: number;
}) {
  if (collections.length === 0) {
    return (
      <p className="rounded-xl bg-slate-50 p-8 text-center text-sm text-slate-600">
        No categories have been added yet. Please check back soon.
      </p>
    );
  }

  return (
    <div className="mx-auto grid max-w-[800px] grid-cols-2 justify-items-center gap-x-5 gap-y-8 sm:gap-x-10 sm:gap-y-10 lg:max-w-[840px]">
      {collections.map((category, index) => (
        <Link
          className="group flex w-full max-w-[360px] min-w-0 flex-col items-center gap-4 text-center text-[#172d36] no-underline focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08788c] sm:gap-5 lg:max-w-[380px]"
          href={`/shop/${encodeURIComponent(category.slug)}`}
          key={category.slug}
        >
          <span className="relative block aspect-square w-full overflow-hidden rounded-full bg-[#e8f4f6] ring-1 ring-[#d6e9ec] transition-shadow group-hover:ring-2 group-hover:ring-[#08788c] group-focus-visible:ring-2 group-focus-visible:ring-[#08788c]">
            <CategoryImage
              key={category.image}
              src={category.image}
              sizes="(min-width: 1024px) 380px, (min-width: 768px) 360px, (min-width: 640px) 40vw, 45vw"
              loading={index < eagerImages ? "eager" : "lazy"}
              animate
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
