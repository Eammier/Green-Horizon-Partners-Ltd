import { ExternalLink, Calendar, MapPin, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Eco-Grid Solar Park',
    category: 'Renewable Energy',
    location: 'Northern Region',
    date: '2025',
    impact: '120k Tons CO2 Avoided',
    gradient: 'from-[#15803D] via-[#166534] to-[#14532D]',
    description: 'Developed and synchronized a 150MW utility-scale photovoltaic park, powering over 45,000 regional households.',
  },
  {
    title: 'Horizon Green Tower',
    category: 'Construction',
    location: 'Metropolitan Area',
    date: '2024',
    impact: 'LEED Platinum Certified',
    gradient: 'from-[#22C55E] via-[#15803D] to-[#14532D]',
    description: 'Consulted and engineered a 42-story commercial tower featuring self-shading solar facades and rainwater recycling systems.',
  },
  {
    title: 'Agri-Tech Irrigation Hub',
    category: 'Agriculture',
    location: 'West Delta District',
    date: '2025',
    impact: '40% Water Savings',
    gradient: 'from-[#16a34a] via-[#15803D] to-[#166534]',
    description: 'Designed a solar-powered precision irrigation network equipped with smart soil moisture analytics for 12,000 hectares.',
  },
  {
    title: 'Smart Freight Integration',
    category: 'Logistics',
    location: 'Coastal Port Terminal',
    date: '2024',
    impact: '35% Fleet Fuel Reduction',
    gradient: 'from-[#22c55e] via-[#16a34a] to-[#15803D]',
    description: 'Audited and restructured a regional transport fleet using AI route planning algorithms and heavy electric vehicle scheduling.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white relative overflow-hidden">
      {/* Background circles */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-lightgreen/40 blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-12 left-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-xs uppercase tracking-wider px-4 py-1.5 bg-lightgreen rounded-full border border-primary/10">
            Case Studies
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-darkgreen mt-4 mb-6">
            Our Sustainable Legacy in Action
          </h2>
          <div className="h-1.5 w-24 bg-gradient-green mx-auto rounded-full" />
          <p className="text-darkgreen/75 mt-6 text-base sm:text-lg">
            Explore how we implement state-of-the-art engineering and green frameworks to solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl bg-white border border-primary/10 shadow-sm overflow-hidden flex flex-col text-left hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              {/* Premium Gradient / Graphic Header */}
              <div className={`h-60 bg-gradient-to-tr ${proj.gradient} relative overflow-hidden p-8 flex flex-col justify-between`}>
                {/* SVG Overlay Network Lines */}
                <div className="absolute inset-0 pointer-events-none opacity-10">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10%" cy="10%" r="50" fill="none" stroke="#FFFFFF" strokeWidth="1" />
                    <circle cx="85%" cy="85%" r="100" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="5 5" />
                    <line x1="10%" y1="10%" x2="85%" y2="85%" stroke="#FFFFFF" strokeWidth="0.5" />
                  </svg>
                </div>

                <div className="flex justify-between items-start z-10">
                  <span className="px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white font-bold text-xs uppercase tracking-wider border border-white/10">
                    {proj.category}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white text-darkgreen flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 cursor-pointer">
                    <ExternalLink size={18} />
                  </div>
                </div>

                <div className="z-10">
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mb-2 leading-tight">
                    {proj.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-xs font-semibold text-lightgreen">
                    <span className="flex items-center space-x-1">
                      <MapPin size={13} />
                      <span>{proj.location}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar size={13} />
                      <span>{proj.date}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex flex-col justify-between flex-grow">
                <p className="text-darkgreen/80 text-sm leading-relaxed mb-6">
                  {proj.description}
                </p>

                {/* Key Metrics badge */}
                <div className="pt-6 border-t border-primary/5 flex items-center justify-between">
                  <span className="flex items-center space-x-2 text-xs font-bold text-primary uppercase tracking-wider">
                    <BarChart3 size={15} />
                    <span>Project Impact</span>
                  </span>
                  <span className="px-3.5 py-1.5 bg-lightgreen text-primary border border-primary/20 rounded-full text-xs font-extrabold shadow-sm">
                    {proj.impact}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
