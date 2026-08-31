import { useEffect, useState } from "react";

import Preloader from "./Components/Preloader/Preloader";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import About from "./Components/About/About";
import Skills from "./Components/Skills/Skills";
import Projects from "./Components/Projects/Projects";
import Contact from "./Components/Contact/Contact";

import { initSmoothScroll } from "./SmoothScroll";

// Prevent the browser from restoring the previous scroll position
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Always start the portfolio at the top
    window.scrollTo(0, 0);

    // Initialize Lenis smooth scrolling
    const lenis = initSmoothScroll();

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Preloader */}
      {loading && (
        <Preloader
          onComplete={() => setLoading(false)}
        />
      )}

      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default App;