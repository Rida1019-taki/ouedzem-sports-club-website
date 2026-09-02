import React from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { MessageCircle, Phone, MapPin } from 'lucide-react';

const FloatingButtons: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      {/* Desktop & Mobile Floating WhatsApp */}
      <a
        href="https://wa.me/212808642490"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 active:scale-95"
        aria-label="WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      {/* Mobile Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-100 flex p-3 gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
        <a
          href="tel:0808642490"
          className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 rtl:space-x-reverse active:scale-95 transition-transform"
        >
          <Phone size={20} />
          <span>{t.hero.call}</span>
        </a>
        <a
          href="https://maps.google.com/?q=Club+Sportif+La+Cigogne+Oued+Zem"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-accent text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 rtl:space-x-reverse active:scale-95 transition-transform"
        >
          <MapPin size={20} />
          <span>{t.hero.directions}</span>
        </a>
      </div>
    </>
  );
};

export default FloatingButtons;
