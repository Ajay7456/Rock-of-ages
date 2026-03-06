import { FileText, Calendar, CheckCircle, ArrowRight } from 'lucide-react';

export default function Admission() {
  const steps = [
    {
      title: 'Submit Application',
      icon: <FileText size={24} />,
      description: 'Fill out our online admission form or visit the school to pick up a physical copy.',
    },
    {
      title: 'Schedule Assessment',
      icon: <Calendar size={24} />,
      description: 'We will arrange a brief, friendly assessment to understand your child\'s needs.',
    },
    {
      title: 'Enrollment Confirmation',
      icon: <CheckCircle size={24} />,
      description: 'Complete the registration process and welcome to the Rock of Ages family!',
    },
  ];

  return (
    <section id="admission" className="py-20 bg-navy relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-navy-dark opacity-50 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-gold/10 blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 mb-12 lg:mb-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 text-gold-light mb-6">
              <span className="font-semibold text-sm">Admission in Progress – 2025/2026 Session</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Join Our Learning Community
            </h2>
            
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="text-4xl">🎁</div>
                <div>
                  <h3 className="text-xl font-bold text-gold mb-2">Special Promotion!</h3>
                  <p className="text-gray-200">
                    Get a <strong className="text-white">FREE School Uniform</strong> for the first 20 pupils enrolled for the upcoming session.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex justify-center items-center gap-2 bg-gold hover:bg-yellow-500 text-navy font-bold px-8 py-4 rounded-full transition-all shadow-lg"
              >
                Apply Now
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl">
              <h3 className="text-2xl font-bold text-navy mb-8 text-center">Simple 3-Step Process</h3>
              
              <div className="space-y-8">
                {steps.map((step, index) => (
                  <div key={index} className="flex relative">
                    {/* Connecting line */}
                    {index !== steps.length - 1 && (
                      <div className="absolute left-6 top-14 bottom-[-2rem] w-0.5 bg-gray-100"></div>
                    )}
                    
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-sage-light text-sage-dark flex items-center justify-center border-4 border-white shadow-sm relative z-10">
                      {step.icon}
                    </div>
                    
                    <div className="ml-6 pt-2">
                      <h4 className="text-xl font-bold text-charcoal mb-2">{step.title}</h4>
                      <p className="text-charcoal/70">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
