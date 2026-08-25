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
    <div className="jitter-bg min-h-screen bg-background relative">
      <main className="max-w-2xl mx-auto px-5 py-12 pb-24 space-y-10 relative z-10">
        <HeroSection />
        <AboutSection />
        <WorkExperience />
        <SkillsSection />
        <EducationSection />
        <ProjectsSection />
        <AchievementsSection />
        <ProfileLinksSection />
        <ContactSection />
      </main>
      <DockNavigation />
    </div>
  );
};

export default Index;
