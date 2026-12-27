import { Analytics } from '@vercel/analytics/react';
import Starfield from './components/Starfield';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Now from './components/Now';
import Contact from './components/Contact';

function App() {
  const isProdHost =
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1';

  return (
    <div className="relative min-h-screen bg-bg-dark text-slate-200 selection:bg-teal-400/20 selection:text-teal-200">
      <Starfield />

      {/* Compact Header for Mobile & Tablet (< lg) */}
      <Header />

      {/* Hybrid 2-Column Layout (Direction C): Sticky Left Sidebar on Desktop + Editorial Right Column */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-12 lg:flex lg:justify-between lg:gap-14">
        <Hero />

        <main className="lg:w-[58%] lg:py-20 pt-6 pb-16 space-y-20 lg:space-y-24">
          <About />
          <Experience />
          <Projects />
          <Now />
          <Contact />
        </main>
      </div>
      {isProdHost && <Analytics />}
    </div>
  );
}

export default App;
