import React from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { Star, MapPin, Sparkles, Heart, Clock, Users, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyChooseUs: React.FC = () => {
  const { t } = useLanguage();

  const icons = [
    <MapPin className="text-accent" size={32} />,
    <Sparkles className="text-accent" size={32} />,
    <Heart className="text-accent" size={32} />,
    <Star className="text-accent" size={32} />,
    <Clock className="text-accent" size={32} />,
    <Users className="text-accent" size={32} />,
    <ShieldCheck className="text-accent" size={32} />,
  ];

  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -mr-48 -mt-48 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-light/50 rounded-full -ml-48 -mb-48 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-4">
              Premium Experience
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              {t.why.title}
            </h3>
            <p className="text-white/70 text-lg mb-12">
              Nous nous engageons à offrir une expérience exceptionnelle où sport, détente et convivialité se rencontrent dans un cadre unique à Oued Zem.
            </p>
            
            <a href="#contact" className="btn-accent">
              {t.nav.cta}
            </a>
          </motion.div>

          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {t.why.items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-4 rtl:space-x-reverse group"
              >
                <div className="p-3 bg-white/10 rounded-2xl group-hover:bg-accent transition-colors duration-300">
                  {icons[index] || <Star size={32} />}
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">{item}</h4>
                  <div className="w-8 h-0.5 bg-accent/50 group-hover:w-full transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
