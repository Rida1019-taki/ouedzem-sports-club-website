import React from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { Waves, Dumbbell, Coffee, Trophy, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    {
      id: 'pool',
      title: t.services.pool.title,
      desc: t.services.pool.desc,
      icon: <Waves size={32} />,
      img: '/service-pool.jpg',
      color: 'bg-blue-500'
    },
    {
      id: 'fitness',
      title: t.services.fitness.title,
      desc: t.services.fitness.desc,
      icon: <Dumbbell size={32} />,
      img: '/service-fitness.jpg',
      color: 'bg-emerald-500'
    },
    {
      id: 'cafe',
      title: t.services.cafe.title,
      desc: t.services.cafe.desc,
      icon: <Coffee size={32} />,
      img: '/service-cafe.jpg',
      color: 'bg-amber-500'
    },
    {
      id: 'leisure',
      title: t.services.leisure.title,
      desc: t.services.leisure.desc,
      icon: <Trophy size={32} />,
      img: '/service-leisure.jpg',
      color: 'bg-purple-500'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-gold font-bold tracking-widest uppercase text-sm mb-4">
            {t.nav.activities}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-primary mb-6">
            {t.services.title}
          </h3>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              id={service.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white p-3 rounded-2xl shadow-lg text-primary">
                  {service.icon}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h4 className="text-xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-600 mb-8 flex-grow">
                  {service.desc}
                </p>
                <button className="flex items-center space-x-2 text-primary font-bold hover:text-accent transition-colors group/btn rtl:space-x-reverse">
                  <span>{t.services.learnMore}</span>
                  <ArrowRight size={18} className="transform transition-transform group-hover/btn:translate-x-2 rtl:group-hover/btn:-translate-x-2" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
