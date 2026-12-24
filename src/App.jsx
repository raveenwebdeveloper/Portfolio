import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Qualification from "./components/Qualification";
import Certificates from "./components/Certificates";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Scene from "./canvas/Scene";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950/90 text-gray-200">
      {/* 3D BACKGROUND */}
      <Scene />

      {/* FIXED PWA NAVBAR */}
      <Navbar />

      {/* UI CONTENT */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Qualification />
        <Certificates />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
