import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ArrowUp } from 'lucide-react';
import { CLINIC_INFO } from '../data';

export default function FloatingControls() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5 items-end">
      
      {/* Scroll to Top Trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={handleScrollToTop}
            className="p-3 bg-slate-900/90 hover:bg-slate-950 backdrop-blur-md text-white rounded-xl shadow-lg border border-slate-800 transition-all cursor-pointer group"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Call Now Button (Mobile focus) */}
      <a
        href={`tel:${CLINIC_INFO.contact.phone1}`}
        className="p-3.5 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-full shadow-xl hover:shadow-teal-500/20 md:hidden flex items-center justify-center border border-teal-400/50"
        title="Call Rachana's Dental Clinic"
      >
        <Phone className="w-5 h-5 animate-pulse" />
      </a>

      {/* Floating WhatsApp Action Button */}
      <a
        href={`https://wa.me/91${CLINIC_INFO.contact.whatsapp}?text=Hi%20Dr.%20Rachana,%20I'd%20like%20to%20book%20a%20dental%20appointment.`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:shadow-emerald-500/20 border border-emerald-400 transition-transform hover:scale-105"
        title="Chat on WhatsApp"
      >
        {/* Customized WhatsApp icon */}
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.488 2.01 14.04 1.01 11.99 1.01c-5.446 0-9.872 4.373-9.876 9.802-.001 1.77.485 3.5 1.407 5.014L2.5 21.524l6.147-1.594zM17.91 14.86c-.32-.16-1.89-.93-2.185-1.04-.294-.11-.51-.16-.725.16-.215.32-.83.104-1.02.115-.19.01-.38-.08-.7-.24-1.353-.6-2.225-1.336-2.845-2.4-.16-.28-.016-.43.124-.57.125-.125.28-.32.42-.48.14-.16.185-.27.28-.45.095-.18.047-.34-.024-.5-.07-.16-.62-.15-.85-.155-.224-.006-.443.08-.514.16-.07.08-.737.72-.737 1.76s.757 2.05 1.02 2.05h.02c.264 0 4.103 6.26 4.103 6.26.19.08.38.16.59.16.21 0 1.57-.64 1.79-1.28.22-.64.22-1.19.16-1.3-.06-.11-.22-.16-.54-.32z" />
        </svg>
        <span className="text-xs sm:text-sm font-bold tracking-wide">WhatsApp Doctor</span>
      </a>

    </div>
  );
}
