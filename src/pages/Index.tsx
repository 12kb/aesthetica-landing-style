import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AdvantagesSection from "@/components/AdvantagesSection";
import TeamSection from "@/components/TeamSection";
import ResultsGallery from "@/components/ResultsGallery";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <AdvantagesSection />
      <TeamSection />
      <ResultsGallery />
      <ContactSection />
    </div>
  );
};

export default Index;