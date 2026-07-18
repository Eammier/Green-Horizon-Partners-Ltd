import { CheckCircle2, Leaf, Target } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const points = [
    'Empowering businesses with sustainable frameworks',
    'Leading technological innovation and smart integration',
    'Executing projects with professional excellence',
    'Fostering long-term, trusted global partnerships',
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-wider px-4 py-1.5 bg-lightgreen rounded-full border border-primary/10">
            Who We Are
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-darkgreen mt-4 mb-6">
            Pioneering Sustainable Growth and Global Innovation
          </h2>
          <div className="h-1.5 w-24 bg-gradient-green mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 text-left">
            <h3 className="text-2xl font-bold text-darkgreen">
              Empowering global industries to transition into sustainable and highly profitable futures.
            </h3>
            <p className="text-darkgreen/85 leading-relaxed">
              At Green Horizon Partners Ltd, we bridge the gap between corporate productivity and environmental sustainability. With a network of global experts, we support forward-thinking businesses and institutions in establishing resilient systems that respect nature and ensure ongoing growth.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4">
              {points.map((point) => (
                <li key={point} className="flex items-start space-x-3 text-darkgreen/90">
                  <CheckCircle2 className="text-secondary shrink-0 mt-1" size={18} />
                  <span className="text-sm font-medium">{point}</span>
                </li>
              ))}
            </ul>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Mission Card */}
              <motion.div
                whileHover={{ y: -6 }}
                className="p-6 rounded-2xl glassmorphism border border-primary/10 shadow-sm relative overflow-hidden"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-green text-white flex items-center justify-center mb-4 shadow-md shadow-primary/20">
                  <Target size={24} />
                </div>
                <h4 className="font-heading font-bold text-lg text-darkgreen mb-2">Our Mission</h4>
                <p className="text-darkgreen/80 text-sm leading-relaxed">
                  To deliver innovative, scalable, and high-impact solutions across industries, fostering sustainable value and environmental stewardship.
                </p>
              </motion.div>

              {/* Vision Card */}
              <motion.div
                whileHover={{ y: -6 }}
                className="p-6 rounded-2xl bg-gradient-green text-white shadow-lg shadow-primary/10 relative overflow-hidden"
              >
                <div className="w-12 h-12 rounded-xl bg-white text-primary flex items-center justify-center mb-4 shadow-md">
                  <Leaf size={24} />
                </div>
                <h4 className="font-heading font-bold text-lg text-white mb-2">Our Vision</h4>
                <p className="text-white/90 text-sm leading-relaxed">
                  To be the global benchmark for sustainable corporate excellence, guiding the transition toward carbon-neutral industrial operations.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
