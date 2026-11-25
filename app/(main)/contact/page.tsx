"use client";

import { FormEvent, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  UserRound,
  CarFront,
  ArrowRight,
} from "lucide-react";

const agents = [
  {
    city: "New York",
    address: "750 7th Avenue, Manhattan, New York, NY 10019, USA",
    phone: "+1 212 555 0146",
    email: "newyork@carento.com",
  },
  {
    city: "Tokyo",
    address: "2-11-3 Meguro, Meguro City, Tokyo 153-0063, Japan",
    phone: "+81 3 3456 7890",
    email: "tokyo@carento.com",
  },
  {
    city: "Paris",
    address: "22 Rue de la Paix, 75002 Paris, France",
    phone: "+33 1 42 68 53 00",
    email: "paris@carento.com",
  },
  {
    city: "Sydney",
    address: "88 George Street, The Rocks, Sydney NSW 2000, Australia",
    phone: "+61 2 9255 6000",
    email: "sydney@carento.com",
  },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    setIsSubmitting(true);
    setStatus("");

    // Front-end demonstration only.
    // Connect this form to your backend/API to send real messages.
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus(
        "Your message has been validated. Connect your backend to send it to our team."
      );
      form.reset();
    }, 500);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#171717] text-white">
      {/* Hero banner */}
      <section className="px-3 pt-0 sm:px-5 md:px-8">
        <div
          className="relative flex min-h-[250px] items-center overflow-hidden rounded-b-lg bg-cover bg-center sm:min-h-[300px] md:min-h-[340px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(0,0,0,0.55), rgba(0,0,0,0.02)), url('/contact/contact-banner.jpg')",
          }}
        >
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              Get in touch
            </h1>
          </div>
        </div>
      </section>

      {/* Worldwide agents */}
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 md:pb-24 md:pt-32">
        <h2 className="mb-9 text-3xl font-semibold tracking-tight sm:text-4xl">
          Our agents worldwide
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-7">
          {agents.map((agent) => (
            <article
              key={agent.city}
              className="rounded-xl border border-[#303030] bg-[#171717] p-6 transition-colors duration-300 hover:border-[#4a4a4a] sm:p-7"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-[#383838]">
                <CarFront
                  size={35}
                  strokeWidth={1.4}
                  className="text-white"
                />
              </div>

              <h3 className="mb-5 text-2xl font-semibold">
                {agent.city}
              </h3>

              <div className="space-y-4 text-[15px] leading-7 text-[#c7c7c7] sm:text-base">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={20}
                    className="mt-1 shrink-0 text-[#a8a8a8]"
                  />
                  <p>{agent.address}</p>
                </div>

                <a
                  href={`tel:${agent.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#70f075]"
                >
                  <Phone
                    size={19}
                    className="shrink-0 text-[#a8a8a8]"
                  />
                  <span>{agent.phone}</span>
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="flex items-center gap-3 break-all transition-colors hover:text-[#70f075]"
                >
                  <Mail
                    size={19}
                    className="shrink-0 text-[#a8a8a8]"
                  />
                  <span>{agent.email}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact form and location */}
      <section className="mx-auto max-w-4xl px-5 pb-24 sm:px-8">
        <div className="mb-12">
          <h2 className="mb-8 text-4xl font-semibold tracking-tight sm:text-5xl">
            Get in Touch
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* First name */}
            <div>
              <label
                htmlFor="firstName"
                className="mb-2 block text-sm font-medium"
              >
                First Name
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-[#353535] px-4 transition-colors focus-within:border-[#70f075]">
                <UserRound size={19} className="shrink-0 text-[#a6a6a6]" />
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                  autoComplete="given-name"
                  required
                  className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-[#696969]"
                />
              </div>
            </div>

            {/* Last name */}
            <div>
              <label
                htmlFor="lastName"
                className="mb-2 block text-sm font-medium"
              >
                Last Name
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-[#353535] px-4 transition-colors focus-within:border-[#70f075]">
                <UserRound size={19} className="shrink-0 text-[#a6a6a6]" />
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Last Name"
                  autoComplete="family-name"
                  required
                  className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-[#696969]"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium"
              >
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-[#353535] px-4 transition-colors focus-within:border-[#70f075]">
                <Mail size={19} className="shrink-0 text-[#a6a6a6]" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="email@domain.com"
                  autoComplete="email"
                  required
                  className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-[#696969]"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium"
              >
                Phone Number
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-[#353535] px-4 transition-colors focus-within:border-[#70f075]">
                <Phone size={19} className="shrink-0 text-[#a6a6a6]" />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Phone number"
                  autoComplete="tel"
                  required
                  className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-[#696969]"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Leave us a message..."
                required
                className="w-full resize-y rounded-lg border border-[#353535] bg-transparent p-4 text-sm text-white outline-none transition-colors placeholder:text-[#696969] focus:border-[#70f075]"
              />
            </div>

            {/* Terms checkbox */}
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#b0b0b0]">
              <input
                type="checkbox"
                name="terms"
                required
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#70f075]"
              />

              <span>
                Agree to our{" "}
                <a
                  href="/terms"
                  className="text-white underline underline-offset-2"
                >
                  Terms of service
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="text-white underline underline-offset-2"
                >
                  Privacy Policy
                </a>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-[#70f075] px-5 font-semibold text-[#171717] transition-colors hover:bg-[#5ee565] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Processing..." : "Send message"}
              {!isSubmitting && <ArrowRight size={21} />}
            </button>

            {status && (
              <p
                role="status"
                className="rounded-lg border border-[#353535] p-4 text-sm leading-6 text-[#70f075]"
              >
                {status}
              </p>
            )}
          </form>
        </div>

        {/* Location */}
        <section>
          <h2 className="mb-2 text-3xl font-semibold sm:text-4xl">
            Our location
          </h2>

          <p className="mb-7 text-sm leading-6 text-[#858585]">
            12560 Rental Rd, Memphis, TN 38118, United States
          </p>

          <div className="overflow-hidden rounded-xl border border-[#303030]">
            <iframe
              title="Carento office location in Memphis"
              src="https://maps.google.com/maps?q=12560%20Rental%20Rd%2C%20Memphis%2C%20TN%2038118%2C%20United%20States&output=embed"
              width="100%"
              height="480"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
            />
          </div>
        </section>
      </section>
    </main>
  );
}