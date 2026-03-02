import Navbar from "@/components/sections/navbar";
import HeroSection from "@/components/sections/hero";
import ServicesDetails from "@/components/sections/services-details";
import PortfolioGrid from "@/components/sections/portfolio-grid";
import BenefitsClient from "@/components/benefits-client";
import Difference from "@/components/sections/difference";
import ImplementationProcess from "@/components/sections/implementation-process";
import TestimonialsSection from "@/components/sections/testimonials";
import ContactSection from "@/components/sections/contact";
import Footer from "@/components/sections/footer";
import CookieBanner from "@/components/sections/cookie-banner";
import ScrollReveal from "@/components/scroll-reveal";
import ParticlesBg from "@/components/particles-bg";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col text-[#f8fafc]">
      <ParticlesBg />
      <ScrollReveal />
      <div className="relative z-[1] flex flex-col flex-grow">
        <Navbar />
        <main className="flex-grow">
          <HeroSection />
          <ServicesDetails />
          <PortfolioGrid />
            <BenefitsClient />
          <Difference />
          <ImplementationProcess />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </div>
  );
}
