import React from 'react';
import { PortfolioProvider } from './context/PortfolioContext';
import { BackgroundEffects } from './components/BackgroundEffects';
import { ToastContainer } from './components/ToastContainer';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { ProjectShowcase } from './components/ProjectShowcase';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { GithubActivity } from './components/GithubActivity';
import { ResumeSection } from './components/ResumeSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { CustomizeModal } from './components/CustomizeModal';

export default function App() {
  return (
    <PortfolioProvider>
      <div className="relative min-h-screen bg-[#060807] text-slate-200 overflow-x-hidden selection:bg-emerald-500/30 selection:text-emerald-200">
        {/* Background Ambient Glows & Cursor Effect */}
        <BackgroundEffects />

        {/* Global Toast System */}
        <ToastContainer />

        {/* Sticky Glass Navbar */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative z-10">
          {/* 1. Hero Section */}
          <Hero />

          {/* 2. About Me Section */}
          <About />

          {/* 3. Skills Section */}
          <Skills />

          {/* 4. Project Showcase Spotlight */}
          <ProjectShowcase />

          {/* 5. Featured Projects Grid */}
          <Projects />

          {/* 6. Professional Experience Timeline */}
          <Experience />

          {/* 7. Certifications & Badges */}
          <Certifications />

          {/* 8. Education & Academic Coursework */}
          <Education />

          {/* 9. GitHub & Developer Activity */}
          <GithubActivity />

          {/* 10. Resume Call-to-Action */}
          <ResumeSection />

          {/* 11. Validated Contact Section */}
          <Contact />
        </main>

        {/* 12. Footer */}
        <Footer />

        {/* Interactive Modals */}
        <ProjectModal />
        <ResumeModal />
        <CustomizeModal />
      </div>
    </PortfolioProvider>
  );
}
