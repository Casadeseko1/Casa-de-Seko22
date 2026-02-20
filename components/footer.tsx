import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  Collections: [
    { label: "Artisan Resin & Creative", href: "#collections" },
    { label: "Home & Office Living", href: "#collections" },
    { label: "Soft Goods & Fashion", href: "#collections" },
    { label: "Healthy Living", href: "#collections" },
    { label: "Appliances", href: "#collections" },
    { label: "Baby & Family Essentials", href: "#collections" },
  ],
  Company: [
    { label: "Our Story", href: "#about" },
    { label: "Sustainability", href: "#sustainability" },
    { label: "Delivery Info", href: "#delivery" },
    { label: "B2B & Partnerships", href: "#wholesale" },
    { label: "Contact", href: "#contact" },
  ],
  Connect: [
    { label: "WhatsApp Orders", href: "https://wa.me/233000000000" },
    { label: "casadeseko@gmail.com", href: "mailto:casadeseko@gmail.com" },
    { label: "+233 (0) 201 123 456", href: "tel:+233201123456" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt="Casa de Seko logo"
                width={40}
                height={40}
                className="h-10 w-auto"
              />
              <span className="font-serif text-lg font-semibold text-background">
                Casa de Seko
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-background/60">
              A premium curated lifestyle brand redefining modern African living through design, sustainability, and refined functionality. Operating from Accra, Ghana.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold uppercase tracking-widest text-background/40">
                {title}
              </h4>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/60 transition-colors hover:text-background"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 sm:flex-row">
          <p className="text-xs text-background/40">
            &copy; {new Date().getFullYear()} Casa de Seko. All rights
            reserved.
          </p>
          <p className="text-xs text-background/40">
            Intentional. Curated. Refined. &mdash; Made in Ghana
          </p>
        </div>
      </div>
    </footer>
  );
}
