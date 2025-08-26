import { useState } from 'react';

export function useNavigation() {
  const [activeSection, setActiveSection] = useState('about');

  const navigateToSection = (section: string) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return {
    activeSection,
    navigateToSection
  };
}