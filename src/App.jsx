import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import ArtPage from "./components/ArtPage";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <ArtPage />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </>
    </MotionConfig>
  );
}

export default App;