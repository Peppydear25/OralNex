import Image from "next/image";
import Link from "next/link";
import { BUSINESS_ADDRESS, BUSINESS_CONTACT } from "../../lib/business";

export function SiteFooter() {
  return (
    <footer
      className="border-t border-slate-200 bg-[#f5f5f5] font-sans text-[#172d36] antialiased"
      id="about"
    >
      <div className="mx-auto w-[calc(100%-3rem)] max-w-[1200px] pt-14 pb-6 max-sm:w-[calc(100%-1.75rem)] max-sm:pt-9">
        <div className="grid min-w-0 grid-cols-2 items-start justify-items-center gap-x-6 gap-y-9 pb-10 lg:grid-cols-4 lg:gap-x-10">
          <nav
            className="flex min-w-0 flex-col items-center text-center [&_h2]:mb-2 [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:tracking-normal [&_h2]:text-[#172d36] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:max-w-full [&_a]:items-center [&_a]:text-[13px] [&_a]:leading-5 [&_a]:text-slate-700 [&_a]:no-underline [&_a]:transition-colors [&_a:hover]:text-[#08788c] [&_a:hover]:underline [&_a:hover]:underline-offset-4"
            aria-labelledby="shop-footer"
          >
            <h2 id="shop-footer">Shop</h2>
            <Link href="/shop">Shop supplies</Link>
            <Link href="/about">About OralNex</Link>
          </nav>
          <nav
            className="flex min-w-0 flex-col items-center text-center [&_h2]:mb-2 [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:tracking-normal [&_h2]:text-[#172d36] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:max-w-full [&_a]:items-center [&_a]:text-[13px] [&_a]:leading-5 [&_a]:text-slate-700 [&_a]:no-underline [&_a]:transition-colors [&_a:hover]:text-[#08788c] [&_a:hover]:underline [&_a:hover]:underline-offset-4"
            aria-labelledby="care-footer"
          >
            <h2 id="care-footer">Customer Care</h2>
            <Link href="/contact">Contact Us</Link>
            <Link href="/shipping-policy">Shipping &amp; Returns</Link>
          </nav>
          <nav
            className="flex min-w-0 flex-col items-center text-center [&_h2]:mb-2 [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:tracking-normal [&_h2]:text-[#172d36] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:max-w-full [&_a]:items-center [&_a]:text-[13px] [&_a]:leading-5 [&_a]:text-slate-700 [&_a]:no-underline [&_a]:transition-colors [&_a:hover]:text-[#08788c] [&_a:hover]:underline [&_a:hover]:underline-offset-4"
            aria-labelledby="legal-footer"
          >
            <h2 id="legal-footer">Legal</h2>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
          </nav>
          <section className="min-w-0 text-center" aria-labelledby="contact-footer">
            <h2 id="contact-footer" className="mb-2 text-sm font-semibold">
              Contact Info
            </h2>
            <div className="text-[13px] leading-5 text-slate-700">
              <div className="flex min-h-11 items-center justify-center gap-2 sm:gap-3">
                <svg
                  className="size-4 shrink-0 text-[#08788c]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7L7.6 9.5a16 16 0 0 0 6.9 6.9l1.3-1.3a2 2 0 0 1 1.7-.6l2.8.4a2 2 0 0 1 1.7 2Z" />
                </svg>
                <span>{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
              <div className="flex min-h-11 items-start justify-center gap-2 pt-3 sm:gap-3">
                <svg
                  className="mt-0.5 size-4 shrink-0 text-[#08788c]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <address className="not-italic">
                  {BUSINESS_ADDRESS.street}
                  <br />
                  {BUSINESS_ADDRESS.cityStatePostal}
                </address>
              </div>
            </div>
          </section>
        </div>
        <div className="flex flex-col items-center gap-4 border-t border-slate-200 pt-5 text-center">
          <p className="text-xs leading-5 text-slate-700">
            © {new Date().getFullYear()} OralNex. All rights reserved.
          </p>
          <section aria-labelledby="payment-footer">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 sm:flex-nowrap">
              <h2 className="text-xs font-medium text-slate-700" id="payment-footer">
                Secure payments
              </h2>
              <div
                className="flex flex-wrap items-center justify-center gap-1 sm:flex-nowrap"
                aria-label="Card payment brands"
              >
                <span className="grid h-9 w-12 place-items-center overflow-hidden rounded-md border border-slate-200 bg-white">
                  <Image src="/payment-visa.svg" alt="Visa" width={48} height={31} loading="lazy" />
                </span>
                <span className="grid h-9 w-12 place-items-center overflow-hidden rounded-md border border-slate-200 bg-white">
                  <Image
                    src="/payment-mastercard.svg"
                    alt="Mastercard"
                    width={48}
                    height={31}
                    loading="lazy"
                  />
                </span>
                <span className="grid h-9 w-12 place-items-center overflow-hidden rounded-md border border-slate-200 bg-white">
                  <Image
                    src="/payment-amex.svg"
                    alt="American Express"
                    width={48}
                    height={31}
                    loading="lazy"
                  />
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </footer>
  );
}
