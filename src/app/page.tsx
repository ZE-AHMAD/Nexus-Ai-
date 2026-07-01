import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { AiFeatures } from "@/components/sections/AiFeatures";
import { WorkspacePreview } from "@/components/sections/WorkspacePreview";
import { AutomationShowcase } from "@/components/sections/AutomationShowcase";
import { AiAssistant } from "@/components/sections/AiAssistant";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { Cta } from "@/components/sections/Cta";
import { Footer } from "@/components/sections/Footer";
import { OSInterface } from "@/components/os/OSInterface";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <AiFeatures />
      <WorkspacePreview />
      <AutomationShowcase />
      <AiAssistant />
      <PricingPreview />
      <Testimonials />
      <Cta />
      <OSInterface />
      <Footer />
    </>
  );
}
