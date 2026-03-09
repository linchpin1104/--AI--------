import { HeroSection } from "@/components/marketing/HeroSection";
import { ValueSection } from "@/components/marketing/ValueSection";
import { ProcessSection } from "@/components/marketing/ProcessSection";
import { ContactSection } from "@/components/marketing/ContactSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { NavBar } from "@/components/layout/NavBar";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-dark-900 overflow-x-hidden">
      <NavBar />
      <HeroSection />
      <ValueSection />
      <ProcessSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}