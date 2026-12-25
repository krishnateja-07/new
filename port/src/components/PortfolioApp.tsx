"use client";

import { useState } from "react";
import { Preloader } from "./Preloader";
import { CustomCursor } from "./CustomCursor";
import { Navbar } from "./Navbar";
import { HeroSection } from "./hero/HeroSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./projects/ProjectsSection";
import { EducationSection } from "./EducationSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { ResumeModal } from "./ResumeModal";

export function PortfolioApp() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050a18] text-slate-100">
      <Preloader />
      <CustomCursor />
      <Navbar />

      <main id="main-content">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
