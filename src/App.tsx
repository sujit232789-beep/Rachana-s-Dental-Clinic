import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Smile, Sparkles } from 'lucide-react';

// Import modular components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutDoctor from './components/AboutDoctor';
import Stats from './components/Stats';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import SmileGallery from './components/SmileGallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import FAQs from './components/FAQs';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingControls from './components/FloatingControls';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a fast, luxurious loading experience
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 bg-slate-900 z-100 flex flex-col items-center justify-center text-center p-4"
          >
            {/* Glowing Loading Sparkle & Tooth */}
            <div className="relative mb-6">
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-teal-400 to-teal-600 flex items-center justify-center text-white shadow-2xl shadow-teal-500/30"
              >
                <Smile className="w-12 h-12" />
              </motion.div>
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.1, 0.9] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="absolute -top-3 -right-3 text-teal-300"
              >
                <Sparkles className="w-6 h-6 animate-pulse" />
              </motion.div>
            </div>

            <div className="space-y-2">
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-white text-xl sm:text-2xl font-black tracking-tight"
              >
                Rachana's Dental Clinic
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-teal-400 text-xs font-bold uppercase tracking-widest"
              >
                World-Class Smiles • Goregaon East
              </motion.p>
            </div>

            {/* Micro loading bar */}
            <div className="w-40 h-1 bg-slate-800 rounded-full mt-8 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                className="h-full bg-teal-400 rounded-full"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-white text-slate-700 antialiased font-sans"
          >
            {/* Header / Nav */}
            <Navbar />

            {/* Main Landing Sections */}
            <main>
              {/* 1. Hero Section */}
              <Hero />

              {/* 2. Doctor profile section */}
              <AboutDoctor />

              {/* 3. Statistics counters */}
              <Stats />

              {/* 4. Why Choose Us cards */}
              <WhyChooseUs />

              {/* 5. Services section */}
              <Services />

              {/* 6. Smile Transformations slider & Clinic photo gallery */}
              <SmileGallery />

              {/* 7. Client Google reviews */}
              <Testimonials />

              {/* 8. Booking Form with pre-fillable integrations */}
              <BookingForm />

              {/* 9. FAQs accordion */}
              <FAQs />

              {/* 10. Contact details & interactive Google Map */}
              <ContactSection />
            </main>

            {/* Footer details */}
            <Footer />

            {/* Scroll indicators & WhatsApp chat shortcuts */}
            <FloatingControls />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
