import { useState, useRef, TouchEvent, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import beforeAfterImg from '../assets/images/before_after_smile_1782966864525.jpg';
import interiorImg from '../assets/images/clinic_treatment_room_1782966851607.jpg';
import pediatricImg from '../assets/images/happy_pediatric_patient_1782966878835.jpg';

export default function SmileGallery() {
  const [activeTab, setActiveTab] = useState<'all' | 'transforms' | 'clinic' | 'patients'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Before & After Slider State
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSliderMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches.length > 0) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleSliderMove(e.clientX);
  };

  // Gallery Images List
  const galleryItems = [
    {
      id: 'g1',
      title: "Gummy Smile & Cosmetic Correction",
      category: 'transforms',
      imageUrl: beforeAfterImg,
      description: "Custom tooth contouring and alignment transformation by Dr. Rachana Verma."
    },
    {
      id: 'g2',
      title: "Advanced Clinical Treatment Room",
      category: 'clinic',
      imageUrl: interiorImg,
      description: "State-of-the-art dental chair with clinical sterilizers and micromotors."
    },
    {
      id: 'g3',
      title: "Happy Pediatric Dentist Visit",
      category: 'patients',
      imageUrl: pediatricImg,
      description: "Dr. Rachana with our happy young patient showing their dental health."
    },
    {
      id: 'g4',
      title: "Modern Executive Reception Area",
      category: 'clinic',
      imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
      description: "Warm, welcoming, and sterile registration reception lounge."
    },
    {
      id: 'g5',
      title: "Anxiety-Free Patient Waiting Lounge",
      category: 'clinic',
      imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
      description: "Comfortable air-conditioned waiting lobby with dental education resources."
    },
    {
      id: 'g6',
      title: "Our Highly Caring Dental Assistants",
      category: 'patients',
      imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
      description: "Our dedicated assistant staff prioritizing patient comfort and setup sterilization."
    }
  ];

  const filteredItems = activeTab === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeTab);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const showNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-teal-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-teal-600 font-bold text-sm uppercase tracking-widest block">
            Visual Proof of Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Smile Transformations & Clinic Tour
          </h2>
          <p className="text-slate-500 font-light text-base sm:text-lg leading-relaxed">
            See the actual results of Dr. Rachana's smile correction and explore our ultra-modern, fully sterilized Goregaon East clinic environment.
          </p>
        </div>

        {/* --- PART 1: PREMIUM BEFORE-AFTER SLIDER --- */}
        <div className="mb-20 max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 border border-teal-100 rounded-full text-teal-800 text-xs font-bold mb-3 uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5" /> Gummy Smile correction
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">Interactive Transformation Slider</h3>
            <p className="text-sm text-slate-500 font-light mt-1">Drag the center slider handle left or right to reveal Gummy Smile results</p>
          </div>

          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-white cursor-ew-resize select-none bg-slate-100"
          >
            {/* "After" Image (Background) */}
            <img
              src={beforeAfterImg}
              alt="After Cosmetic Treatment"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* After Label (Bottom Right) */}
            <span className="absolute bottom-4 right-4 bg-teal-600/90 backdrop-blur-xs text-white px-3 py-1 text-xs font-extrabold rounded-lg tracking-widest uppercase">
              After Treatment
            </span>

            {/* "Before" Image (Overlay Clip) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              {/* Note: This is a visual representation of the gummy correction before, we use grayscale or a sepia effect to differentiate "before" conceptually from "after" or let them slide */}
              <img
                src={beforeAfterImg}
                alt="Before Cosmetic Treatment"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none filter saturate-125 sepia-15 contrast-95"
                style={{ width: containerRef.current?.getBoundingClientRect().width }}
                referrerPolicy="no-referrer"
              />
              {/* Before Label (Bottom Left) */}
              <span className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-xs text-white px-3 py-1 text-xs font-extrabold rounded-lg tracking-widest uppercase">
                Before Treatment
              </span>
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-teal-600 shadow-xl border border-teal-100 flex items-center justify-center font-bold text-sm">
                ↔
              </div>
            </div>
          </div>
        </div>

        {/* --- PART 2: CLINIC PORTFOLIO GALLERY --- */}
        <div>
          {/* Tabs */}
          <div className="flex justify-center gap-2 mb-10">
            {[
              { id: 'all', label: 'All Photos' },
              { id: 'transforms', label: 'Smile Design' },
              { id: 'clinic', label: 'Our Clinic' },
              { id: 'patients', label: 'Our Patients & Staff' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-teal-600 border border-teal-200 shadow-sm'
                    : 'bg-transparent text-slate-500 border border-transparent hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(idx)}
                className="group relative rounded-2xl overflow-hidden shadow-sm bg-white border border-slate-100 cursor-pointer"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Zoom Icon Hover Overlay */}
                  <div className="absolute inset-0 bg-teal-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 bg-white/95 text-teal-600 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">
                    {item.category === 'transforms' ? 'Cosmetic Transformation' : item.category === 'clinic' ? 'Clinic Facility' : 'Care Interaction'}
                  </span>
                  <h4 className="text-base font-bold text-slate-800 mt-1 leading-tight group-hover:text-teal-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 font-light mt-1 line-clamp-1">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* --- LIGHTBOX MODAL --- */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-slate-950/95 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left navigation arrow */}
            <button
              onClick={showPrev}
              className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Middle Image frame */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[80vh] flex flex-col items-center bg-transparent"
            >
              <img
                src={filteredItems[lightboxIndex].imageUrl}
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-2xl border border-white/10 shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="text-center text-white mt-4 max-w-md">
                <h3 className="text-lg font-bold">{filteredItems[lightboxIndex].title}</h3>
                <p className="text-sm text-slate-300 font-light mt-1">{filteredItems[lightboxIndex].description}</p>
              </div>
            </motion.div>

            {/* Right navigation arrow */}
            <button
              onClick={showNext}
              className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
