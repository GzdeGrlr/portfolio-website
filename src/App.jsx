import { DigitalTwinProvider } from "./components/DigitalTwin";
import CursorTrail from "./components/CursorTrail";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Footer from "./components/Footer";

export default function App() {
  return (
    <DigitalTwinProvider>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Footer />
      <CursorTrail />
    </DigitalTwinProvider>
  );
}
