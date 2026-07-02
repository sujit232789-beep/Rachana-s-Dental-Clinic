import { motion } from 'motion/react';
import { Award, Heart, Sparkles, Smile, ShieldCheck, GraduationCap } from 'lucide-react';
import { CLINIC_INFO } from '../data';
import docImg from '../assets/images/dr_rachana_portrait_1782966834277.jpg';

export default function AboutDoctor() {
  const philosophies = [
    {
      icon: <Smile className="w-5 h-5 text-teal-600" />,
      title: "Patient-First Approach",
      desc: "Every smile is unique. We listen attentively and design customized dental roadmaps matching your goals."
    },
    {
      icon: <Heart className="w-5 h-5 text-pink-500" />,
      title: "Painless Treatment Philosophy",
      desc: "By combining ultra-thin needles, advanced topical gels, and state-of-the-art micromotors, pain is fully minimized."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-sky-500" />,
      title: "Advanced Technology Integration",
      desc: "Equipped with digital sensor x-rays, apex locators, and CAD-CAM precision crown technology."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
      title: "Autoclave Sterilization Safety",
      desc: "Strict multi-cycle hospital-grade vacuum autoclaves ensure absolute hygiene and 100% germ control."
    }
  ];

  return (
    <section id="about-doctor" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-teal-50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Doctor Portrait with Creative Accents */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96"
            >
              {/* Outer Circular Gradient Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-teal-400 to-sky-300 animate-spin-slow opacity-20" />
              {/* Secondary offset frame */}
              <div className="absolute -inset-2 rounded-full border border-teal-500/10 pointer-events-none" />

              {/* Doctor Image Container */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <img
                  src={docImg}
                  alt={CLINIC_INFO.doctorName}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Small floating info badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute bottom-4 right-0 bg-white px-5 py-3.5 rounded-2xl shadow-lg border border-teal-50/80 text-center flex items-center gap-2"
              >
                <div className="p-1.5 rounded-lg bg-teal-50">
                  <GraduationCap className="w-5 h-5 text-teal-600" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-slate-500 font-medium">Dental Surgeon</p>
                  <p className="text-sm font-extrabold text-slate-800">B.D.S. Graduate</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Doctor Information */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="space-y-3">
              <span className="text-teal-600 font-bold text-sm uppercase tracking-widest block">
                Meet Your Dental Surgeon
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {CLINIC_INFO.doctorName}
                <span className="text-teal-500 font-medium text-lg ml-2">({CLINIC_INFO.degree})</span>
              </h2>
              <div className="inline-flex px-3 py-1 bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold rounded-lg uppercase tracking-wide">
                Maharashtra Medical Council Reg No: {CLINIC_INFO.regNo}
              </div>
            </div>

            <p className="text-slate-600 font-light leading-relaxed text-base sm:text-lg">
              Welcome to <strong>Rachana's Dental Clinic</strong> in Goregaon East. Dr. Rachana Verma is a highly passionate, trusted dental surgeon who has spent over two decades crafting gorgeous, painless smiles across Mumbai.
            </p>
            
            <p className="text-slate-600 font-light leading-relaxed text-base">
              Her clinic's core philosophy centers on <strong>compassionate care</strong>, high-precision digital diagnosis, and extremely gentle execution. Whether handling highly complex, single-sitting root canals or cosmetic transformations, she places patient comfort and flawless sterilization at the absolute center of her practice.
            </p>

            {/* Dr. Rachana's Philosophies Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              {philosophies.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-4 rounded-xl border border-slate-100 hover:border-teal-100 bg-slate-50/50 hover:bg-teal-50/10 transition-all duration-300 group shadow-2xs hover:shadow-xs"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-white shadow-2xs group-hover:bg-teal-50 transition-colors shrink-0">
                      {item.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                      <p className="text-xs text-slate-500 font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Doctor's custom signature/quote */}
            <div className="pt-6 border-t border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-teal-50 to-teal-100 flex items-center justify-center text-teal-600 font-extrabold shrink-0">
                ”
              </div>
              <blockquote className="italic text-slate-500 font-medium text-sm leading-relaxed">
                "Our mission is to replace dental anxiety with total comfort, providing advanced treatments that preserve your biological teeth and make your natural smile shine." <br />
                <span className="text-xs font-bold text-teal-600 uppercase tracking-widest mt-1 block">— Dr. Rachana Verma</span>
              </blockquote>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
