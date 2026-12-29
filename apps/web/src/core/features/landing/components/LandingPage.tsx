import { AboutSection } from "./about/AboutSection";
import { CallToAction } from "./cta/CallToAction";
import { CollaborationSection } from "./collaboration/CollaborationSection";
import { FeaturesSection } from "./features/FeaturesSection";
import { Footer } from "./footer/Footer";
import { HeroSection } from "./hero/HeroSection";
import { Navbar } from "./navbar/Navbar";
import { OrganizationSection } from "./organization/OrganizationSection";
import { ProgressSection } from "./progress/ProgressSection";
import { TasksSection } from "./tasks/TasksSection";

export function LandingPage() {
  return (
    <div className="min-h-dvh overflow-x-clip bg-bg text-text">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <FeaturesSection />
        <TasksSection />
        <CollaborationSection />
        <ProgressSection />
        <OrganizationSection />
        <AboutSection />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
