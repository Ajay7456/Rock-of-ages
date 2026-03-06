import { Baby, Users, BookOpen, Pencil, GraduationCap, ArrowRight } from 'lucide-react';

export default function Classes() {
  const classes = [
    {
      title: 'Creche',
      age: '0-2 years',
      icon: <Baby size={32} />,
      description: 'A nurturing and safe environment for your little ones to explore and grow.',
      color: 'bg-rose-50 text-rose-600 border-rose-100',
    },
    {
      title: 'Kindergarten',
      age: '3-5 years',
      icon: <Users size={32} />,
      description: 'Play-based learning focusing on social skills and early cognitive development.',
      color: 'bg-amber-50 text-amber-600 border-amber-100',
    },
    {
      title: 'Nursery',
      age: '4-5 years',
      icon: <BookOpen size={32} />,
      description: 'Foundational literacy and numeracy skills in a structured Montessori setting.',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      title: 'Basic / Primary',
      age: '6-11 years',
      icon: <Pencil size={32} />,
      description: 'Comprehensive academic curriculum fostering critical thinking and creativity.',
      color: 'bg-blue-50 text-blue-600 border-blue-100',
    },
    {
      title: 'Junior Secondary',
      age: 'JSS 1-2',
      icon: <GraduationCap size={32} />,
      description: 'Preparing students for higher education with advanced subjects and leadership skills.',
      color: 'bg-purple-50 text-purple-600 border-purple-100',
    },
  ];

  return (
    <section id="classes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
            Classes We Offer
          </h2>
          <p className="text-lg text-charcoal/80">
            From early childhood to junior secondary, we provide a continuous path of excellence tailored to every stage of development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((cls, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border ${cls.color}`}>
                {cls.icon}
              </div>
              <h3 className="text-2xl font-bold text-navy mb-2">{cls.title}</h3>
              <div className="inline-block px-3 py-1 bg-gray-100 text-charcoal text-sm font-medium rounded-full mb-4">
                {cls.age}
              </div>
              <p className="text-charcoal/70 mb-6 line-clamp-3">
                {cls.description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center text-sage font-semibold group-hover:text-sage-dark transition-colors"
              >
                Learn More
                <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
