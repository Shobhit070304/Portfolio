import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WorkExperience from "@/components/WorkExperience";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ProjectsSection from "@/components/ProjectsSection";
import AchievementsSection from "@/components/AchievementsSection";
import ProfileLinksSection from "@/components/ProfileLinksSection";
import ContactSection from "@/components/ContactSection";
import DockNavigation from "@/components/DockNavigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Subtle warm butterscotch ambient glow */}
      <div className="butterscotch-glow pointer-events-none" aria-hidden="true" />

      {/* Tactile jittery grain background */}
      <div className="jitter-overlay" aria-hidden="true" />

      <main className="max-w-3xl mx-auto px-8 sm:px-12 py-14 pb-28 space-y-8 md:space-y-10 relative z-10">
        <HeroSection />
        <AboutSection />
        <WorkExperience />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />

        <AchievementsSection />
        <ProfileLinksSection />
        <ContactSection />
      </main>
      <DockNavigation />
    </div>
  );
};

export default Index;
