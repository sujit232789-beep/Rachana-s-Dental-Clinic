import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, Menu, X, Smile } from 'lucide-react';
import { CLINIC_INFO } from '../data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Dr. Rachana', href: '#about-doctor' },
    { label: 'Why Choose Us', href: '#why-choose-us' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery & Smiles', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-teal-50'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#home');
              }}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 shadow-teal-100 shadow-md group-hover:scale-105 transition-transform duration-300">
                <Smile className="w-6 h-6 text-white" />
                <div className="absolute -inset-1 rounded-xl bg-teal-500/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </div>
              <div className="flex flex-col">
                <span className={`font-bold text-lg leading-tight tracking-tight ${isScrolled ? 'text-slate-800' : 'text-slate-900 md:text-white'}`}>
                  Rachana's
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-teal-600">
                  Dental Clinic
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-300 hover:text-teal-600 relative group cursor-pointer ${
                    isScrolled ? 'text-slate-600' : 'text-slate-700 lg:text-slate-900/90'
                  }`}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-teal-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </a>
              ))}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${CLINIC_INFO.contact.phone1}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-300 hover:shadow-sm ${
                  isScrolled
                    ? 'border-teal-200 text-teal-600 hover:bg-teal-50 bg-white'
                    : 'border-slate-300 text-slate-800 bg-white/70 backdrop-blur-xs hover:bg-white'
                }`}
              >
                <Phone className="w-4 h-4 text-teal-500 animate-pulse" />
                <span>Call: {CLINIC_INFO.contact.phone1}</span>
              </a>
              <button
                onClick={() => handleLinkClick('#book-appointment')}
                className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg shadow-teal-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* Mobile Menu Toggler */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl border transition-colors cursor-pointer ${
                isScrolled
                  ? 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  : 'border-slate-300/50 text-slate-800 bg-white/50 backdrop-blur-sm'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[65px] bg-white/98 backdrop-blur-xl z-40 border-b border-teal-100 shadow-xl lg:hidden max-h-[calc(100vh-65px)] overflow-y-auto"
          >
            <div className="px-5 py-6 space-y-4">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="flex items-center px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:text-teal-600 hover:bg-teal-50/50 transition-all duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${CLINIC_INFO.contact.phone1}`}
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl text-base font-bold text-teal-600 border border-teal-200 hover:bg-teal-50/50 transition-all duration-200"
                >
                  <Phone className="w-5 h-5 text-teal-500 animate-pulse" />
                  <span>Call {CLINIC_INFO.contact.phone1}</span>
                </a>
                <button
                  onClick={() => handleLinkClick('#book-appointment')}
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-teal-500 to-teal-600 shadow-md shadow-teal-500/10 hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
