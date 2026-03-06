import { Menu, X, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Classes', href: '#classes' },
    { name: 'Admission', href: '#admission' },
    { name: 'Events', href: '#events' },
  ];

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex-shrink-0 flex items-center group">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-2xl shadow-md transform -rotate-3 group-hover:rotate-0 transition-all duration-300 ${scrolled ? 'bg-gradient-to-br from-navy to-navy-dark text-white' : 'bg-white text-navy'}`}>
              R
            </div>
            <div className="flex flex-col ml-3">
              <span className={`font-heading font-extrabold text-xl leading-none tracking-tight transition-colors ${scrolled ? 'text-navy' : 'text-white'}`}>
                Rock of Ages
              </span>
              <span className={`text-xs font-bold tracking-widest uppercase mt-1 transition-colors ${scrolled ? 'text-sage-dark' : 'text-gold-light'}`}>
                Montessori
              </span>
            </div>
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative font-semibold text-sm uppercase tracking-wide transition-colors group py-2 ${scrolled ? 'text-charcoal hover:text-navy' : 'text-gray-200 hover:text-white'}`}
              >
                {link.name}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href="#contact" className={`font-semibold flex items-center gap-2 transition-colors ${scrolled ? 'text-navy hover:text-sage-dark' : 'text-white hover:text-gold-light'}`}>
              <Phone size={18} />
              <span className="text-sm">Contact</span>
            </a>
            <a
              href="#admission"
              className="bg-gradient-to-r from-gold to-yellow-400 hover:from-yellow-400 hover:to-gold text-navy font-bold px-6 py-2.5 rounded-full transition-all shadow-[0_0_15px_rgba(229,193,88,0.3)] hover:shadow-[0_0_25px_rgba(229,193,88,0.5)] transform hover:-translate-y-0.5"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 focus:outline-none rounded-lg transition-colors ${scrolled ? 'text-navy bg-sage-light' : 'text-white bg-white/20 backdrop-blur-sm'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden absolute w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}`}>
        <div className="px-4 pt-4 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-4 py-3 rounded-xl text-base font-bold text-charcoal hover:text-navy hover:bg-sage-light transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-navy font-bold bg-gray-50 hover:bg-gray-100 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Phone size={18} />
              Contact Us
            </a>
            <a
              href="#admission"
              className="block w-full text-center bg-gradient-to-r from-gold to-yellow-400 text-navy font-bold px-6 py-3 rounded-xl transition-all shadow-md"
              onClick={() => setIsOpen(false)}
            >
              Enroll Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
