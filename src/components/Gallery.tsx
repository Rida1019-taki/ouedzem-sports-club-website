import React, { useState } from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';

const Gallery: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', name: t.gallery.categories.all },
    { id: 'pool', name: t.gallery.categories.pool },
    { id: 'fitness', name: t.gallery.categories.fitness },
    { id: 'cafe', name: t.gallery.categories.cafe },
    { id: 'club', name: t.gallery.categories.club },
  ];

  const images = [
    { src: '/gallery-1.jpg', category: 'pool' },
    { src: '/service-pool.jpg', category: 'pool' },
    { src: '/gallery-2.jpg', category: 'fitness' },
    { src: '/service-fitness.jpg', category: 'fitness' },
    { src: '/gallery-3.jpg', category: 'cafe' },
    { src: '/service-cafe.jpg', category: 'cafe' },
    { src: '/gallery-4.jpg', category: 'club' },
    { src: '/about-club.jpg', category: 'club' },
  ];

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-gold font-bold tracking-widest uppercase text-sm mb-4">
            {t.nav.gallery}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-primary mb-6">
            {t.gallery.title}
          </h3>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === cat.id 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <PhotoProvider>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode='popLayout'>
              {filteredImages.map((img, index) => (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative group cursor-pointer aspect-square rounded-2xl overflow-hidden shadow-md"
                >
                  <PhotoView src={img.src}>
                    <img
                      src={img.src}
                      alt={`Gallery ${index}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </PhotoView>
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white border-2 border-white px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
                      Voir
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </PhotoProvider>
      </div>
    </section>
  );
};

export default Gallery;
