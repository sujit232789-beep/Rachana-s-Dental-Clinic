import { motion } from 'motion/react';
import { Smile, Award, Activity, Heart } from 'lucide-react';
import { STATS } from '../data';

export default function Stats() {
  const icons = [
    <Award className="w-6 h-6 text-teal-600" />,
    <Smile className="w-6 h-6 text-sky-600" />,
    <Activity className="w-6 h-6 text-emerald-600" />,
    <Heart className="w-6 h-6 text-rose-500" />
  ];

  return (
    <section className="relative py-12 bg-white overflow-hidden border-y border-slate-100">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-teal-50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-tr from-slate-900 via-slate-800 to-teal-950 rounded-[2.5rem] px-8 py-10 md:py-14 shadow-2xl relative overflow-hidden border border-white/10">
          
          {/* Abstract light beam glowing background decoration */}
          <div className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-radial-gradient from-teal-500/10 via-transparent to-transparent pointer-events-none animate-pulse-slow" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10 text-center">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex flex-col items-center space-y-3 group"
              >
                {/* Visual Icon Halo */}
                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl group-hover:bg-white/10 group-hover:scale-105 transition-all duration-300">
                  <div className="w-6 h-6 text-teal-400">
                    {icons[idx]}
                  </div>
                </div>

                <div className="space-y-1">
                  {/* Big Number */}
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight bg-gradient-to-r from-white via-teal-100 to-sky-200 bg-clip-text text-transparent">
                    {stat.value}
                  </h3>
                  
                  {/* Label */}
                  <p className="text-xs sm:text-sm font-semibold text-slate-300 uppercase tracking-widest leading-relaxed">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
