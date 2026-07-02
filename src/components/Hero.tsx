import { motion } from 'motion/react';
import { Calendar, Phone, CheckCircle2, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data';
import heroImg from '../../Image/WhatsApp Image 2026-07-02 at 9.59.24 AM.jpeg';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 pt-20">
      {/* Background Decorative Gradients & Circles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-100/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 z-10 text-center lg:text-left">
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100/80 px-4 py-2 rounded-full self-center lg:self-start shadow-xs"
            >
              <CheckCircle2 className="w-5 h-5 text-teal-600" />
              <span className="text-teal-800 text-sm font-semibold tracking-wide flex items-center gap-1.5">
                Reg No. {CLINIC_INFO.regNo} <span className="text-teal-300">|</span> 100% Painless Techniques
              </span>
            </motion.div>

            {/* Hero Main Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
              >
                Creating Healthy & <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-teal-500 to-sky-600 bg-clip-text text-transparent">
                  Beautiful Smiles
                </span> <br />
                with Advanced Care
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
              >
                {CLINIC_INFO.subheading}
              </motion.p>
            </div>

            {/* Location highlight bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center justify-center lg:justify-start gap-2.5 text-slate-500 text-sm"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-teal-50 text-teal-600 border border-teal-100/50">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <p className="text-left font-medium">
                Goregaon East, Mumbai <span className="text-slate-400 font-light">{CLINIC_INFO.contact.locationDetails}</span>
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={() => scrollToSection('#book-appointment')}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-8 py-4 rounded-xl text-base font-bold shadow-lg shadow-teal-500/20 hover:shadow-xl hover:scale-[1.03] active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Free Consultation</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.contact.phone1}`}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-white border border-slate-200 text-slate-800 hover:text-teal-600 hover:border-teal-300 px-8 py-4 rounded-xl text-base font-bold shadow-sm hover:shadow-md transition-all duration-300"
              >
                <Phone className="w-5 h-5 text-teal-500 animate-pulse" />
                <span>Call: {CLINIC_INFO.contact.phone1}</span>
              </a>
            </motion.div>

            {/* Mini Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="pt-6 border-t border-slate-100/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-left"
            >
              <div>
                <p className="text-2xl font-bold text-slate-800">20+ Yrs</p>
                <p className="text-xs text-slate-500">Clinical Experience</p>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <p className="text-2xl font-bold text-teal-600">15k+</p>
                <p className="text-xs text-slate-500">Smiles Delivered</p>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <p className="text-2xl font-bold text-slate-800">5.0 ★</p>
                <p className="text-xs text-slate-500">Google Rating</p>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Image - Modern mockup */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: 'spring', stiffness: 50 }}
              className="relative w-full max-w-md lg:max-w-none"
            >
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-[2.5rem] border border-teal-500/10 pointer-events-none" />
              
              {/* Main image card */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl bg-white p-3 border border-slate-100">
                <div className="relative rounded-[1.6rem] overflow-hidden aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                  <img
                    src={heroImg}
                    alt="Happy family visiting Dr. Rachana Verma's Dental Clinic"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Float Card 1: Experience */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -right-6 top-1/4 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-teal-100 flex items-center gap-3 max-w-[190px]"
              >
                <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold shrink-0">
                  ★
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Certified BDS</p>
                  <p className="text-sm font-bold text-slate-800">Dr. Rachana Verma</p>
                </div>
              </motion.div>

              {/* Float Card 2: Modern Tech */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -left-6 bottom-10 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-sky-100 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white font-bold shrink-0 animate-bounce">
                  ✓
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Advanced Laser</p>
                  <p className="text-xs text-slate-500">And Single sitting RCT</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer pointer-events-auto" onClick={() => scrollToSection('#about-doctor')}>
        <span className="text-xs font-semibold text-slate-400 tracking-widest uppercase">Explore Clinic</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-teal-400/50 flex justify-center p-1.5"
        >
          <div className="w-1.5 h-3 bg-teal-500 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
