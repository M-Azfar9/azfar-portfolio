import QuantumNavbar from "@/components/QuantumNavbar";
import QuantumHero from "@/components/QuantumHero";
import AboutSection from "@/components/AboutSection";
import RubiksCubeSection from "@/components/RubiksCubeSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full text-[#090d16] bg-[#f8fafc]">
      <QuantumNavbar />
      <QuantumHero />
      <AboutSection />
      <RubiksCubeSection />
      <ProjectsSection />
      <SkillsSection />
      
      <ContactSection />
      <Footer />
    </main>
  );
}
