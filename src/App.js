import React from "react";

import {
  Navbar,
  Hero,
  About,
  Experience,
  Projects,
  // CodingProfiles,
  Skills,
  Certifications,
  Footer,
  ScrollToTop
} from "./components";


// Main App Component
function App() {
  // Create refs for each section
  const heroRef = React.useRef(null);
  const aboutRef = React.useRef(null);
  const experienceRef = React.useRef(null);
  const projectsRef = React.useRef(null);
  // const codingProfilesRef = React.useRef(null);
  const skillsRef = React.useRef(null);
  const certificationsRef = React.useRef(null);

  // Map section IDs to their refs for easy access in Navbar
  const sectionRefs = {
    hero: heroRef,
    about: aboutRef,
    experience: experienceRef,
    projects: projectsRef,
    // "coding-profiles": codingProfilesRef,
    skills: skillsRef,
    certifications: certificationsRef,
  };

  return (
    <div className="font-inter antialiased bg-gray-100 text-gray-900 min-h-screen">
      <Navbar sectionRefs={sectionRefs} />
      <Hero ref={heroRef} />
      <div className="px-4 sm:px-6 lg:px-8">
        <About ref={aboutRef} />
        <Experience ref={experienceRef} />
        <Projects ref={projectsRef} />
        {/* <CodingProfiles ref={codingProfilesRef} /> */}
        <Skills ref={skillsRef} />
        <Certifications ref={certificationsRef} />
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
