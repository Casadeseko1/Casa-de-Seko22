import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Leaf } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Casa de Seko products — healthy snacks, eco-friendly charcoal, resin art, and fashion"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-20">
        <div className="max-w-3xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-secondary backdrop-blur-sm">
            <Leaf className="h-3.5 w-3.5" />
            A Curated Premium Lifestyle Brand
          </span>
          <h1 className="font-serif text-4xl leading-[1.15] text-secondary sm:text-5xl md:text-6xl lg:text-7xl text-balance">
            Intentional. Curated. Refined.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary/80 sm:text-lg text-pretty">
            Casa de Seko curates and creates premium lifestyle products that elevate homes, workspaces, and everyday moments. From artisan resin décor and refined soft goods to thoughtful appliances and family essentials — every item meets our exacting standards for design excellence, functional value, and sustainable sourcing.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#collections"
              className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
            >
              Explore Collections
            </Link>
            <Link
              href="#about"
              className="rounded-full border border-secondary/30 bg-secondary/5 px-8 py-3.5 text-sm font-semibold text-secondary backdrop-blur-sm transition-colors hover:bg-secondary/15"
            >
              Our Story
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-wider text-secondary/50">
            <span>Handpicked</span>
            <span className="hidden h-3.5 w-px bg-secondary/20 sm:block" />
            <span>Design-Led</span>
            <span className="hidden h-3.5 w-px bg-secondary/20 sm:block" />
            <span>Responsibly Sourced</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <Link href="#shop" aria-label="Scroll to shop">
          <ArrowDown className="h-6 w-6 text-secondary/50" />
        </Link>
      </div>
    </section>
  );
}
