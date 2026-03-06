import { Shield, Users, Book, Sun, Activity, CheckCircle } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      title: 'Montessori-Trained Teachers',
      icon: <Users size={24} />,
      description: 'Our educators are highly qualified and passionate about child development.',
    },
    {
      title: 'Safe & Caring Environment',
      icon: <Shield size={24} />,
      description: 'We prioritize the physical and emotional safety of every child.',
    },
    {
      title: 'Individualized Learning',
      icon: <Book size={24} />,
      description: 'Tailored educational plans that respect each child\'s unique pace and style.',
    },
    {
      title: 'Strong Community',
      icon: <CheckCircle size={24} />,
      description: 'A collaborative partnership between parents, teachers, and students.',
    },
    {
      title: 'Summer Coaching',
      icon: <Sun size={24} />,
      description: 'Engaging holiday programs to keep minds active year-round.',
    },
    {
      title: 'Extracurricular Activities',
      icon: <Activity size={24} />,
      description: 'Diverse programs including sports, arts, and clubs for holistic growth.',
    },
  ];

  return (
    <section className="py-20 bg-sage-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-charcoal/80">
            We go beyond traditional education to provide a foundation for lifelong learning and success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-sage/20"
            >
              <div className="w-12 h-12 bg-sage/10 text-sage-dark rounded-xl flex items-center justify-center mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{benefit.title}</h3>
              <p className="text-charcoal/70 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
