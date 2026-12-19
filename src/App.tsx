import { CaseStudies } from './components/CaseStudies';
import { ContactFooter } from './components/ContactFooter';
import { FadeSection } from './components/FadeSection';
import { Hero } from './components/Hero';
import { MockupShowcase } from './components/MockupShowcase';
import { Navbar } from './components/Navbar';
import { ProcessAndTestimonials } from './components/ProcessAndTestimonials';
import { Solutions } from './components/Solutions';
import { Visualizations } from './components/Visualizations';
import { WhatsAppButton } from './components/WhatsAppButton';

export function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <FadeSection>
          <Solutions />
        </FadeSection>
        <FadeSection>
          <MockupShowcase />
        </FadeSection>
        <FadeSection>
          <Visualizations />
        </FadeSection>
        <FadeSection>
          <CaseStudies />
        </FadeSection>
        <FadeSection>
          <ProcessAndTestimonials />
        </FadeSection>
      </main>
      <FadeSection>
        <ContactFooter />
      </FadeSection>
      <WhatsAppButton />
    </div>
  );
}

export default App;
