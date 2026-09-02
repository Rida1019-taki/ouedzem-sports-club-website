import React from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/about-club.jpg"
                alt="Club Sportif La Cigogne"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/20 rounded-2xl -z-0" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-primary/10 rounded-2xl -z-0" />
            
            <div className="absolute bottom-10 left-10 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="text-4xl font-bold text-primary">3.7</div>
                <div>
                  <div className="flex text-yellow-400">
                    {'★'.repeat(4)}<span className="text-gray-300">★</span>
                  </div>
                  <div className="text-sm text-gray-500 font-medium">145+ Google Reviews</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-primary-gold font-bold tracking-widest uppercase text-sm mb-4">
              Premium Sports Club
            </h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">
              {t.about.title}
            </h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {t.about.content}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.about.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                  <CheckCircle2 className="text-accent flex-shrink-0" size={24} />
                  <span className="font-semibold text-primary">{highlight}</span>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <a href="#services" className="btn-primary inline-block">
                {t.services.learnMore}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
