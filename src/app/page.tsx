import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { Testimonials } from "@/components/Testimonials";
import { Guarantee } from "@/components/Guarantee";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { ContactWhatsapp } from "@/components/ContactWhatsapp";




export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Benefits />
      <Testimonials />
      <Guarantee />
      <Services />
      <About />
      <FAQ />
      <CTA />
      <ContactWhatsapp />
      <Footer />
    </main>
  );
}
