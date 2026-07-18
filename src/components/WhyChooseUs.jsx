import { Lightbulb, Trophy, Globe, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We leverage advanced technologies and modern industrial methodologies to design cutting-edge solutions for complex workflows.',
  },
  {
    icon: Trophy,
    title: 'Professional Excellence',
    description:
      'Our team represents qualified specialists dedicated to upholding rigorous international standards across every single phase.',
  },
  {
    icon: Globe,
    title: 'Sustainable Solutions',
    description:
      'Eco-responsibility is engineered into our blueprints, enabling green transformations without compromising commercial yields.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Partnerships',
    description:
      'We construct long-term client engagements founded on transparency, precise accountability, and common objectives.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden">
      {/* Abstract Background Accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-lightgreen/50 blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-xs uppercase tracking-wider px-4 py-1.5 bg-lightgreen rounded-full border border-primary/10">
            Why Green Horizon
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-darkgreen mt-4 mb-6">
            Partnering for a Productive and Sustainable Future
          </h2>
          <div className="h-1.5 w-24 bg-gradient-green mx-auto rounded-full" />
          <p className="text-darkgreen/75 mt-6 text-base sm:text-lg">
            We merge professional execution, technical creativity, and a green mindset to deliver long-term value for clients globally.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="p-6 rounded-3xl bg-lightgreen/20 border border-primary/5 hover:border-primary/20 shadow-sm hover:bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 text-left group"
              >
                <div className="w-12 h-12 rounded-xl bg-white text-primary flex items-center justify-center mb-5 shadow-sm border border-primary/5 group-hover:bg-gradient-green group-hover:text-white transition-all duration-300">
                  <Icon size={22} />
                </div>
                <h3 className="font-heading font-bold text-lg text-darkgreen mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-darkgreen/80 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
