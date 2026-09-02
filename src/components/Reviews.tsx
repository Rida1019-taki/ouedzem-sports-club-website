import React from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const Reviews: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-primary-gold font-bold tracking-widest uppercase text-sm mb-4">
              Témoignages
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-primary mb-0">
              {t.reviews.title}
            </h3>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-xl flex items-center space-x-6 rtl:space-x-reverse min-w-[280px]">
            <div className="text-center">
              <div className="text-4xl font-black text-primary">{t.reviews.rating}</div>
              <div className="flex text-yellow-400 justify-center">
                {'★'.repeat(4)}<span className="text-gray-300">★</span>
              </div>
            </div>
            <div className="h-12 w-px bg-gray-200" />
            <div className="text-sm font-medium text-gray-500">
              {t.reviews.total}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.reviews.placeholders.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-lg relative"
            >
              <Quote className="absolute top-6 right-8 text-accent/10" size={60} />
              <div className="flex text-yellow-400 mb-6">
                {'★'.repeat(5)}
              </div>
              <p className="text-gray-600 mb-8 italic leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center font-bold text-primary">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-primary">{review.name}</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-widest">Membre vérifié</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
