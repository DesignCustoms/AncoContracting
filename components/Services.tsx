import { Hammer, Paintbrush, Sparkles, Wrench, Building2, Home, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      number: '01',
      icon: Hammer,
      title: 'Drywall Installation',
      description:
        'Expert installation of drywall panels for new construction and renovation projects. We ensure proper fit, alignment, and secure fastening for lasting results.',
    },
    {
      number: '02',
      icon: Paintbrush,
      title: 'Taping & Finishing',
      description:
        'Seamless joint taping and professional finishing to create smooth, paint-ready surfaces. Available in all finish levels from Level 1 to Level 5.',
    },
    {
      number: '03',
      icon: Sparkles,
      title: 'Texture Application',
      description:
        'Custom texture applications including knockdown, orange peel, popcorn, and smooth finishes to match your exact design preferences.',
    },
    {
      number: '04',
      icon: Wrench,
      title: 'Drywall Repairs',
      description:
        'Professional repairs for holes, cracks, water damage, and other drywall issues. We restore your walls to their original flawless condition.',
    },
    {
      number: '05',
      icon: Building2,
      title: 'Commercial Projects',
      description:
        'Large-scale drywall solutions for commercial buildings, offices, and retail spaces. We work efficiently to meet even the tightest deadlines.',
    },
    {
      number: '06',
      icon: Home,
      title: 'Residential Services',
      description:
        'Complete drywall services for homes, basements, additions, and renovations. Quality craftsmanship for every room in your house.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-trust-600 text-sm font-bold uppercase tracking-widest mb-3">
              What We Do
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Comprehensive Drywall <br className="hidden md:block" />
              <span className="text-trust-600">Solutions</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-sm text-base leading-relaxed">
            From new construction to renovations — every project handled with
            precision and care.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-primary-50 border border-primary-200 rounded-xl p-8 hover:border-trust-400 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* Top accent border */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary-200 group-hover:bg-trust-600 transition-colors duration-300" />

                {/* Number watermark */}
                <div className="absolute top-4 right-6 text-7xl font-black text-primary-200/60 group-hover:text-trust-100/80 transition-colors leading-none select-none">
                  {service.number}
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-white border-2 border-primary-200 group-hover:border-trust-300 group-hover:bg-trust-50 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 shadow-sm">
                    <Icon className="text-trust-600" size={26} />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed text-sm mb-6">
                    {service.description}
                  </p>

                  <a
                    href="#hero"
                    className="inline-flex items-center gap-1.5 text-trust-600 font-semibold text-sm group-hover:gap-2.5 transition-all duration-200"
                  >
                    Get a Quote
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-primary-50 border border-primary-200 rounded-2xl p-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Not sure what you need?
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Our team will assess your project and recommend the best approach — free of charge.
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-2 bg-trust-600 hover:bg-trust-700 text-white px-8 py-4 rounded-lg font-bold text-base transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Book a Free Consultation
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
