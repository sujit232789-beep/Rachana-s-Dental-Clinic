import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, Phone, MessageSquare, ClipboardCheck, Clock, CheckCircle2, ListFilter } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../data';
import { AppointmentBooking } from '../types';

export default function BookingForm() {
  const [formData, setFormData] = useState<AppointmentBooking>({
    name: '',
    mobile: '',
    treatment: 'General Consultation',
    date: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [savedBookings, setSavedBookings] = useState<AppointmentBooking[]>(() => {
    const existing = localStorage.getItem('rachana_bookings');
    return existing ? JSON.parse(existing) : [];
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.date) {
      alert('Please fill out all required fields.');
      return;
    }

    const updatedBookings = [formData, ...savedBookings];
    setSavedBookings(updatedBookings);
    localStorage.setItem('rachana_bookings', JSON.stringify(updatedBookings));
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      mobile: '',
      treatment: 'General Consultation',
      date: '',
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <section id="book-appointment" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-teal-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-sky-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Trust Builders & Contact Info */}
          <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <span className="text-teal-600 font-bold text-sm uppercase tracking-widest block">
                Reservations
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Schedule Your Priority Consultation
              </h2>
              <p className="text-slate-500 font-light text-base leading-relaxed">
                Take the first step towards a clean, healthy, and stunning smile. Fill out our simple booking form, and Dr. Rachana's assistant team will contact you in under 3 hours to confirm your prioritized timing slot.
              </p>
            </div>

            {/* Quick Benefits Checklist */}
            <div className="space-y-4 max-w-md mx-auto lg:mx-0 text-left">
              {[
                "Zero long waiting hours at the clinic",
                "Completely sterilized & private operatory",
                "Complimentary oral checkup & dental plan",
                "1-minute walking distance from Goregaon Station"
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex-none p-1 bg-teal-100 text-teal-600 rounded-lg">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Timings Highlight Box */}
            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4 text-left max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-3 text-teal-600">
                <Clock className="w-5 h-5" />
                <h4 className="font-extrabold text-sm uppercase tracking-wider text-slate-800">Clinic Working Hours</h4>
              </div>
              <div className="space-y-2 text-sm text-slate-600 font-light">
                <p className="flex justify-between">
                  <span className="font-bold">Mon - Sat:</span>
                  <span>10:00 AM - 2:00 PM <br className="xs:hidden" /> & 5:00 PM - 8:30 PM</span>
                </p>
                <p className="flex justify-between border-t border-slate-50 pt-2">
                  <span className="font-bold">Sunday:</span>
                  <span className="text-teal-600 font-semibold">{CLINIC_INFO.timings.sundays}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Appointment Form Container */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-2xl border border-slate-100 relative">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="text-center lg:text-left mb-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Book Appointment</h3>
                      <p className="text-xs text-slate-400 font-medium">Priority booking verification details</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-500 transition-colors">
                          <User className="w-5 h-5" />
                        </div>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Full Name *"
                          className="w-full bg-slate-50 border border-slate-100 rounded-xl py-4 pl-12 pr-4 text-sm font-semibold text-slate-800 outline-hidden focus:border-teal-400 focus:bg-white focus:shadow-md focus:shadow-teal-100/50 transition-all duration-300 placeholder:text-slate-400 placeholder:font-normal"
                        />
                      </div>

                      {/* Mobile input */}
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-500 transition-colors">
                          <Phone className="w-5 h-5" />
                        </div>
                        <input
                          type="tel"
                          name="mobile"
                          required
                          pattern="[0-9]{10}"
                          value={formData.mobile}
                          onChange={handleChange}
                          placeholder="10-Digit Mobile Number *"
                          className="w-full bg-slate-50 border border-slate-100 rounded-xl py-4 pl-12 pr-4 text-sm font-semibold text-slate-800 outline-hidden focus:border-teal-400 focus:bg-white focus:shadow-md focus:shadow-teal-100/50 transition-all duration-300 placeholder:text-slate-400 placeholder:font-normal"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Treatment dropdown select */}
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-500 transition-colors">
                          <ClipboardCheck className="w-5 h-5" />
                        </div>
                        <select
                          id="treatment-select"
                          name="treatment"
                          value={formData.treatment}
                          onChange={handleChange}
                          className="w-full bg-slate-50 border border-slate-100 rounded-xl py-4 pl-12 pr-4 text-sm font-semibold text-slate-800 outline-hidden focus:border-teal-400 focus:bg-white focus:shadow-md focus:shadow-teal-100/50 transition-all duration-300 appearance-none cursor-pointer"
                        >
                          <option value="General Consultation">General Consultation / Checkup</option>
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>{s.title}</option>
                          ))}
                        </select>
                      </div>

                      {/* Preferred Date selection */}
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-teal-500 transition-colors">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <input
                          type="date"
                          name="date"
                          required
                          min={new Date().toISOString().split('T')[0]}
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full bg-slate-50 border border-slate-100 rounded-xl py-4 pl-12 pr-4 text-sm font-semibold text-slate-800 outline-hidden focus:border-teal-400 focus:bg-white focus:shadow-md focus:shadow-teal-100/50 transition-all duration-300 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Message description box */}
                    <div className="relative group">
                      <div className="absolute top-4 left-4 pointer-events-none text-slate-400 group-focus-within:text-teal-500 transition-colors">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Add a brief message (optional - e.g. acute toothache, cosmetic whitening, braces consultation)"
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl py-4 pl-12 pr-4 text-sm font-semibold text-slate-800 outline-hidden focus:border-teal-400 focus:bg-white focus:shadow-md focus:shadow-teal-100/50 transition-all duration-300 placeholder:text-slate-400 placeholder:font-normal resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white font-extrabold rounded-xl shadow-lg shadow-teal-500/15 hover:shadow-xl hover:shadow-teal-500/25 active:scale-98 hover:scale-[1.01] transition-all duration-300 cursor-pointer text-center"
                    >
                      Request priority appointment slot
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center py-8 space-y-6"
                  >
                    {/* Success Icon */}
                    <div className="w-16 h-16 bg-teal-100 border border-teal-200 text-teal-600 rounded-full flex items-center justify-center animate-bounce shadow-md">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-extrabold text-slate-900 leading-tight">Slot Requested Successfully!</h3>
                      <p className="text-sm text-slate-500 max-w-sm">
                        Thank you, <strong>{formData.name}</strong>. We have securely registered your priority request for Dr. Rachana's consultation.
                      </p>
                    </div>

                    {/* Receipt Details Box */}
                    <div className="w-full max-w-md p-5 rounded-2xl bg-slate-50 border border-slate-100 text-left text-xs sm:text-sm space-y-3 font-medium text-slate-700">
                      <p className="flex justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-400">Treatment:</span>
                        <span className="text-slate-800 font-extrabold">{formData.treatment}</span>
                      </p>
                      <p className="flex justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-400">Mobile Number:</span>
                        <span className="text-slate-800 font-bold">{formData.mobile}</span>
                      </p>
                      <p className="flex justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-400">Preferred Date:</span>
                        <span className="text-teal-600 font-extrabold">{formData.date}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-slate-400">Clinic Address:</span>
                        <span className="text-slate-800 text-right max-w-[200px] leading-tight">Opp Station, Goregaon East</span>
                      </p>
                    </div>

                    {/* Sub-note */}
                    <p className="text-xs text-slate-400 leading-normal max-w-xs font-normal">
                      * Our patient care coordinator will call you shortly on <strong>{formData.mobile}</strong> to confirm the exact hour slot of your visit.
                    </p>

                    {/* Reset Button */}
                    <button
                      onClick={handleReset}
                      className="py-3 px-6 border border-slate-200 hover:border-teal-300 text-slate-600 hover:text-teal-600 font-semibold rounded-xl text-sm transition-all duration-300 cursor-pointer"
                    >
                      Book Another Appointment
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* --- EXTRA VALUE: OFFLINE-FIRST BOOKINGS PREVIEW BOARD --- */}
        {savedBookings.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-lg max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-between mb-6 border-b border-slate-50 pb-4">
              <div className="flex items-center gap-2 text-teal-600 font-extrabold text-sm sm:text-base">
                <ListFilter className="w-5 h-5" />
                <h4 className="text-slate-800">Your Bookings Logs ({savedBookings.length})</h4>
              </div>
              <button
                onClick={() => {
                  if (confirm('Clear local bookings history?')) {
                    localStorage.removeItem('rachana_bookings');
                    setSavedBookings([]);
                  }
                }}
                className="text-xs font-bold text-red-500 hover:text-red-600 cursor-pointer"
              >
                Clear Logs
              </button>
            </div>

            <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
              {savedBookings.map((bk, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-800">{bk.name}</p>
                    <p className="text-xs text-slate-500">Mobile: {bk.mobile} | Treatment: <strong className="text-teal-600">{bk.treatment}</strong></p>
                  </div>
                  <div className="px-3 py-1 bg-teal-100 text-teal-700 text-xs font-bold rounded-lg shrink-0">
                    Slot Date: {bk.date}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
