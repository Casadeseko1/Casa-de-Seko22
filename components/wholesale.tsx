"use client";

import React from "react"

import { useState } from "react";
import { Building2, Package, TruckIcon, Globe } from "lucide-react";

const benefits = [
  {
    icon: Package,
    title: "Premium Wholesale Pricing",
    description: "Volume-based pricing for corporate, retail, and hospitality buyers.",
  },
  {
    icon: TruckIcon,
    title: "Reliable Partnership",
    description: "Dedicated account managers and consistent supply for institutional clients.",
  },
  {
    icon: Building2,
    title: "Bespoke Solutions",
    description:
      "Custom curated assortments and branded merchandise for corporate clients.",
  },
  {
    icon: Globe,
    title: "Regional & Export Ready",
    description:
      "Distribution across West Africa with certifications for international expansion.",
  },
];

export function Wholesale() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="wholesale" className="bg-card py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
            B2B & Institutional Buyers
          </span>
          <h2 className="font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl text-balance">
            Premium Solutions for Organizations
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
            Casa de Seko partners with corporate organizations, hospitality businesses, retail networks, and creative professionals. We provide premium bulk solutions, institutional pricing, and dedicated support for organizations that value quality and refined aesthetics.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Benefits */}
          <div className="grid gap-6 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-border bg-background p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <benefit.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Inquiry Form */}
          <div className="rounded-2xl border border-border bg-background p-8">
            <h3 className="font-serif text-2xl text-foreground">
              Distributor Inquiry
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Fill out the form below and our partnerships team will get back to
              you within 24 hours.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-xl bg-primary/10 p-6 text-center">
                <p className="font-semibold text-primary">
                  Thank you for your interest!
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Our team will contact you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="w-name"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Full Name
                    </label>
                    <input
                      id="w-name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Kwame Asante"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="w-company"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Company Name
                    </label>
                    <input
                      id="w-company"
                      name="company"
                      type="text"
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Your Company Ltd."
                    />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="w-email"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Email
                    </label>
                    <input
                      id="w-email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="kwame@company.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="w-phone"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Phone Number
                    </label>
                    <input
                      id="w-phone"
                      name="phone"
                      type="tel"
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="+233 XX XXX XXXX"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="w-location"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Location / Region
                  </label>
                  <input
                    id="w-location"
                    name="location"
                    type="text"
                    required
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Greater Accra"
                  />
                </div>
                <div>
                  <label
                    htmlFor="w-message"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="w-message"
                    name="message"
                    rows={3}
                    className="w-full resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Tell us about your business and distribution needs..."
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
