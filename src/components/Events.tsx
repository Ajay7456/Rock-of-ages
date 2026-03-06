import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';

export default function Events() {
  return (
    <section id="events" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
            Upcoming Events & News
          </h2>
          <p className="text-lg text-charcoal/80">
            Stay updated with the latest happenings at Rock of Ages Montessori School.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Featured Event */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow flex flex-col md:flex-row">
            <div className="md:w-2/5 relative">
              <img
                src="https://picsum.photos/seed/summer-camp/600/400"
                alt="Summer Coaching Program"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-gold text-navy font-bold px-3 py-1 rounded-full text-sm">
                Past Event
              </div>
            </div>
            <div className="p-8 md:w-3/5 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-navy mb-4">Summer Coaching Program</h3>
              <p className="text-charcoal/70 mb-6 line-clamp-3">
                Keep your children engaged and learning during the holiday break with our comprehensive summer coaching program. Featuring academic review, arts, crafts, and fun activities.
              </p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-charcoal/80">
                  <Calendar size={18} className="text-sage mr-3" />
                  <span>Contact us for 2026 dates</span>
                </div>
                <div className="flex items-center text-charcoal/80">
                  <Clock size={18} className="text-sage mr-3" />
                  <span>Monday to Thursday, 9:00am – 1:00pm</span>
                </div>
                <div className="flex items-center text-charcoal/80">
                  <MapPin size={18} className="text-sage mr-3" />
                  <span>School Premises</span>
                </div>
              </div>
              
              <a
                href="#contact"
                className="inline-flex items-center text-navy font-semibold hover:text-sage transition-colors"
              >
                Inquire About Next Session <ArrowRight size={16} className="ml-2" />
              </a>
            </div>
          </div>

          {/* Smaller News Item */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-sm font-medium rounded-full mb-4">
                Announcement
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Admission for 2025/2026 Session</h3>
              <p className="text-charcoal/70 mb-6">
                We are currently accepting applications for the new academic year. Secure your child's spot today and take advantage of our early enrollment offers.
              </p>
            </div>
            <a
              href="#admission"
              className="inline-flex items-center text-sage font-semibold hover:text-sage-dark transition-colors"
            >
              Read More <ArrowRight size={16} className="ml-2" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
