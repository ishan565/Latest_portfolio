import { MotionConfig } from 'framer-motion';
import Navbar from './components/ui/Navbar';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Contributions from './components/sections/Contributions';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="top">
        <Hero />
        <div className="aurora-divider" />
        <Projects />
        <Contributions />
        <About />
        <div className="aurora-divider" />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
