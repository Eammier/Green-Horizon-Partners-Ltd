import {
  Landmark,
  Building,
  Sprout,
  HardHat,
  Network,
  Zap,
  Truck,
  BookOpen,
  Heart,
} from 'lucide-react';
import { motion } from 'framer-motion';

const industries = [
  {
    icon: Landmark,
    name: 'Government',
    description: 'Supporting public policy execution, city planning, and clean public infrastructure frameworks.',
  },
  {
    icon: Building,
    name: 'Private Sector',
    description: 'Advising small-to-medium enterprises and international conglomerates on sustainable growth structures.',
  },
  {
    icon: Sprout,
    name: 'Agriculture',
    description: 'Providing smart precision farming methods, solar irrigation systems, and harvest output auditing.',
  },
  {
    icon: HardHat,
    name: 'Construction',
    description: 'Developing eco-conscious high-density buildings, green roadways, and circular material chains.',
  },
  {
    icon: Network,
    name: 'Technology',
    description: 'Implementing custom server systems, eco-friendly data centers, and advanced automation scripts.',
  },
  {
    icon: Zap,
    name: 'Energy',
    description: 'Developing high-efficiency solar grid modules, battery storage infrastructure, and utility-scale wind farms.',
  },
  {
    icon: Truck,
    name: 'Logistics',
    description: 'Optimizing regional cargo routes, implementing fleet telematics, and eco-certified warehousing solutions.',
  },
  {
    icon: BookOpen,
    name: 'Education',
    description: 'Setting up school solar systems, environmental curricula consulting, and training next-gen specialists.',
  },
  {
    icon: Heart,
    name: 'NGOs',
    description: 'Partnering with global organizations to establish microgrids, clean water systems, and local agriculture hubs.',
  },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-lightgreen/30 relative overflow-hidden">
      {/* Background graphic elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="dot-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#15803D" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#dot-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-xs uppercase tracking-wider px-4 py-1.5 bg-white rounded-full border border-primary/10 shadow-sm">
            Sectors We Serve
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-darkgreen mt-4 mb-6">
            Driving Sustainable Progress Across Industries
          </h2>
          <div className="h-1.5 w-24 bg-gradient-green mx-auto rounded-full" />
          <p className="text-darkgreen/75 mt-6 text-base sm:text-lg">
            Our multi-disciplinary team is structured to address the specific developmental, operational, and regulatory demands of varied industries.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="p-8 rounded-3xl bg-white border border-primary/10 hover:border-transparent hover:bg-gradient-green shadow-sm hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 group text-left flex flex-col"
              >
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-lightgreen text-primary flex items-center justify-center mb-6 group-hover:bg-white/10 group-hover:text-white border border-primary/5 group-hover:border-white/10 transition-colors duration-300">
                  <Icon size={24} className="group-hover:rotate-3 transition-transform" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-xl text-darkgreen group-hover:text-white mb-3 transition-colors">
                  {ind.name}
                </h3>
                <p className="text-darkgreen/75 group-hover:text-white/85 text-sm leading-relaxed flex-grow transition-colors">
                  {ind.description}
                </p>

                {/* Micro visual indicator */}
                <div className="mt-6 flex items-center space-x-2 text-xs font-bold text-primary group-hover:text-white transition-colors cursor-pointer">
                  <span>Learn More</span>
                  <svg
                    className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
