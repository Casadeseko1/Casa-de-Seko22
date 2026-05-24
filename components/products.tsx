"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const categories = [
  {
    title: "Healthy Snacks",
    description:
      "All-natural energy bars, premium trail mixes, and dried fruit blends made with locally sourced ingredients. No preservatives, no artificial flavors — just wholesome goodness for everyday nutrition.",
    image: "/images/snacks-v2.jpg",
    tag: "Best Seller",
    available: true,
  },
  {
    title: "Clean Energy",
    subtitle: "Charcoal Briquettes",
    description:
      "Sustainable charcoal briquettes made from agricultural waste. Burns 40% longer, produces 60% less smoke, and keeps our forests standing. The smarter choice for homes and businesses.",
    image: "/images/briquettes-v2.jpg",
    tag: "Eco-Friendly",
    available: true,
  },
  {
    title: "Resin Art Supplies",
    description:
      "Premium epoxy resin kits, pigments, molds, and tools for artists and creators. Unleash your creativity with high-quality supplies designed for stunning resin art projects.",
    image: "/images/resin-art-v2.jpg",
    tag: "Coming Soon",
    available: false,
  },
  {
    title: "Fashion",
    description:
      "Conscious, earth-inspired fashion pieces that blend Ghanaian heritage with modern sustainable design. Crafted from eco-friendly materials for the style-conscious individual.",
    image: "/images/fashion-v2.jpg",
    tag: "Coming Soon",
    available: false,
  },
];

export function Products() {
  return (
    <section id="shop" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent"
          >
            Our Shop
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl text-balance"
          >
            One Brand, Four Purposeful Categories
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty"
          >
            Every product under Casa de Seko is united by our commitment to
            quality, sustainability, and conscious living.
          </motion.p>
        </div>

        {/* Featured products - full width cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {categories.slice(0, 2).map((cat, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              key={cat.title}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <div className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-lg cursor-pointer h-full flex flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={cat.image || "/placeholder.svg"}
                        alt={cat.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                        {cat.tag}
                      </span>
                    </div>
                    <div className="p-6 sm:p-8 flex-1 flex flex-col">
                      <h3 className="font-serif text-2xl text-card-foreground">
                        {cat.title}
                      </h3>
                      {cat.subtitle && (
                        <p className="mt-0.5 text-sm font-medium text-accent">
                          {cat.subtitle}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">
                        {cat.description}
                      </p>
                      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors group-hover:text-foreground">
                        Quick View
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl gap-0 p-0 overflow-hidden bg-card border-border">
                  <div className="grid md:grid-cols-2">
                    <div className="relative aspect-square md:aspect-auto">
                      <Image
                        src={cat.image || "/placeholder.svg"}
                        alt={cat.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-8 flex flex-col justify-center">
                      <DialogHeader>
                        <DialogTitle className="font-serif text-2xl">
                          {cat.title}
                        </DialogTitle>
                        {cat.subtitle && (
                          <p className="text-sm font-medium text-accent">
                            {cat.subtitle}
                          </p>
                        )}
                      </DialogHeader>
                      <DialogDescription className="mt-4 text-base leading-relaxed text-muted-foreground">
                        {cat.description}
                      </DialogDescription>
                      <div className="mt-8 flex flex-col gap-3">
                        <Link
                          href="https://wa.me/233000000000"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
                        >
                          <ShoppingBag className="h-4 w-4" />
                          Order on WhatsApp
                        </Link>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon categories */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {categories.slice(2).map((cat, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.2 }}
              key={cat.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={cat.image || "/placeholder.svg"}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover grayscale-[30%] transition-all duration-500 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-foreground/30" />
                <span className="absolute top-4 left-4 rounded-full border border-secondary/50 bg-foreground/60 px-3 py-1 text-xs font-semibold text-secondary backdrop-blur-sm">
                  {cat.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-card-foreground">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cat.description}
                </p>
                <p className="mt-4 text-sm font-medium text-accent">
                  Launching soon — stay tuned
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Payment info */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                Payments
              </p>
              <p className="mt-1 text-base text-muted-foreground">
                We accept{" "}
                <span className="font-semibold text-foreground">
                  Mobile Money (MTN MoMo, Vodafone Cash, AirtelTigo Money)
                </span>
                , bank transfer, and cash on delivery within Accra.
              </p>
            </div>
            <Link
              href="https://wa.me/233000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Place Your Order
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
