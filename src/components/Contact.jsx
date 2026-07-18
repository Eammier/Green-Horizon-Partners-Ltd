import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      // Simulate form submission
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 500);
    }
  };

  return (
    <section id="contact" className="py-24 bg-lightgreen/20 relative overflow-hidden">
      {/* Abstract vector leaf details in background */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <circle cx="90%" cy="80%" r="250" stroke="#15803D" strokeWidth="1" fill="none" />
          <circle cx="10%" cy="30%" r="200" stroke="#22C55E" strokeWidth="1.5" strokeDasharray="5 5" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-xs uppercase tracking-wider px-4 py-1.5 bg-white rounded-full border border-primary/10 shadow-sm">
            Contact
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-darkgreen mt-4 mb-6">
            Partner with Green Horizon
          </h2>
          <div className="h-1.5 w-24 bg-gradient-green mx-auto rounded-full" />
          <p className="text-darkgreen/75 mt-6 text-base sm:text-lg">
            Let's discuss how we can implement sustainable innovations for your business. Our experts are ready to collaborate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 rounded-3xl bg-gradient-green text-white shadow-xl"
          >
            <div>
              <h3 className="font-heading font-bold text-2xl mb-4">Contact Information</h3>
              <p className="text-lightgreen/80 text-sm mb-10 leading-relaxed">
                Connect with our commercial office in London, or send us a request for a consultant setup.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 shrink-0">
                    <MapPin size={20} className="text-secondary" />
                  </div>
                  <div>
                    <span className="block text-xs text-lightgreen/70 font-semibold uppercase tracking-wider">Office Location</span>
                    <span className="block text-sm font-semibold mt-1">Nigeria</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 shrink-0">
                    <Phone size={20} className="text-secondary" />
                  </div>
                  <div>
                    <span className="block text-xs text-lightgreen/70 font-semibold uppercase tracking-wider">Phone Lines</span>
                    <a href="tel:+442079460958" className="block text-sm font-semibold mt-1 hover:text-secondary transition-colors">+44 (0) 20 7946 0958</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 shrink-0">
                    <Mail size={20} className="text-secondary" />
                  </div>
                  <div>
                    <span className="block text-xs text-lightgreen/70 font-semibold uppercase tracking-wider">Email Support</span>
                    <a href="mailto:info@greenhorizonpartners.com" className="block text-sm font-semibold mt-1 hover:text-secondary transition-colors">info@greenhorizonpartners.com</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 shrink-0">
                    <Clock size={20} className="text-secondary" />
                  </div>
                  <div>
                    <span className="block text-xs text-lightgreen/70 font-semibold uppercase tracking-wider">Business Hours</span>
                    <span className="block text-sm font-semibold mt-1">Monday – Friday: 08:30 – 17:30 GMT</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro branding leaf design */}
            <div className="mt-12 pt-6 border-t border-white/10 flex items-center space-x-3 opacity-60">
              <img src="/logo.png" alt="Branding Mini logo" className="w-8 h-8 object-contain filter brightness-0 invert" />
              <span className="font-heading font-bold text-xs uppercase tracking-widest">Green Horizon Partners</span>
            </div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 p-8 sm:p-12 rounded-3xl bg-white border border-primary/5 shadow-lg flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label htmlFor="name" className="text-xs font-bold text-darkgreen/80 uppercase tracking-wider mb-2">Full Name *</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="px-4 py-3 rounded-xl border border-primary/10 focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all text-sm text-darkgreen bg-lightgreen/10"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="email" className="text-xs font-bold text-darkgreen/80 uppercase tracking-wider mb-2">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="px-4 py-3 rounded-xl border border-primary/10 focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all text-sm text-darkgreen bg-lightgreen/10"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="subject" className="text-xs font-bold text-darkgreen/80 uppercase tracking-wider mb-2">Subject</label>
                    <input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Sustainable energy consultation..."
                      className="px-4 py-3 rounded-xl border border-primary/10 focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all text-sm text-darkgreen bg-lightgreen/10"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="message" className="text-xs font-bold text-darkgreen/80 uppercase tracking-wider mb-2">Message *</label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your project requirements..."
                      className="px-4 py-3 rounded-xl border border-primary/10 focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all text-sm text-darkgreen bg-lightgreen/10 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 bg-gradient-green text-white font-bold rounded-full shadow-lg hover:shadow-primary/30 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <Send size={16} />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-banner"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-lightgreen text-primary flex items-center justify-center mb-6 shadow-md shadow-primary/10">
                    <CheckCircle2 size={36} className="text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-darkgreen mb-3">Thank You!</h3>
                  <p className="text-darkgreen/75 max-w-md text-sm leading-relaxed mb-8">
                    Your inquiry has been successfully submitted. One of our specialist consultants will review your brief and contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-gradient-green text-white font-semibold text-sm rounded-full shadow-md hover:scale-105 transition-transform cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
