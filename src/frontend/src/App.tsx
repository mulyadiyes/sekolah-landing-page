import { Layout } from "@/components/Layout";
import { Toaster } from "@/components/ui/sonner";
import { AboutSection } from "@/pages/sections/AboutSection";
import { ContactSection } from "@/pages/sections/ContactSection";
import { HeroSection } from "@/pages/sections/HeroSection";
import { ProgramsSection } from "@/pages/sections/ProgramsSection";
import { StaffSection } from "@/pages/sections/StaffSection";
import { ValuesSection } from "@/pages/sections/ValuesSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <StaffSection />
      <ValuesSection />
      <ContactSection />
      <Toaster />
    </Layout>
  );
}
