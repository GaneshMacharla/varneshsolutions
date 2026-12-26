import { CaseStudies } from './components/CaseStudies';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { MockupShowcase } from './components/MockupShowcase';
import { Navbar } from './components/Navbar';
import { ProcessAndTestimonials } from './components/ProcessAndTestimonials';
import { Solutions } from './components/Solutions';
import { FadeSection } from './components/FadeSection';
import { Visualizations } from './components/Visualizations';
import { WhatsAppButton } from './components/WhatsAppButton';

export function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <FadeSection>
          <MockupShowcase />
        </FadeSection>
        <FadeSection>
          <Visualizations />
        </FadeSection>
        <CaseStudies />
        <ProcessAndTestimonials />
      </main>
      <ContactFooter />
      <WhatsAppButton />
    </div>
  );
}

export default App;
