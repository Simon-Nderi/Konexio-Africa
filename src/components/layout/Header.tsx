import { Button } from '@/components/ui/button';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navigationItems = [
  { id: 'about', label: 'About Us' },
  { id: 'team', label: 'Teams' },
  { id: 'impact', label: 'Impact (What We Do)' },
  { id: 'services', label: 'Services' },
  { id: 'partners', label: 'Partners' }
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="/Logo Konexio Africa (1).png" 
              alt="Konexio Africa" 
              className="h-12 w-auto"
            />
          </div>
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? 'default' : 'ghost'}
                onClick={() => onNavigate(item.id)}
                className="font-medium"
              >
                {item.label}
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}