import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Collections } from "@/components/collections";
import { About } from "@/components/about";
import { Sustainability } from "@/components/sustainability";
import { Delivery } from "@/components/delivery";
import { Wholesale } from "@/components/wholesale";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <About />
        <Sustainability />
        <Delivery />
        <Wholesale />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
