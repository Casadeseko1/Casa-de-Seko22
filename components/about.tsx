import Image from "next/image";
import { Heart, Leaf, Users, Sparkles } from "lucide-react";

const values = [
  {
    icon: Sparkles,
    title: "Intentional Curation",
    description:
      "Every product is hand-selected or designed to meet strict aesthetic and quality standards.",
  },
  {
    icon: Heart,
    title: "Premium Quality",
    description:
      "We prioritize durability, superior materials, and refined finishing over mass production.",
  },
  {
    icon: Leaf,
    title: "Sustainable Responsibility",
    description:
      "We support energy-efficient, low-waste, and environmentally responsible production practices.",
  },
  {
    icon: Users,
    title: "Craftsmanship & Integrity",
    description:
      "We celebrate skill, precision, and artistic detail while building trust through transparency.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-card py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Image side */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/about-v2.jpg"
                alt="The Casa de Seko team working together in our production facility"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-xl border border-border bg-background p-5 shadow-lg sm:block">
              <p className="text-3xl font-bold text-foreground">6</p>
              <p className="text-sm text-muted-foreground">
                Curated<br />
                Collections
              </p>
            </div>
          </div>

          {/* Content side */}
          <div>
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
              Our Story
            </span>
            <h2 className="font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl text-balance">
              Curated. Not Crowded.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
              Casa de Seko is a Ghana-based curated lifestyle brand redefining modern African living through design, sustainability, and refined functionality.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
              We do not aim to be everything to everyone. We are intentional. We curate and create premium lifestyle products across six carefully selected categories — from artisan resin décor to refined soft goods, family essentials to energy-efficient appliances. Every item reflects our standards of quality, aesthetic excellence, durability, and conscious sourcing.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
              Operating from Accra, Casa de Seko serves discerning households, professionals, creatives, and families who value thoughtful design and elevated everyday experiences.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <value.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
