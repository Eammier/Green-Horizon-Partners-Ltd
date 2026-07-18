import { ArrowRight, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTA() {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-green text-white rounded-[40px] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Floating abstract SVGs for visual interest */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0,100 C 150,50 250,150 400,100 C 550,50 650,150 800,100 L 800,400 L 0,400 Z" fill="#22C55E" />
              <circle cx="10%" cy="80%" r="90" fill="#22C55E" />
              <circle cx="90%" cy="20%" r="130" fill="#22C55E" />
            </svg>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <span className="px-4 py-1.5 rounded-full bg-white/10 text-secondary font-bold text-xs uppercase tracking-wider border border-white/10 mb-6">
              Let's Connect
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl leading-tight text-white mb-6">
              Let's Build a Sustainable Future Together
            </h2>
            <p className="text-lightgreen/85 text-base sm:text-lg mb-10 max-w-xl leading-relaxed">
              Reach out to our specialist consultant crew today to explore how Green Horizon Partners Ltd can augment your operational efficiency and environmental credentials.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
              <button
                onClick={() => handleScrollTo('contact')}
                className="group px-8 py-4 bg-white text-primary font-bold rounded-full shadow-lg hover:shadow-white/10 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-primary" />
              </button>
              <button
                onClick={() => handleScrollTo('contact')}
                className="px-8 py-4 bg-transparent border-2 border-white/35 text-white font-bold rounded-full hover:bg-white/10 hover:border-white hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <HelpCircle size={18} />
                <span>Contact Our Team</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
