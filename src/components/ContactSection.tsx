import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, MessageSquare, ExternalLink, Globe } from 'lucide-react';
import { CLINIC_INFO } from '../data';

export default function ContactSection() {
  const socialLinks = [
    { name: 'Instagram', url: '#', icon: '📸' },
    { name: 'Facebook', url: '#', icon: '🔵' },
    { name: 'Google Maps Reviews', url: 'https://maps.app.goo.gl/q68m2x2', icon: '📍', isExternal: true },
  ];

  return (
    <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-teal-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-teal-600 font-bold text-sm uppercase tracking-widest block">
            Reach Out
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Contact & Find Us In Goregaon East
          </h2>
          <p className="text-slate-500 font-light text-base sm:text-lg leading-relaxed">
            We are centrally located right outside Goregaon East Railway Station (Accord Commercial Complex). Have a question or an emergency? Connect with us immediately!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Premium Contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              {/* Address card */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-2xs hover:border-teal-100 transition-colors group">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl group-hover:bg-teal-500 group-hover:text-white transition-colors shrink-0">
                  <MapPin className="w-5 h-5 animate-bounce" />
                </div>
                <div className="space-y-1 text-left">
                  <h4 className="text-sm font-extrabold text-slate-800">Clinic Address</h4>
                  <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                    {CLINIC_INFO.contact.address}
                  </p>
                  <p className="text-xs text-teal-600 font-bold uppercase tracking-wider pt-1.5 flex items-center gap-1.5">
                    <span>{CLINIC_INFO.contact.locationDetails}</span>
                  </p>
                </div>
              </div>

              {/* Call Hotline Card */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-2xs hover:border-teal-100 transition-colors group">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl group-hover:bg-teal-500 group-hover:text-white transition-colors shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-left">
                  <h4 className="text-sm font-extrabold text-slate-800">Clinic Hotlines</h4>
                  <p className="text-xs sm:text-sm text-slate-600 font-bold">
                    Dr. Rachana Verma: <a href={`tel:${CLINIC_INFO.contact.phone1}`} className="hover:text-teal-600">{CLINIC_INFO.contact.phone1}</a>
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 font-bold">
                    Duty Desk: <a href={`tel:${CLINIC_INFO.contact.phone2}`} className="hover:text-teal-600">{CLINIC_INFO.contact.phone2}</a>
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider pt-1">Mon - Sat, 10 AM - 8:30 PM</p>
                </div>
              </div>

              {/* Email & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs hover:border-teal-100 transition-colors group">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-colors shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5 text-left">
                    <h4 className="text-xs font-extrabold text-slate-800">WhatsApp Chat</h4>
                    <a
                      href={`https://wa.me/91${CLINIC_INFO.contact.whatsapp}?text=Hi%20Dr.%20Rachana,%20I'd%20like%20to%20book%20a%20dental%20appointment.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-600 font-bold hover:underline"
                    >
                      Chat Now ↗
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-2xs hover:border-teal-100 transition-colors group">
                  <div className="p-2 bg-sky-50 text-sky-600 rounded-xl group-hover:bg-sky-500 group-hover:text-white transition-colors shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5 text-left overflow-hidden">
                    <h4 className="text-xs font-extrabold text-slate-800">Email Address</h4>
                    <a href={`mailto:${CLINIC_INFO.contact.email}`} className="text-xs text-slate-600 font-medium hover:text-teal-600 block truncate">
                      {CLINIC_INFO.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Timings highlight inside contact */}
              <div className="flex items-start gap-4 p-5 bg-gradient-to-tr from-slate-900 to-slate-800 text-white rounded-2xl border border-white/5 shadow-md">
                <div className="p-3 bg-white/10 text-teal-400 rounded-xl shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-left text-sm">
                  <h4 className="font-extrabold text-slate-200">Timings Framework</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    <strong>Mon - Sat:</strong> 10:00 AM to 2:00 PM <br className="xs:hidden" /> & 5:00 PM to 8:30 PM <br />
                    <strong>Sunday:</strong> {CLINIC_INFO.timings.sundays}
                  </p>
                </div>
              </div>

            </div>

            {/* Social Connect links */}
            <div className="pt-4 border-t border-slate-200/60 text-left">
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest block mb-3">Follow Dr. Rachana</span>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.isExternal ? "_blank" : undefined}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-teal-50 border border-slate-100 hover:border-teal-200 rounded-xl text-xs font-semibold text-slate-700 hover:text-teal-600 transition-all duration-200 shadow-3xs"
                  >
                    <span>{social.icon}</span>
                    <span>{social.name}</span>
                    {social.isExternal && <ExternalLink className="w-3 h-3 text-slate-400" />}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Embed with glassmorphism style container */}
          <div className="lg:col-span-7 flex">
            <div className="w-full bg-white p-3 rounded-[2rem] border border-slate-100 shadow-xl flex flex-col justify-between">
              {/* Map container frame */}
              <div className="w-full h-full min-h-[350px] rounded-[1.6rem] overflow-hidden relative shadow-inner border border-slate-50">
                <iframe
                  title="Google Maps Location for Dr. Rachana's Dental Clinic"
                  src={CLINIC_INFO.contact.mapIframe}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              
              {/* Quick action maps link */}
              <div className="pt-3 px-3 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-slate-500 font-medium text-left">
                  <Globe className="w-4 h-4 text-teal-500" />
                  <span>Accord Comercial Complex, 2nd Floor, Goregaon East, Mumbai</span>
                </div>
                <a
                  href="https://maps.google.com/?cid=16520119293883012379"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-teal-600 hover:text-teal-700 shrink-0"
                >
                  <span>Open in Google Maps App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
