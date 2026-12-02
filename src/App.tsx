import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import Tools from "@/sections/Tools";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import useWheelSmoothing from "@/hooks/useWheelSmoothing";

const App: React.FC = () => {
  useWheelSmoothing();
  const projectsOnly =
    new URLSearchParams(window.location.search).get("view") === "projects";

  return (
    <>
      <Navbar projectsOnly={projectsOnly} />
      <main id="top">
        {!projectsOnly && (
          <>
            <Hero />
            <Tools />
          </>
        )}
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
