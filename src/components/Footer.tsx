import React from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { MapPin, Phone, MessageCircle, Globe, Share2 } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold">La Cigogne</h2>
            <p className="text-white/60 leading-relaxed">
              {t.footer.desc}
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-accent transition-colors"><Globe size={20} /></a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-accent transition-colors"><Share2 size={20} /></a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-accent transition-colors"><MessageCircle size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              {t.nav.home}
              <div className="absolute -bottom-2 left-0 w-8 h-1 bg-accent rounded-full" />
            </h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#home" className="hover:text-accent transition-colors">{t.nav.home}</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">{t.nav.about}</a></li>
              <li><a href="#gallery" className="hover:text-accent transition-colors">{t.nav.gallery}</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Activities */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              {t.nav.activities}
              <div className="absolute -bottom-2 left-0 w-8 h-1 bg-accent rounded-full" />
            </h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#pool" className="hover:text-accent transition-colors">{t.services.pool.title}</a></li>
              <li><a href="#fitness" className="hover:text-accent transition-colors">{t.services.fitness.title}</a></li>
              <li><a href="#cafe" className="hover:text-accent transition-colors">{t.services.cafe.title}</a></li>
              <li><a href="#leisure" className="hover:text-accent transition-colors">{t.services.leisure.title}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              {t.nav.contact}
              <div className="absolute -bottom-2 left-0 w-8 h-1 bg-accent rounded-full" />
            </h4>
            <ul className="space-y-6 text-white/60">
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <MapPin size={20} className="text-accent flex-shrink-0" />
                <span>{t.contact.address}</span>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse">
                <Phone size={20} className="text-accent flex-shrink-0" />
                <span>{t.contact.phone}</span>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse">
                <MessageCircle size={20} className="text-accent flex-shrink-0" />
                <span>WhatsApp Available</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
          <p>{t.footer.rights}</p>
          <div className="flex space-x-6 rtl:space-x-reverse">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
