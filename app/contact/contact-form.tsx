"use client";

import type { FormEvent } from "react";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const firstName = String(form.get("firstName") ?? "").trim();
    const lastName = String(form.get("lastName") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const orderNumber = String(form.get("orderNumber") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = `Contact inquiry from ${firstName} ${lastName}`;
    const body = `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone || "Not provided"}${orderNumber ? `\nOrder number: ${orderNumber}` : ""}\n\nMessage:\n${message}`;

    window.location.href = `mailto:info@oralnex.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const inputClass =
    "mt-2 block w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-normal text-[#253138] placeholder:text-slate-400 outline-none transition focus:border-[#08788c] focus:ring-2 focus:ring-[#08788c]/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          First name
          <input
            name="firstName"
            autoComplete="given-name"
            required
            className={inputClass}
            placeholder="First name"
          />
        </label>
        <label className="block text-sm font-semibold">
          Last name
          <input
            name="lastName"
            autoComplete="family-name"
            required
            className={inputClass}
            placeholder="Last name"
          />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className={inputClass}
          placeholder="you@example.com"
        />
      </label>
      <label className="block text-sm font-semibold">
        Phone number <span className="font-normal text-slate-500">(optional)</span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          className={inputClass}
          placeholder="Your phone number"
        />
      </label>
      <label className="block text-sm font-semibold">
        Order number <span className="font-normal text-slate-500">(optional)</span>
        <input
          name="orderNumber"
          className={inputClass}
          placeholder="Your order number, if applicable"
        />
      </label>
      <label className="block text-sm font-semibold">
        Message
        <textarea
          name="message"
          required
          rows={5}
          className={`${inputClass} resize-y`}
          placeholder="How can we help?"
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-md bg-[#08788c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#066678] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08788c]"
      >
        Send Message
      </button>
    </form>
  );
}
