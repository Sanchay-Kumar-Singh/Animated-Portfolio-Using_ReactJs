import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";
import { SkillsSection } from "../components/SkillsSection";
import { ContactSection } from "../components/ContactSection";
import { ProjectsSection } from "../components/ProjectSection";


export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden"> 
        <Navbar/>
      <main>
   <HeroSection/>
   <AboutSection/>
   <SkillsSection/>
   <ProjectsSection/>
   <ContactSection/>
      </main>
      <Footer/>
    </div>
  );
};
