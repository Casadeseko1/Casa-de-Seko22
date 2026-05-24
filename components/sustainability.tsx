"use client";

import Image from "next/image";
import { TreePine, Flame, Recycle, Factory } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    icon: TreePine,
    value: "Zero",
    label: "Compromise on Quality",
  },
  {
    icon: Recycle,
    value: "100%",
    label: "Responsible Sourcing",
  },
  {
    icon: Factory,
    value: "All",
    label: "Collections Sustainable",
  },
  {
    icon: Flame,
    value: "Minimal",
    label: "Environmental Footprint",
  },
];

export function Sustainability() {
  return (
    <section id="sustainability" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              Sustainable Responsibility
            </span>
            <h2 className="font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl text-balance">
              Responsibly Sourced. Sustainably Made.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
              Casa de Seko is committed to sustainable responsibility across every collection. We prioritize energy-efficient production, eco-friendly materials, and ethical partnerships. Every product in our curated selection meets rigorous standards for environmental impact and social responsibility.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
              From resin art crafted with low-waste methods to appliances selected for energy efficiency, from sustainably sourced snacks to responsibly produced textiles — we build a brand that respects both people and planet. Our commitment is unwavering: quality without compromise, and sustainability without sacrifice.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <stat.icon className="mb-3 h-5 w-5 text-primary" />
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] overflow-hidden rounded-2xl"
          >
            <Image
              src="/images/sustainability-v2.jpg"
              alt="Lush green forest in Ghana, representing our commitment to sustainability"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-primary/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
