import { ArrowRight, Calendar, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden">
      {/* Dynamic Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=2000&q=80"
          alt="Children learning in a modern Montessori classroom"
          className="w-full h-full object-cover object-center animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        {/* Sophisticated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/80 to-navy/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-16 lg:mt-0">
        <div className="max-w-3xl">
          {/* Promo Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gold-light mb-8 shadow-xl transform transition-transform hover:scale-105">
            <Sparkles size={18} className="text-gold animate-pulse" />
            <span className="font-semibold text-sm sm:text-base tracking-wide">
              Free Uniform for First 20 Pupils!
            </span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight">
            Nurturing <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">Future Leaders</span><br /> in Ibadan
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-gray-200 mb-10 font-light max-w-2xl leading-relaxed border-l-4 border-gold pl-4">
            Creche • Kindergarten • Nursery • Basic (Primary & JSS)
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5">
            <a
              href="#admission"
              className="group relative inline-flex justify-center items-center gap-3 bg-gradient-to-r from-gold to-yellow-400 text-navy font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(229,193,88,0.4)] hover:shadow-[0_0_30px_rgba(229,193,88,0.6)] hover:-translate-y-1 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Enroll Today
                <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
            </a>
            
            <a
              href="#contact"
              className="group inline-flex justify-center items-center gap-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 backdrop-blur-md hover:-translate-y-1"
            >
              <Calendar size={20} className="text-gold-light group-hover:scale-110 transition-transform" />
              Schedule a Tour
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave/Shape */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream to-transparent z-10"></div>
    </section>
  );
}
