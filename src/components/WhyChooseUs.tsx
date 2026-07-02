import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  // Safe helper to render Lucide icon dynamically
  const renderIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6" />;
    }
    return <LucideIcons.CheckCircle className="w-6 h-6" />;
  };

  // Border/Icon accent colors for premium bento-card feel
  const getColorScheme = (index: number) => {
    const schemas = [
      { bg: 'bg-rose-50', text: 'text-rose-600', hoverBg: 'hover:border-rose-200' },
      { bg: 'bg-sky-50', text: 'text-sky-600', hoverBg: 'hover:border-sky-200' },
      { bg: 'bg-amber-50', text: 'text-amber-600', hoverBg: 'hover:border-amber-200' },
      { bg: 'bg-emerald-50', text: 'text-emerald-600', hoverBg: 'hover:border-emerald-200' },
      { bg: 'bg-teal-50', text: 'text-teal-600', hoverBg: 'hover:border-teal-200' },
      { bg: 'bg-violet-50', text: 'text-violet-600', hoverBg: 'hover:border-violet-200' },
      { bg: 'bg-orange-50', text: 'text-orange-600', hoverBg: 'hover:border-orange-200' },
      { bg: 'bg-indigo-50', text: 'text-indigo-600', hoverBg: 'hover:border-indigo-200' },
      { bg: 'bg-pink-50', text: 'text-pink-600', hoverBg: 'hover:border-pink-200' },
      { bg: 'bg-cyan-50', text: 'text-cyan-600', hoverBg: 'hover:border-cyan-200' },
    ];
    return schemas[index % schemas.length];
  };

  return (
    <section id="why-choose-us" className="py-20 bg-slate-50/50 relative overflow-hidden">
      {/* Dynamic Background Patterns */}
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-sky-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-teal-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-teal-600 font-bold text-sm uppercase tracking-widest block"
          >
            Clinical Excellence
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight"
          >
            Why Patients Trust Dr. Rachana Verma
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 font-light text-base sm:text-lg leading-relaxed"
          >
            Our clinic combines state-of-the-art dental technology with extreme clinical compassion, providing Goregaon East with truly world-class, painless oral care.
          </motion.p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const colors = getColorScheme(idx);
            
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.4) }}
                className={`bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-default shadow-xs ${colors.hoverBg}`}
              >
                <div className="space-y-4">
                  {/* Icon Box */}
                  <div className={`p-3 rounded-xl w-fit ${colors.bg} ${colors.text} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-2 shadow-2xs`}>
                    {renderIcon(item.iconName)}
                  </div>
                  
                  {/* Text Content */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-800 tracking-tight group-hover:text-teal-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Micro-interaction line */}
                <div className="w-8 h-1 bg-gradient-to-r from-teal-400 to-sky-400 rounded-full mt-4 origin-left scale-x-30 group-hover:scale-x-100 transition-transform duration-300" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
