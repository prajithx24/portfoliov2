import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatIDo from "./components/WhatIDo";
import Projects from "./components/Projects";
import EVMarketScreen from "./components/EVMarketScreen";
import CreativeWork from "./components/CreativeWork";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Publications from "./components/Publications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Divider } from "./components/ui";

export default function App() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;

    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <WhatIDo />
        <Divider />
        <Projects />
        <Divider />
        <EVMarketScreen />
        <Divider />
        <CreativeWork />
        <Divider />
        <Skills />
        <Divider />
        <Education />
        <Divider />
        <Publications />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
