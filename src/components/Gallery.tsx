import { ArrowRight } from 'lucide-react';

export default function Gallery() {
  const images = [
    {
      url: 'https://picsum.photos/seed/classroom-activity/800/600',
      alt: 'Classroom activities',
      title: 'Classroom Activities',
    },
    {
      url: 'https://picsum.photos/seed/children-learning/800/600',
      alt: 'Children learning',
      title: 'Interactive Learning',
    },
    {
      url: 'https://picsum.photos/seed/outdoor-play/800/600',
      alt: 'Outdoor play',
      title: 'Outdoor Play',
    },
    {
      url: 'https://picsum.photos/seed/school-events/800/600',
      alt: 'School events',
      title: 'School Events',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl mb-6 md:mb-0">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
              Life at Rock of Ages
            </h2>
            <p className="text-lg text-charcoal/80">
              A glimpse into our vibrant, engaging, and joyful learning environment.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center text-sage font-semibold hover:text-sage-dark transition-colors whitespace-nowrap"
          >
            View Full Gallery <ArrowRight size={16} className="ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden aspect-square sm:aspect-[4/3] lg:aspect-square shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-lg">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
