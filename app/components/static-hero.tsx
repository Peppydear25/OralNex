import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function StaticHero() {
  return (
    <div className="w-full overflow-hidden bg-[#216d7a] text-white">
      <div className="grid w-full items-center lg:min-h-[720px] lg:grid-cols-[54%_46%]">
        <div className="relative mx-auto h-[min(70vw,320px)] w-full max-w-[420px] overflow-hidden lg:ml-0 lg:h-[720px] lg:max-w-none">
          <picture>
            <source
              media="(max-width: 1023px)"
              srcSet="/hero-product-boxes-mobile.webp"
              type="image/webp"
            />
            <Image
              src="/hero-product-boxes.png"
              alt="OralNex surgical face mask and nitrile glove boxes"
              width={1536}
              height={1024}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1278px) 690px, (min-width: 1024px) 54vw, (min-width: 420px) 420px, 100vw"
              className="absolute left-1/2 top-1/2 block h-auto w-full max-w-[760px] -translate-x-1/2 -translate-y-1/2"
            />
          </picture>
        </div>
        <div className="home-hero-copy mx-auto flex w-full max-w-[620px] flex-col items-center px-6 pb-7 pt-2 text-center sm:px-8 sm:pb-12 lg:items-start lg:py-12 lg:pl-6 lg:pr-10 lg:text-left">
          <h1 className="text-[clamp(1.75rem,7.7vw,2.5rem)] font-medium leading-[1.12] tracking-tight lg:text-[clamp(2.5rem,4vw,3.5rem)]">
            Protection You
            <br />
            Can Trust for Every
            <br />
            Everyday Need
          </h1>
          <p className="mt-4 max-w-[38ch] text-sm leading-6 text-white/90 sm:text-base lg:mt-7 lg:text-lg lg:leading-7 xl:text-xl">
            High-quality surgical face masks and nitrile exam gloves for comfort and protection.
            From everyday care to busy clinics, we’ve got you covered when it matters most.
          </p>
          <Link
            href="/shop"
            className="group mt-5 inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-4 py-2 text-base font-medium tracking-tight text-[#155361] shadow-sm transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:mt-10 lg:px-5 lg:py-2.5 lg:text-xl"
          >
            Shop All Categories
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#155361] text-white transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none lg:size-8">
              <ArrowRight className="size-4 lg:size-5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
