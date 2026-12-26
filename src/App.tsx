import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { PartsSection } from './components/PartsSection';
import { ScrollToTop } from './components/ScrollToTop';
import { ServicesSection } from './components/ServicesSection';
import { SpecialtyMarquee } from './components/SpecialtyMarquee';
import { useScrollMetrics } from './hooks/useScrollMetrics';

const TRACKED_SECTIONS = ['servicos', 'pecas', 'localizacao'];

export default function App() {
  const { progress, scrollY, isScrolled, activeSection } =
    useScrollMetrics(TRACKED_SECTIONS);

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#F4F5F7]">
      <Header
        progress={progress}
        isScrolled={isScrolled}
        activeSection={activeSection}
      />
      <main>
        <Hero />
        <ServicesSection />
        <PartsSection />
        <SpecialtyMarquee />
        <LocationSection />
      </main>
      <Footer />
      <ScrollToTop progress={progress} visible={scrollY > 420} />
    </div>
  );
}
