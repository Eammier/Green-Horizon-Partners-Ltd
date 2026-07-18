import { ArrowRight, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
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
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex items-center bg-gradient-light overflow-hidden"
    >
      {/* Eco-inspired abstract geometric background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#22C55E" strokeWidth="0.5" opacity="0.3" />
            </pattern>
            <radialGradient id="green-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F0FDF4" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#green-glow)" />
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Abstract floating leaves / circles */}
          <circle cx="10%" cy="20%" r="80" fill="#22C55E" opacity="0.05" />
          <circle cx="85%" cy="15%" r="120" fill="#15803D" opacity="0.03" />
          <path d="M 0,200 Q 150,150 300,250 T 600,200 T 900,300 T 1200,200 T 1600,250 L 1600,800 L 0,800 Z" fill="#F0FDF4" opacity="0.4" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-12 text-center flex flex-col justify-center items-center"
        >

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-darkgreen leading-[1.1] mb-6">
            Building Sustainable <br className="hidden sm:block" />
            <span className="text-gradient font-black">Solutions</span> for a <br className="hidden sm:block" />
            Better Tomorrow
          </h1>
          <p className="text-darkgreen/75 text-base sm:text-lg lg:text-xl leading-relaxed mb-8 max-w-2xl">
            Green Horizon Partners Ltd delivers innovative, reliable, and sustainable solutions across multiple industries, empowering businesses, organizations, and communities to achieve long-term success.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => handleScrollTo('services')}
              className="group px-8 py-4 bg-gradient-green text-white font-bold rounded-full shadow-lg hover:shadow-primary/30 hover:scale-105 hover:bg-gradient-green-hover transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Explore Our Services</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="px-8 py-4 bg-white border-2 border-primary/35 text-primary font-bold rounded-full shadow-md hover:bg-lightgreen hover:border-primary hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <MessageSquare size={18} />
              <span>Contact Us</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
