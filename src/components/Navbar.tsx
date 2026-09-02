import React, { useState, useEffect } from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { Menu, X, Globe } from 'lucide-react';
import { cn } from '../utils/cn';

const Navbar: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.pool, href: '#pool' },
    { name: t.nav.fitness, href: '#fitness' },
    { name: t.nav.cafe, href: '#cafe' },
    { name: t.nav.gallery, href: '#gallery' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className={cn(
              "text-2xl font-serif font-bold tracking-tight transition-colors",
              isScrolled ? "text-primary" : "text-white"
            )}>
              La Cigogne
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent",
                  isScrolled ? "text-primary/80" : "text-white/90"
                )}
              >
                {link.name}
              </a>
            ))}
            
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <button
                onClick={() => setLanguage(language === 'fr' ? 'ar' : 'fr')}
                className={cn(
                  "flex items-center space-x-1 px-3 py-1 rounded-full border transition-all text-xs font-bold",
                  isScrolled ? "border-primary text-primary hover:bg-primary hover:text-white" : "border-white text-white hover:bg-white hover:text-primary"
                )}
              >
                <Globe size={14} className="mr-1 rtl:ml-1" />
                {language === 'fr' ? 'AR' : 'FR'}
              </button>
              
              <a
                href="#contact"
                className={cn(
                  "px-6 py-2 rounded-full font-semibold text-sm transition-all",
                  isScrolled ? "bg-primary text-white hover:bg-primary-light" : "bg-white text-primary hover:bg-accent hover:text-white"
                )}
              >
                {t.nav.cta}
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4 rtl:space-x-reverse">
            <button
              onClick={() => setLanguage(language === 'fr' ? 'ar' : 'fr')}
              className={cn(
                "p-2 rounded-full",
                isScrolled ? "text-primary" : "text-white"
              )}
            >
              <Globe size={20} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-md",
                isScrolled ? "text-primary" : "text-white"
              )}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 transform origin-top",
          isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
        )}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-primary hover:bg-accent/10 hover:text-accent rounded-lg border-b border-gray-100"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-primary text-white py-3 rounded-xl font-bold"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
