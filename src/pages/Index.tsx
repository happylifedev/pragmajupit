import { AnimatedBackground } from "@/components/AnimatedBackground";
import { CustomCursor } from "@/components/CustomCursor";
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BlogSection } from "@/components/BlogSection";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <CustomCursor />
      <AnimatedBackground />
      <Navigation />
      
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ReviewsSection />
        <BlogSection />
        <ContactSection />
      </main>

      <footer className="py-8 text-center text-muted-foreground border-t border-border">
        <div className="container mx-auto px-4">
          <p>&copy; 2024 Evan.tsx - Blockchain & AI Engineer. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
