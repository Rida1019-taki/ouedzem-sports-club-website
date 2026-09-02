import { LanguageProvider } from './translations/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <Gallery />
          <Reviews />
          <Contact />
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </LanguageProvider>
  );
}

export default App;
