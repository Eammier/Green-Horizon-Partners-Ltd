import {
  TrendingUp,
  Cpu,
  Layers,
  HardHat,
  Sprout,
  Wind,
  Truck,
  Handshake,
  GraduationCap,
} from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: TrendingUp,
    title: 'Business Consulting',
    description:
      'Strategic analysis, market entry strategies, and operational optimization designed to drive sustainable growth and resilience.',
  },
  {
    icon: Cpu,
    title: 'Technology Solutions',
    description:
      'Custom software engineering, IT infrastructure auditing, and modern digital transformation setups geared for sustainable efficiency.',
  },
  {
    icon: Layers,
    title: 'Project Management',
    description:
      'End-to-end framework execution with meticulous timeline planning, resource allocation, risk mitigation, and reporting.',
  },
  {
    icon: HardHat,
    title: 'Construction',
    description:
      'Eco-friendly infrastructure building, sustainable architecture consulting, and LEED-certified project construction.',
  },
  {
    icon: Sprout,
    title: 'Agriculture',
    description:
      'Precision smart farming systems, organic cultivation methodologies, and sustainable supply-chain development.',
  },
  {
    icon: Wind,
    title: 'Renewable Energy',
    description:
      'Solar grid implementation, commercial wind energy development, and comprehensive carbon footprint reduction strategies.',
  },
  {
    icon: Truck,
    title: 'Logistics',
    description:
      'Eco-optimized logistics networks, fleet emissions tracking, and smart distribution solutions to reduce waste.',
  },
  {
    icon: Handshake,
    title: 'Procurement',
    description:
      'Sustainable supplier sourcing, transparent cost-benefit analysis, and contract administration for international supply chains.',
  },
  {
    icon: GraduationCap,
    title: 'Training & Capacity Building',
    description:
      'Comprehensive corporate compliance seminars, sustainability workshops, and vocational technical training programs.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-lightgreen/40 relative overflow-hidden">
      {/* Decorative SVG lines in background */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <circle cx="5%" cy="80%" r="200" stroke="#15803D" strokeWidth="1" fill="none" />
          <circle cx="95%" cy="20%" r="300" stroke="#22C55E" strokeWidth="1.5" fill="none" strokeDasharray="10 10" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-xs uppercase tracking-wider px-4 py-1.5 bg-white rounded-full border border-primary/10 shadow-sm">
            Core Competencies
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-darkgreen mt-4 mb-6">
            Providing Premium Interdisciplinary Solutions
          </h2>
          <div className="h-1.5 w-24 bg-gradient-green mx-auto rounded-full" />
          <p className="text-darkgreen/75 mt-6 text-base sm:text-lg">
            We deliver state-of-the-art consulting, engineering, and execution services structured to address contemporary business and ecological needs.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.01 }}
                className="p-8 rounded-3xl bg-white border border-primary/5 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group flex flex-col text-left relative overflow-hidden"
              >
                {/* Active card top glow bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-green opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-lightgreen text-primary flex items-center justify-center mb-6 border border-primary/10 group-hover:bg-gradient-green group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  <Icon size={26} className="transition-transform group-hover:rotate-6" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-xl text-darkgreen mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-darkgreen/75 text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>

                {/* Decorative Bottom Leaf Glyph */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-5 transition-opacity duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
