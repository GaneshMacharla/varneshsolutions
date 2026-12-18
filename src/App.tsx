import { BrandShowcase } from './components/BrandShowcase';
import { CaseStudies } from './components/CaseStudies';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { MockupShowcase } from './components/MockupShowcase';
import { Navbar } from './components/Navbar';
import { ProcessAndTestimonials } from './components/ProcessAndTestimonials';
import { Solutions } from './components/Solutions';

export function App() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <MockupShowcase />
        <CaseStudies />
        <BrandShowcase />
        <ProcessAndTestimonials />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;
