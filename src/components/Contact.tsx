import { MapPin, Phone, Mail, Facebook, Instagram, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-charcoal/80">
            We'd love to hear from you. Reach out for admissions, inquiries, or to schedule a tour.
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Contact Information */}
          <div className="mb-12 lg:mb-0">
            <div className="bg-cream rounded-3xl p-8 sm:p-10 shadow-sm border border-gray-100 h-full">
              <h3 className="text-2xl font-bold text-navy mb-8">Contact Information</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage-light text-sage-dark rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-1">Our Location</h4>
                    <p className="text-charcoal/70 leading-relaxed">
                      Aba-Oke Owo Agbara Junction,<br />
                      Golden Estate, Off Arapaja Odo-Ona Kekere,<br />
                      Ibadan, Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage-light text-sage-dark rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-1">Phone Numbers</h4>
                    <p className="text-charcoal/70">
                      <a href="tel:+2348149554843" className="hover:text-sage transition-colors">0814 955 4843</a><br />
                      <a href="tel:+2348072800391" className="hover:text-sage transition-colors">0807 280 0391</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage-light text-sage-dark rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-1">Email Address</h4>
                    <p className="text-charcoal/70">
                      <a href="mailto:rockofagesmontessori900@gmail.com" className="hover:text-sage transition-colors break-all">
                        rockofagesmontessori900@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <h4 className="text-lg font-bold text-charcoal mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-navy text-white rounded-full flex items-center justify-center hover:bg-sage transition-colors shadow-sm">
                    <Facebook size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-navy text-white rounded-full flex items-center justify-center hover:bg-sage transition-colors shadow-sm">
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-navy mb-8">Send Us a Message</h3>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sage focus:border-sage outline-none transition-all bg-gray-50 focus:bg-white"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sage focus:border-sage outline-none transition-all bg-gray-50 focus:bg-white"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sage focus:border-sage outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                
                <button
                  type="button"
                  className="w-full flex justify-center items-center gap-2 bg-navy hover:bg-navy-dark text-white font-bold px-8 py-4 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
