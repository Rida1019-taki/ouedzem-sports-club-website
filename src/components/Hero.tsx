import React from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { Phone, MessageCircle, MapPin, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="Club Sportif La Cigogne"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            {t.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a href="#about" className="btn-accent w-full sm:w-auto">
              {t.hero.discover}
            </a>
            <a href="#contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary w-full sm:w-auto">
              {t.hero.contact}
            </a>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="tel:0808642490" className="flex items-center space-x-2 text-white/80 hover:text-accent transition-colors rtl:space-x-reverse">
              <div className="p-2 bg-white/10 rounded-full">
                <Phone size={20} />
              </div>
              <span className="text-sm font-medium">{t.hero.call}</span>
            </a>
            <a href="https://wa.me/212808642490" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-white/80 hover:text-green-400 transition-colors rtl:space-x-reverse">
              <div className="p-2 bg-white/10 rounded-full">
                <MessageCircle size={20} />
              </div>
              <span className="text-sm font-medium">{t.hero.whatsapp}</span>
            </a>
            <a href="https://maps.google.com/?q=Club+Sportif+La+Cigogne+Oued+Zem" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-white/80 hover:text-accent transition-colors rtl:space-x-reverse">
              <div className="p-2 bg-white/10 rounded-full">
                <MapPin size={20} />
              </div>
              <span className="text-sm font-medium">{t.hero.directions}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 text-white"
      >
        <a href="#about" className="flex flex-col items-center animate-bounce">
          <span className="text-xs uppercase tracking-widest mb-2 opacity-60">Scroll</span>
          <ChevronDown size={24} className="opacity-60" />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
