import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Layers,
  Sparkles,
  Smile,
  Heart,
  EyeOff,
  Activity,
  Trash,
  Scissors,
  Droplet,
  Baby,
  Award,
  HeartPulse,
  Stethoscope,
  ArrowRight,
  X,
  PlusCircle,
  Calendar
} from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Compile-safe icon mapping
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Layers': return <Layers className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Smile': return <Smile className="w-6 h-6" />;
      case 'Heart': return <Heart className="w-6 h-6" />;
      case 'EyeOff': return <EyeOff className="w-6 h-6" />;
      case 'Activity': return <Activity className="w-6 h-6" />;
      case 'FileSpreadsheet': return <PlusCircle className="w-6 h-6" />; // Standard fallback
      case 'Trash': return <Trash className="w-6 h-6" />;
      case 'Scissors': return <Scissors className="w-6 h-6" />;
      case 'Droplet': return <Droplet className="w-6 h-6" />;
      case 'Baby': return <Baby className="w-6 h-6" />;
      case 'Award': return <Award className="w-6 h-6" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6" />;
      case 'Stethoscope': return <Stethoscope className="w-6 h-6" />;
      default: return <Smile className="w-6 h-6" />;
    }
  };

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'preventive', label: 'Preventive Care' },
    { id: 'restorative', label: 'Restorative' },
    { id: 'cosmetic', label: 'Cosmetic Dentistry' },
    { id: 'orthodontics', label: 'Aligners & Braces' },
    { id: 'surgical', label: 'Surgical Treatment' },
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(service => service.category === activeCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'preventive': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'restorative': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'cosmetic': return 'text-pink-600 bg-pink-50 border-pink-100';
      case 'orthodontics': return 'text-indigo-600 bg-indigo-50 border-indigo-100';
      case 'surgical': return 'text-rose-600 bg-rose-50 border-rose-100';
      default: return 'text-teal-600 bg-teal-50 border-teal-100';
    }
  };

  const handleBookService = (serviceTitle: string) => {
    setSelectedService(null);
    const element = document.querySelector('#book-appointment');
    if (element) {
      // Pre-fill the treatment selection dropdown if needed
      const selectElement = document.querySelector('#treatment-select') as HTMLSelectElement;
      if (selectElement) {
        selectElement.value = serviceTitle;
        // Trigger synthetic change event for React state binding
        const event = new Event('change', { bubbles: true });
        selectElement.dispatchEvent(event);
      }
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative ambient blur */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-teal-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-teal-600 font-bold text-sm uppercase tracking-widest block">
            Our Specialties
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Premium Dental Services We Offer
          </h2>
          <p className="text-slate-500 font-light text-base sm:text-lg leading-relaxed">
            From routine scale cleans and family checkups to advanced single-sitting root canals, titanium dental implants, and customized smile makeovers.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white border-teal-500 shadow-md shadow-teal-500/15 scale-102'
                  : 'bg-slate-50 text-slate-600 border-slate-200/60 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Cards Grid with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={service.id}
                className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-teal-100 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-full relative"
              >
                <div>
                  {/* Category Pill */}
                  <div className="flex justify-between items-center mb-5">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${getCategoryColor(service.category)}`}>
                      {service.category}
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-300 group-hover:scale-150 transition-transform" />
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-slate-50 to-teal-50/30 text-teal-600 group-hover:from-teal-500 group-hover:to-teal-600 group-hover:text-white transition-all duration-300 shrink-0 shadow-2xs group-hover:shadow-md group-hover:shadow-teal-500/20">
                      {getIcon(service.iconName)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-800 group-hover:text-teal-600 transition-colors duration-300">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-500 font-light leading-relaxed mt-4">
                    {service.description}
                  </p>
                </div>

                {/* Learn More Button */}
                <div className="pt-6 mt-6 border-t border-slate-50 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="flex items-center gap-1.5 text-xs font-bold text-teal-600 group-hover:text-teal-700 transition-colors duration-300 cursor-pointer"
                  >
                    <span>Learn Treatment Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Expanded Service Detail Modal Overlay */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Category Pill */}
              <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider border inline-block mb-4 ${getCategoryColor(selectedService.category)}`}>
                {selectedService.category} Care
              </span>

              {/* Service Title & Icon */}
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3.5 rounded-2xl bg-teal-500 text-white shadow-lg shadow-teal-500/10">
                  {getIcon(selectedService.iconName)}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 leading-tight">
                    {selectedService.title}
                  </h3>
                  <p className="text-xs text-teal-600 font-semibold mt-0.5">Rachana's Dental Specialties</p>
                </div>
              </div>

              {/* Description Body */}
              <div className="space-y-4 text-slate-600 text-sm md:text-base font-light leading-relaxed">
                <p className="font-medium text-slate-800">{selectedService.description}</p>
                <p>{selectedService.detailedDescription}</p>
                
                {/* Custom Doctor Seal */}
                <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-100/50 flex items-start gap-3 mt-2">
                  <div className="text-lg text-teal-600 shrink-0">✓</div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    <strong>Painless Standard:</strong> Dr. Rachana Verma performs this treatment using specialized single-use diagnostic files, sterilized micromotors, and custom anatomical safety measures for your peace of mind.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-6 mt-6 border-t border-slate-100">
                <button
                  onClick={() => handleBookService(selectedService.title)}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white py-3 px-5 rounded-xl font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment for This</span>
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="py-3 px-5 border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Close Details
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
