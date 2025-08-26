import { useNavigation } from './hooks/useNavigation';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { TeamSection } from './components/sections/TeamSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ImpactSection } from './components/sections/ImpactSection';
import { PartnersSection } from './components/sections/PartnersSection';
import { ContactSection } from './components/sections/ContactSection';

export default function App() {
  const { activeSection, navigateToSection } = useNavigation();

  return (
    <div className="min-h-screen bg-white">
      <Header activeSection={activeSection} onNavigate={navigateToSection} />
      <HeroSection onNavigate={navigateToSection} />
      <AboutSection />
      <TeamSection />
      <ServicesSection />
      <ImpactSection />
      <PartnersSection />
      <ContactSection />
      <Footer />
    </div>
  );
}