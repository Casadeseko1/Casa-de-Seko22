"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const collections = [
  {
    id: 1,
    title: "Artisan Resin & Creative Collection",
    description:
      "Handcrafted resin décor and art pieces designed to bring character and sophistication into modern spaces. Limited-edition trays, coasters, statement wall art, and premium creative kits.",
    highlights: [
      "Limited-edition resin pieces",
      "Custom corporate gifts",
      "Premium creative kits",
    ],
    image: "/images/collection-resin-v2.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Home & Office Living Collection",
    description:
      "A curated selection of sculptural décor and functional pieces that enhance living and working environments with minimal, modern African aesthetics and timeless appeal.",
    highlights: [
      "Sculptural décor pieces",
      "Functional art objects",
      "Workspace refinement tools",
    ],
    image: "/images/collection-home-office-v2.jpg",
    featured: true,
  },
  {
    id: 3,
    title: "Design-Led Soft Goods & Fashion",
    description:
      "Where precision stitching meets elevated design. Structured tote bags, premium cushion covers, limited capsule fashion accessories, and corporate branded merchandise.",
    highlights: [
      "Structured utility bags",
      "Premium textiles",
      "Limited capsule collections",
    ],
    image: "/images/collection-soft-goods-v2.jpg",
    featured: false,
  },
  {
    id: 4,
    title: "Healthy Living Collection",
    description:
      "A selective range of thoughtfully packaged, premium snacks for conscious consumers. Curated nut selections, dried fruit assortments, and signature snack mixes.",
    highlights: [
      "Premium nut selections",
      "Dried fruit assortments",
      "Corporate wellness boxes",
    ],
    image: "/images/collection-healthy-v2.jpg",
    featured: false,
  },
  {
    id: 5,
    title: "Home & Office Appliances Collection",
    description:
      "Reliable, energy-efficient appliances that combine performance with aesthetic compatibility. Premium small kitchen appliances, office tools, and modern lighting solutions.",
    highlights: [
      "Energy-efficient appliances",
      "Premium small kitchen tools",
      "Modern lighting solutions",
    ],
    image: "/images/collection-appliances-v2.jpg",
    featured: false,
  },
  {
    id: 6,
    title: "Baby & Family Essentials Collection",
    description:
      "A refined range of safe, elegant, and practical products for modern families. Premium baby feeding accessories, soft textiles, and family-friendly organizational products.",
    highlights: [
      "Premium baby accessories",
      "Soft baby textiles",
      "Curated gift boxes",
    ],
    image: "/images/collection-baby-v2.jpg",
    featured: false,
  },
];

export function Collections() {
  const featuredCollections = collections.filter((c) => c.featured);
  const otherCollections = collections.filter((c) => !c.featured);

  return (
    <section id="collections" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent"
          >
            <Sparkles className="h-4 w-4" />
            Six Curated Collections
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl text-balance"
          >
            Premium Products. Refined Standards.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty"
          >
            Each collection meets our exacting standards: design excellence, functional value, and sustainable or responsible sourcing.
          </motion.p>
        </div>

        {/* Featured collections */}
        <div className="mb-16 grid gap-8 lg:grid-cols-2">
          {featuredCollections.map((collection, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              key={collection.id}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-serif text-2xl text-card-foreground">
                  {collection.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {collection.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {collection.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <Link
                  href="https://wa.me/233000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-foreground"
                >
                  Inquire
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other collections grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {otherCollections.map((collection, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1 }}
              key={collection.id}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-card-foreground">
                  {collection.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {collection.description}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {collection.highlights.slice(0, 2).map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <Link
                  href="https://wa.me/233000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-foreground"
                >
                  Inquire
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl border border-border bg-card p-8 sm:p-12 text-center"
        >
          <h3 className="font-serif text-2xl text-card-foreground">
            Discover Your Collection
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Every item is hand-selected for design excellence, functional value, and responsible sourcing.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://wa.me/233000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Get in Touch
            </Link>
            <a
              href="#about"
              className="rounded-full border border-border px-8 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-card"
            >
              Learn More
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
