import { CheckCircle, Target, Eye, Heart, Quote } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Intro & History */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center mb-24">
          <div className="mb-12 lg:mb-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage-light text-sage-dark font-semibold text-sm mb-6">
              About Our School
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-6">
              Welcome to Rock of Ages Montessori
            </h2>
            
            <div className="space-y-4 text-lg text-charcoal/80 mb-8 leading-relaxed">
              <p>
                <strong className="text-navy">Our History:</strong> Founded over a decade ago with a deep passion for early childhood development, Rock of Ages Montessori School has grown into a premier educational institution in Ibadan. We started with a simple goal: to provide reliable and dependable child care services in an all-inclusive, safe, and caring environment.
              </p>
              <p>
                Today, we provide quality Montessori education from Creche through Junior Secondary School (JSS 2), fostering independence, creativity, and academic excellence in every child that walks through our doors.
              </p>
            </div>
            
            <ul className="space-y-4">
              {[
                'Montessori-trained teachers',
                'Safe and caring environment',
                'Individualized learning plans',
                'Strong sense of community'
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-sage mt-1 flex-shrink-0" size={20} />
                  <span className="text-charcoal font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-sage-light rounded-3xl transform rotate-3"></div>
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80"
              alt="Rock of Ages Montessori School Building"
              className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="text-4xl font-bold text-gold mb-1">10+</div>
              <div className="text-sm font-medium text-charcoal">Years of Excellence</div>
            </div>
          </div>
        </div>

        {/* Middle Section: Vision, Mission, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {/* Vision */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Eye size={28} />
            </div>
            <h3 className="text-2xl font-bold text-navy mb-4">Our Vision</h3>
            <p className="text-charcoal/80 leading-relaxed">
              To be a leading educational institution that nurtures globally competitive, morally upright, and innovative future leaders who will make a positive impact on society.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
              <Target size={28} />
            </div>
            <h3 className="text-2xl font-bold text-navy mb-4">Our Mission</h3>
            <p className="text-charcoal/80 leading-relaxed">
              To provide a safe, inclusive, and stimulating learning environment where every child is empowered to discover their full potential through the Montessori method and a robust curriculum.
            </p>
          </div>

          {/* Core Values */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-6">
              <Heart size={28} />
            </div>
            <h3 className="text-2xl font-bold text-navy mb-4">Core Values</h3>
            <ul className="space-y-4 text-charcoal/80">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 flex-shrink-0"></div> 
                <span><strong className="text-navy">Integrity:</strong> Doing the right thing always.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 flex-shrink-0"></div> 
                <span><strong className="text-navy">Excellence:</strong> Striving for the best in all we do.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 flex-shrink-0"></div> 
                <span><strong className="text-navy">Godliness:</strong> Upholding strong moral and spiritual principles.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Proprietor's Message */}
        <div className="mt-32 relative">
          {/* Decorative background element for desktop */}
          <div className="absolute top-0 right-0 w-[80%] h-full bg-white rounded-3xl shadow-sm border border-gray-100 hidden lg:block"></div>

          <div className="relative lg:grid lg:grid-cols-12 gap-12 items-center">
            {/* Image Column */}
            <div className="lg:col-span-5 relative z-10 mb-16 lg:mb-0">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" 
                  alt="Proprietor / Head Teacher" 
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent"></div>
              </div>
              
              {/* Floating Quote Badge */}
              <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-navy text-white p-6 rounded-2xl shadow-xl border-4 border-cream max-w-[240px]">
                <Quote size={28} className="text-gold mb-3" />
                <p className="font-heading font-bold text-lg leading-snug">
                  A commitment to excellence & growth.
                </p>
              </div>
            </div>
            
            {/* Text Column */}
            <div className="lg:col-span-7 lg:py-16 lg:pr-16 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-light/30 text-yellow-800 font-semibold text-sm mb-8">
                Proprietor's Welcome
              </div>
              
              <h3 className="text-3xl sm:text-4xl font-bold text-navy mb-8 leading-tight">
                Nurturing every child's <br className="hidden sm:block" /> unique potential.
              </h3>
              
              <div className="space-y-6 text-charcoal/80 leading-relaxed text-lg">
                <p>
                  Welcome to Rock of Ages Montessori School. It is my absolute pleasure to introduce you to our vibrant learning community. Our commitment is to provide a nurturing environment where your child can thrive academically, socially, and spiritually.
                </p>
                <p>
                  We believe that every child is unique and endowed with special gifts. Our dedicated team of educators is here to guide them on their journey to excellence, ensuring they build a strong foundation for lifelong success.
                </p>
                <p>
                  Thank you for considering us as partners in your child's future. We look forward to welcoming your family into ours.
                </p>
              </div>
              
              <div className="mt-12 pt-8 border-t border-gray-200 flex items-center gap-5">
                <div className="w-16 h-16 rounded-full bg-sage-light flex items-center justify-center text-sage-dark font-heading font-bold text-2xl shadow-inner">
                  AO
                </div>
                <div>
                  <h4 className="text-navy font-bold text-xl">Mrs. Adeola O.</h4>
                  <p className="text-charcoal/60 font-medium">Founder & Head Teacher</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
