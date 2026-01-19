import { Phone, ClipboardCheck, Hammer, Sparkles, CheckCircle } from 'lucide-react';

export default function OurProcess() {
  const steps = [
    {
      number: '01',
      icon: Phone,
      title: 'Free Consultation',
      description: 'Contact our team for a no-obligation consultation. We\'ll discuss your project needs and schedule a site visit.',
    },
    {
      number: '02',
      icon: ClipboardCheck,
      title: 'Detailed Assessment',
      description: 'Our experts assess your space, take measurements, and provide a transparent, detailed quote with no hidden fees.',
    },
    {
      number: '03',
      icon: Hammer,
      title: 'Professional Installation',
      description: 'Our skilled craftsmen install your drywall with precision, ensuring proper alignment, secure fastening, and clean work.',
    },
    {
      number: '04',
      icon: Sparkles,
      title: 'Expert Finishing',
      description: 'We apply multiple coats of compound, sand to perfection, and create the smooth finish level you need.',
    },
    {
      number: '05',
      icon: CheckCircle,
      title: 'Final Walkthrough',
      description: 'We conduct a thorough inspection with you, ensuring every detail meets your expectations before we call it complete.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Proven Process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From first contact to final walkthrough, we make your drywall project smooth and stress-free
          </p>
          <div className="w-24 h-1 bg-trust-600 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connecting line (hidden on mobile, shown on desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-primary-300 z-0" 
                    style={{ transform: 'translateX(-50%)' }}
                  />
                )}
                
                <div className="relative z-10 text-center">
                  {/* Step number circle */}
                  <div className="mb-4 flex justify-center">
                    <div className="w-24 h-24 bg-trust-600 rounded-full flex items-center justify-center shadow-lg relative">
                      <Icon className="text-white absolute" size={32} />
                      <span className="text-xs font-bold text-white absolute bottom-1 right-1 bg-trust-800 rounded-full w-6 h-6 flex items-center justify-center">
                        {step.number}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-block bg-trust-600 hover:bg-trust-700 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Start Your Project Today
          </a>
        </div>
      </div>
    </section>
  );
}

