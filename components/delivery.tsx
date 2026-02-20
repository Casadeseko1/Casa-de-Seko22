import { Truck, MapPin, Clock, ShieldCheck } from "lucide-react";

const deliveryZones = [
  {
    zone: "Greater Accra",
    time: "Same-day / Next-day",
    note: "Free delivery on orders above GHS 200",
  },
  {
    zone: "Kumasi & Ashanti Region",
    time: "2 - 3 business days",
    note: "Flat-rate delivery fee applies",
  },
  {
    zone: "Tamale & Northern Region",
    time: "3 - 5 business days",
    note: "Flat-rate delivery fee applies",
  },
  {
    zone: "All Other Regions",
    time: "3 - 7 business days",
    note: "Contact us for a delivery quote",
  },
];

const features = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "We deliver across all 16 regions of Ghana via trusted courier partners.",
  },
  {
    icon: Clock,
    title: "Same-Day in Accra",
    description: "Orders placed before 12 PM in Greater Accra are delivered the same day.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Packaging",
    description: "Every product is carefully packed to arrive in perfect condition.",
  },
  {
    icon: MapPin,
    title: "Pickup Available",
    description: "Prefer to pick up? Collect your order from our Accra location.",
  },
];

export function Delivery() {
  return (
    <section id="delivery" className="bg-card py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
            Delivery
          </span>
          <h2 className="font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl text-balance">
            Delivering Across Ghana
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
            We bring Casa de Seko products to your doorstep — wherever you are
            in Ghana. Fast, reliable, and securely packaged.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border bg-background p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Delivery zones table */}
        <div className="overflow-hidden rounded-2xl border border-border bg-background">
          <div className="border-b border-border bg-primary/5 px-6 py-4 sm:px-8">
            <h3 className="font-serif text-xl text-foreground">
              Delivery Zones & Timelines
            </h3>
          </div>
          <div className="divide-y divide-border">
            {deliveryZones.map((zone) => (
              <div
                key={zone.zone}
                className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8"
              >
                <div>
                  <p className="font-semibold text-foreground">{zone.zone}</p>
                  <p className="text-sm text-muted-foreground">{zone.note}</p>
                </div>
                <span className="shrink-0 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold text-secondary-foreground sm:text-sm">
                  {zone.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment reminder */}
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Pay on delivery (cash), via{" "}
          <span className="font-semibold text-foreground">
            Mobile Money (MTN MoMo, Vodafone Cash, AirtelTigo Money)
          </span>
          , or bank transfer. Contact us on WhatsApp for bulk and wholesale
          deliveries.
        </p>
      </div>
    </section>
  );
}
