import { Smile, Mail, Phone, MapPin, ExternalLink, ArrowUp } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const footerLinks = [
    { label: 'Home Page', href: '#home' },
    { label: 'About Doctor', href: '#about-doctor' },
    { label: 'Why Choose Us', href: '#why-choose-us' },
    { label: 'Services List', href: '#services' },
    { label: 'Smile Gallery', href: '#gallery' },
    { label: 'Client Reviews', href: '#reviews' },
    { label: 'FAQs Accordion', href: '#faq' },
    { label: 'Book Appointment', href: '#book-appointment' },
  ];

  // Pick top 5 services for footer links
  const topServices = SERVICES.slice(0, 5);

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Branding & License (4 columns) */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo('#home');
              }}
              className="flex items-center gap-2.5 group cursor-pointer"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-teal-500 shadow-md">
                <Smile className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight text-white tracking-tight">
                  Rachana's
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-400">
                  Dental Clinic
                </span>
              </div>
            </a>
            
            <p className="text-sm font-light leading-relaxed text-slate-400">
              A premium, world-class dental clinic located in Goregaon East, Mumbai. Providing painless, advanced, and highly personalized oral care since decades, led by Dr. Rachana D. Verma.
            </p>

            <div className="space-y-1.5 text-xs font-semibold uppercase tracking-wider text-teal-400/80">
              <p>Council Reg No: {CLINIC_INFO.regNo}</p>
              <p className="text-slate-500 text-[10px]">BDS Dental Surgeon (Mumbai, MH)</p>
            </div>
          </div>

          {/* Col 2: Quick Links (2 columns) */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 text-sm font-medium">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollTo(link.href);
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Key Treatments (3 columns) */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider">Our Specialties</h4>
            <ul className="space-y-2.5 text-sm">
              {topServices.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollTo('#services');
                    }}
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-teal-500 text-xs">▪</span>
                    <span>{service.title}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo('#services');
                  }}
                  className="text-teal-400 hover:text-teal-300 transition-colors font-bold text-xs uppercase tracking-wider block pt-2"
                >
                  View All 15 Services →
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact details (3 columns) */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider font-sans">Get In Touch</h4>
            <ul className="space-y-4 text-xs sm:text-sm font-medium">
              
              {/* Phone */}
              <li className="flex items-start gap-3">
                <Phone className="w-4.5 h-4.5 text-teal-500 shrink-0 mt-0.5" />
                <div>
                  <a href={`tel:${CLINIC_INFO.contact.phone1}`} className="hover:text-white block">
                    {CLINIC_INFO.contact.phone1}
                  </a>
                  <a href={`tel:${CLINIC_INFO.contact.phone2}`} className="hover:text-white block mt-0.5 text-xs text-slate-500">
                    {CLINIC_INFO.contact.phone2} (Duty Desk)
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <Mail className="w-4.5 h-4.5 text-teal-500 shrink-0" />
                <a href={`mailto:${CLINIC_INFO.contact.email}`} className="hover:text-white truncate block max-w-[200px]">
                  {CLINIC_INFO.contact.email}
                </a>
              </li>

              {/* Address */}
              <li className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-teal-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed font-light text-slate-400">
                  Accord Comercial Complex, 202, Goregaon East, Mumbai 400063
                </span>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-bold text-slate-500">
          <div className="space-y-1 text-center sm:text-left">
            <p>© {currentYear} Rachana's Dental Clinic. All Rights Reserved.</p>
            <p className="font-light text-[10px]">Licensed Practitioner registration MM Council A-19430.</p>
          </div>

          {/* Privacy & Maps Shortcuts */}
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-300">Terms of Care</a>
            <span>•</span>
            <a
              href="https://maps.google.com/?cid=16520119293883012379"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-400 inline-flex items-center gap-1"
            >
              <span>Google Maps Link</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
