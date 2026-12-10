import type { Metadata } from "next";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Our Dental & Medical Supply Team",
  description: "Contact OralNex with questions about products, orders, or delivery.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white px-4 pb-20 pt-14 text-[#253138] sm:px-6 sm:pt-20">
        <div className="mx-auto max-w-[600px]">
          <header className="mb-10 text-center">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight">Contact Us</h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600">
              Have a question about our products or an order? Send us a message and our team will be
              happy to help.
            </p>
          </header>
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
