import { Instagram, Twitter, Facebook, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const footerLinks = {
    services: [
      { label: 'Shirts & Blouses', id: 'services' },
      { label: 'Trousers & Skirts', id: 'services' },
      { label: 'Ethnic Wear', id: 'services' },
      { label: 'Bedsheets & Linens', id: 'services' },
    ],
    company: [
      { label: 'How it works', id: 'how-it-works' },
      { label: 'Pricing', id: 'pricing' },
      { label: 'Coverage', id: 'coverage' },
      { label: 'Book now', id: 'book-now' },
    ],
    support: [
      { label: 'FAQ', id: '' },
      { label: 'Contact us', id: 'book-now' },
      { label: 'Terms of service', id: '' },
      { label: 'Privacy policy', id: '' },
    ],
  };

  return (
    <footer className="w-full bg-[#111111] text-white py-16 px-[6vw]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/logo-icon.png" 
                alt="MyPress Wala" 
                className="h-12 w-auto object-contain"
              />
              <span className="text-xl font-bold font-['Space_Grotesk']">
                MyPress Wala
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Freshly pressed clothes delivered to your door. Professional ironing
              service with free pickup and delivery.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0066CC] transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0066CC] transition-colors duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0066CC] transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0066CC] transition-colors duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-[#0066CC]">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-[#0066CC]">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-[#0066CC]">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => link.id && scrollToSection(link.id)}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © 2026 MyPress Wala. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-[#0066CC] fill-[#0066CC]" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
