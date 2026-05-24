"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Leaf } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative flex min-h-[100dvh] items-center overflow-hidden">
      {/* Background image with Parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0 origin-bottom">
        <Image
          src="/images/hero-v2.jpg"
          alt="Casa de Seko products — healthy snacks, eco-friendly charcoal, resin art, and fashion"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-20">
        <div className="max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-secondary backdrop-blur-sm"
          >
            <Leaf className="h-3.5 w-3.5" />
            A Curated Premium Lifestyle Brand
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="font-serif text-4xl leading-[1.15] text-secondary sm:text-5xl md:text-6xl lg:text-7xl text-balance"
          >
            Intentional. Curated. Refined.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-secondary/80 sm:text-lg text-pretty"
          >
            Casa de Seko curates and creates premium lifestyle products that elevate homes, workspaces, and everyday moments. From artisan resin décor and refined soft goods to thoughtful appliances and family essentials — every item meets our exacting standards for design excellence, functional value, and sustainable sourcing.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#collections"
              className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
            >
              Explore Collections
            </a>
            <a
              href="#about"
              className="rounded-full border border-secondary/30 bg-secondary/5 px-8 py-3.5 text-sm font-semibold text-secondary backdrop-blur-sm transition-colors hover:bg-secondary/15"
            >
              Our Story
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-wider text-secondary/50"
          >
            <span>Handpicked</span>
            <span className="hidden h-3.5 w-px bg-secondary/20 sm:block" />
            <span>Design-Led</span>
            <span className="hidden h-3.5 w-px bg-secondary/20 sm:block" />
            <span>Responsibly Sourced</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce"
      >
        <a href="#shop" aria-label="Scroll to shop">
          <ArrowDown className="h-6 w-6 text-secondary/50" />
        </a>
      </motion.div>
    </section>
  );
}
