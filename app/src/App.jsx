import { useEffect } from "react";
import "lenis/dist/lenis.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatIDo from "./components/WhatIDo";
import Projects from "./components/Projects";
import CreativeWork from "./components/CreativeWork";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Publications from "./components/Publications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Divider } from "./components/ui";

export default function App() {
  useEffect(() => {
    let lenis;
    let loading = false;
    let disposed = false;

    const enableSmoothScroll = async () => {
      if (loading || lenis || disposed) return;
      loading = true;
      try {
        const { default: Lenis } = await import("lenis");
        if (disposed) return;
        lenis = new Lenis({
          autoRaf: true,
          lerp: 0.12,
          smoothWheel: true,
          syncTouch: false,
          respectReducedMotion: true,
          virtualScroll: ({ deltaX, deltaY, event }) =>
            !event.shiftKey && Math.abs(deltaY) >= Math.abs(deltaX),
        });
        window.removeEventListener("wheel", onFirstWheel);
      } catch {
        // Native scroll remains available if the optional enhancement fails to load.
      } finally {
        loading = false;
      }
    };
    const onFirstWheel = (event) => {
      if (!event.ctrlKey && !event.shiftKey && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        void enableSmoothScroll();
      }
    };
    window.addEventListener("wheel", onFirstWheel, { passive: true });
    // Touch-only devices use native pan. Load Lenis when a wheel-capable input is present.
    if (window.matchMedia("(any-pointer: fine) and (any-hover: hover)").matches) {
      void enableSmoothScroll();
    }

    // Let existing anchors keep their native history, alignment, and focus behavior.
    // Release wheel inertia before the browser performs its own smooth navigation.
    const resetScroll = () => lenis?.reset();
    const onAnchorClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element && event.target.closest('a[href^="#"]');
      if (anchor && (!anchor.target || anchor.target === "_self") && !anchor.hasAttribute("download")) {
        resetScroll();
      }
    };
    const scrollKeys = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " ", "Tab"]);
    const onKeyboardScroll = (event) => {
      if (!event.defaultPrevented && scrollKeys.has(event.key)) resetScroll();
    };
    window.addEventListener("click", onAnchorClick);
    window.addEventListener("keydown", onKeyboardScroll);
    window.addEventListener("popstate", resetScroll);
    window.addEventListener("hashchange", resetScroll);

    const target = document.getElementById(window.location.hash.slice(1));

    const frame = window.requestAnimationFrame(() => {
      if (target) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
      } else if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      resetScroll();
    });
    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onFirstWheel);
      window.removeEventListener("click", onAnchorClick);
      window.removeEventListener("keydown", onKeyboardScroll);
      window.removeEventListener("popstate", resetScroll);
      window.removeEventListener("hashchange", resetScroll);
      lenis?.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Divider />
        <WhatIDo />
        <Divider />
        <Projects />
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
