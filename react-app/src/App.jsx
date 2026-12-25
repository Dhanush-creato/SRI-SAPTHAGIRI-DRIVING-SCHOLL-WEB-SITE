import { useEffect, useState } from 'react';
import Loader from './components/Loader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Courses from './components/Courses.jsx';
import FeeCalculator from './components/FeeCalculator.jsx';
import Insurance from './components/Insurance.jsx';
import RtoServices from './components/RtoServices.jsx';
import RtoQuiz from './components/RtoQuiz.jsx';
import AiAssistant from './components/AiAssistant.jsx';
import Features from './components/Features.jsx';
import RoadStrip from './components/RoadStrip.jsx';
import Reviews from './components/Reviews.jsx';
import FaqSection from './components/FaqSection.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import FloatingCtas from './components/FloatingCtas.jsx';

export default function App() {
  const [aiOpen, setAiOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Loader />
      <Navbar onOpenAi={() => setAiOpen(true)} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Courses />
        <FeeCalculator />
        <Insurance />
        <RtoServices />
        <RtoQuiz />
        <Features />
        <RoadStrip />
        <Reviews />
        <FaqSection />
        <Contact />
      </main>
      <Footer onOpenAi={() => setAiOpen(true)} />
      <FloatingCtas />
      <AiAssistant isOpen={aiOpen} setIsOpen={setAiOpen} />
    </>
  );
}
