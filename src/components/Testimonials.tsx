import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="reviews" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-sky-50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-teal-600 font-bold text-sm uppercase tracking-widest block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Loved By Goregaon: 5-Star Reviews
          </h2>
          <p className="text-slate-500 font-light text-base sm:text-lg leading-relaxed">
            Read real, verified Google reviews from families, kids, and working professionals who have experienced Dr. Rachana's gentle clinical touch.
          </p>
          
          {/* Authentic Google Badge */}
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-2xl px-5 py-2.5 shadow-2xs">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.256-3.133C18.29 1.637 15.474 1 12.24 1c-6.077 0-11 4.923-11 11s4.923 11 11 11c6.34 0 10.553-4.458 10.553-10.743 0-.723-.078-1.275-.174-1.972z"/>
            </svg>
            <div className="text-left leading-none">
              <p className="text-xs font-extrabold text-slate-800">GOOGLE REVIEWS</p>
              <p className="text-[10px] text-slate-400 font-bold">5.0 OUT OF 5.0 RATING (100+ REVIEWS)</p>
            </div>
          </div>
        </div>

        {/* Carousel slider card */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2.5 rounded-xl border border-slate-100 bg-white shadow-md text-slate-500 hover:text-teal-600 hover:bg-slate-50 transition-colors z-10 cursor-pointer hidden sm:block"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2.5 rounded-xl border border-slate-100 bg-white shadow-md text-slate-500 hover:text-teal-600 hover:bg-slate-50 transition-colors z-10 cursor-pointer hidden sm:block"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slide Window */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-tr from-slate-50 to-teal-50/10 p-6 sm:p-10 shadow-lg">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center text-center space-y-6"
              >
                {/* 5 Stars */}
                <div className="flex gap-1">
                  {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Testimonial Quote Text */}
                <p className="text-base sm:text-lg font-light text-slate-700 italic max-w-2xl leading-relaxed">
                  "{TESTIMONIALS[activeIndex].text}"
                </p>

                {/* Divider */}
                <div className="w-10 h-0.5 bg-teal-200 rounded-full" />

                {/* Patient Profile */}
                <div className="flex items-center gap-3 text-left">
                  <img
                    src={TESTIMONIALS[activeIndex].avatarUrl}
                    alt={TESTIMONIALS[activeIndex].name}
                    className="w-12 h-12 rounded-full object-cover border border-teal-100 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 leading-none">
                      {TESTIMONIALS[activeIndex].name}
                    </h4>
                    <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-wider">
                      {TESTIMONIALS[activeIndex].role} <span className="text-teal-200">|</span> {TESTIMONIALS[activeIndex].date}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile swipe arrows helper */}
          <div className="flex sm:hidden justify-center gap-4 mt-6">
            <button
              onClick={handlePrev}
              className="p-3 border border-slate-100 bg-white shadow-sm rounded-xl text-slate-600 active:bg-slate-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 border border-slate-100 bg-white shadow-sm rounded-xl text-slate-600 active:bg-slate-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Carousel Slide Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === index ? 'w-8 bg-teal-500' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
