import { MapPin, Phone, Mail, Facebook, Instagram, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-white pt-20 pb-10 border-t border-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-navy font-bold text-2xl shadow-lg">
                R
              </div>
              <span className="font-heading font-bold text-2xl text-white">
                Rock of Ages
              </span>
            </a>
            <p className="text-gray-300 leading-relaxed mb-6">
              Experience reliable and dependable child care services in an all-inclusive, safe and caring environment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About Us', href: '#about' },
                { name: 'Our Classes', href: '#classes' },
                { name: 'Admission', href: '#admission' },
                { name: 'News & Events', href: '#events' },
                { name: 'Contact Us', href: '#contact' }
              ].map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-white hover:underline underline-offset-4 transition-all">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Classes */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-gold">Our Classes</h4>
            <ul className="space-y-4">
              {['Creche (0-2 years)', 'Kindergarten (3-5 years)', 'Nursery (4-5 years)', 'Basic/Primary (6-11 years)', 'Junior Secondary (JSS 1-2)'].map((cls, index) => (
                <li key={index} className="text-gray-300">
                  {cls}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-gold">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin size={20} className="text-sage flex-shrink-0 mt-1" />
                <span>Aba-Oke Owo Agbara Junction, Golden Estate, Off Arapaja Odo-Ona Kekere, Ibadan</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone size={20} className="text-sage flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+2348149554843" className="hover:text-white transition-colors">0814 955 4843</a>
                  <a href="tel:+2348072800391" className="hover:text-white transition-colors">0807 280 0391</a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail size={20} className="text-sage flex-shrink-0" />
                <a href="mailto:rockofagesmontessori900@gmail.com" className="hover:text-white transition-colors break-all">
                  rockofagesmontessori900@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} Rock of Ages Montessori School. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-1">
            Built with <Heart size={14} className="text-rose-500" /> for the future leaders
          </p>
        </div>
      </div>
    </footer>
  );
}
