import React from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-gold font-bold tracking-widest uppercase text-sm mb-4">
            {t.nav.contact}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-primary mb-6">
            {t.contact.title}
          </h3>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info & Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-50 p-8 rounded-3xl shadow-sm mb-8">
              <div className="space-y-8">
                <div className="flex items-start space-x-4 rtl:space-x-reverse">
                  <div className="p-3 bg-white rounded-2xl shadow-sm text-accent">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Notre Adresse</h4>
                    <p className="text-gray-600">{t.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 rtl:space-x-reverse">
                  <div className="p-3 bg-white rounded-2xl shadow-sm text-accent">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Téléphone</h4>
                    <a href="tel:0808642490" className="text-gray-600 hover:text-accent transition-colors">{t.contact.phone}</a>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-primary mb-2 px-1">{t.contact.form.name}</label>
                  <input
                    type="text"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-accent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-primary mb-2 px-1">{t.contact.form.phone}</label>
                  <input
                    type="text"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-accent outline-none transition-all"
                    placeholder="06 XX XX XX XX"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-primary mb-2 px-1">{t.contact.form.email}</label>
                <input
                  type="email"
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-accent outline-none transition-all"
                  placeholder="contact@exemple.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-primary mb-2 px-1">{t.contact.form.message}</label>
                <textarea
                  rows={4}
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-accent outline-none transition-all resize-none"
                  placeholder="Comment pouvons-nous vous aider ?"
                ></textarea>
              </div>
              <button type="submit" className="w-full btn-primary flex items-center justify-center space-x-2 rtl:space-x-reverse">
                <span>{t.contact.form.send}</span>
                <Send size={18} />
              </button>
            </form>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[600px] relative"
          >
            <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border-8 border-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3345.9262573673516!2d-6.3312!3d32.8624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdba34c1143c683b%3A0x67c29e710486c47!2sClub%20Sportif%20La%20Cigogne!5e0!3m2!1sen!2sma!4v1709500000000!5m2!1sen!2sma"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Club Sportif La Cigogne Map"
              ></iframe>
            </div>
            
            <div className="absolute bottom-10 left-10 right-10">
              <a
                href="https://maps.google.com/?q=Club+Sportif+La+Cigogne+Oued+Zem"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent w-full flex items-center justify-center space-x-2 shadow-2xl rtl:space-x-reverse"
              >
                <MapPin size={20} />
                <span>{t.contact.getDirections}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
