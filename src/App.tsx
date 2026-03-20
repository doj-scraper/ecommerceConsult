import { useEffect } from 'react';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { PainPoints } from './sections/PainPoints';
import { Workflow } from './sections/Workflow';
import { Comparison } from './sections/Comparison';
import { ServiceArchitecture } from './sections/ServiceArchitecture';
import { Diagnostic } from './sections/Diagnostic';
import { ServiceTiers } from './sections/ServiceTiers';
import { Process } from './sections/Process';
import { Outcomes } from './sections/Outcomes';
import { Authority } from './sections/Authority';
import { FinalCTA } from './sections/FinalCTA';
import { Footer } from './sections/Footer';
import './App.css';

function App() {
  useEffect(() => {
    // Smooth scroll behavior for the entire page
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1120]">
      <Navigation />
      <main>
        <Hero />
        <PainPoints />
        <Workflow />
        <Comparison />
        <ServiceArchitecture />
        <Diagnostic />
        <ServiceTiers />
        <Process />
        <Outcomes />
        <Authority />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
