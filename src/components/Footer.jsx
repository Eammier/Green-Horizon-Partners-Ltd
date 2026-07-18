import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, ArrowUp } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Why Choose Us', href: '#why-choose-us' },
  { name: 'Contact', href: '#contact' },
];

const services = [
  { name: 'Business Consulting', href: '#services' },
  { name: 'Technology Solutions', href: '#services' },
  { name: 'Project Management', href: '#services' },
  { name: 'Sustainable Construction', href: '#services' },
  { name: 'Smart Agriculture', href: '#services' },
  { name: 'Renewable Energy', href: '#services' },
];

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-darkgreen text-white pt-20 pb-10 relative overflow-hidden">
      {/* Decorative vector */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-primary to-secondary" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16 text-left">
          {/* Logo & Description */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 overflow-hidden rounded-lg bg-white p-1 flex items-center justify-center">
                <img src="/logo.png" alt="Green Horizon Partners Ltd Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                Green Horizon
                <span className="text-secondary font-semibold block text-xs tracking-wider uppercase -mt-1">
                  Partners Ltd
                </span>
              </span>
            </a>
            <p className="text-lightgreen/75 text-sm leading-relaxed mb-6">
              Green Horizon Partners Ltd delivers innovative, reliable, and sustainable solutions across multiple industries, empowering corporate ecosystems to scale responsibly.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-secondary hover:text-darkgreen flex items-center justify-center border border-white/10 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-secondary hover:text-darkgreen flex items-center justify-center border border-white/10 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-secondary hover:text-darkgreen flex items-center justify-center border border-white/10 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-secondary mb-6">Quick Links</h4>
            <ul className="space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-lightgreen/80 hover:text-secondary text-sm font-medium transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-secondary mb-6">Our Services</h4>
            <ul className="space-y-3.5">
              {services.map((svc) => (
                <li key={svc.name}>
                  <a
                    href={svc.href}
                    onClick={(e) => handleNavClick(e, svc.href)}
                    className="text-lightgreen/80 hover:text-secondary text-sm font-medium transition-colors"
                  >
                    {svc.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-secondary mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3.5 text-sm text-lightgreen/80">
                <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                <span>100 Wood St, London, EC2V 7AN, United Kingdom</span>
              </li>
              <li className="flex items-center space-x-3.5 text-sm text-lightgreen/80">
                <Phone size={18} className="text-secondary shrink-0" />
                <a href="tel:+442079460958" className="hover:text-secondary transition-colors">+44 (0) 20 7946 0958</a>
              </li>
              <li className="flex items-center space-x-3.5 text-sm text-lightgreen/80">
                <Mail size={18} className="text-secondary shrink-0" />
                <a href="mailto:info@greenhorizonpartners.com" className="hover:text-secondary transition-colors">info@greenhorizonpartners.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 w-full mb-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-xs text-lightgreen/60 font-semibold tracking-wide">
          <span>&copy; {currentYear} Green Horizon Partners Ltd. All Rights Reserved.</span>
          <div className="flex items-center space-x-6">
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="hover:text-white transition-colors">Terms of Service</a>
            <button
              onClick={handleScrollToTop}
              className="p-2.5 rounded-lg bg-white/5 hover:bg-secondary hover:text-darkgreen border border-white/5 hover:border-transparent transition-all duration-300 flex items-center justify-center cursor-pointer shadow-md"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
