import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Mrs. Adebayo',
      role: 'Parent of a Nursery Pupil',
      content: 'Rock of Ages Montessori has been a blessing to our family. The teachers are incredibly patient and my son looks forward to school every day. His reading skills have improved tremendously.',
      image: 'https://picsum.photos/seed/parent1/150/150',
    },
    {
      name: 'Mr. & Mrs. Ojo',
      role: 'Parents of Primary 4 Student',
      content: 'We moved our daughter here two years ago and it was the best decision. The individualized attention she receives has boosted her confidence, and the environment is truly safe and caring.',
      image: 'https://picsum.photos/seed/parent2/150/150',
    },
    {
      name: 'Dr. Ibrahim',
      role: 'Parent of JSS 1 Student',
      content: 'The transition from primary to junior secondary was seamless. The school maintains high academic standards while ensuring the students develop strong moral values.',
      image: 'https://picsum.photos/seed/parent3/150/150',
    },
  ];

  return (
    <section className="py-20 bg-sage-light relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-10 left-10 text-sage opacity-20">
        <Quote size={120} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
            What Parents Say About Us
          </h2>
          <p className="text-lg text-charcoal/80">
            Hear from the families who trust us with their children's education and development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-sage/20 relative"
            >
              <div className="flex gap-1 mb-6 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-charcoal/80 italic mb-8 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-sage-light"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-navy">{testimonial.name}</h4>
                  <p className="text-sm text-charcoal/60">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
