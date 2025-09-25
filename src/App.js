import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="pt-10">
        <section id="hero"><Hero /></section>
        <section id="about"><About /></section>
        <section id="education"><Education /></section>
        <section id="skills"><Skills /></section>
        <section id="projects"><Projects /></section>
        <section id="Certifications"><Certifications /></section>
        <section id="Achievements"><Achievements /></section>
        <section id="contact"><Contact /></section>
      </div>
    </>
  );
}
