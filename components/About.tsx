import { CheckCircle, Users, MapPin, Award } from 'lucide-react';
import CountUpNumber from './CountUpNumber';
import Image from 'next/image';

export default function About() {
  const stats = [
    { number: 500, suffix: '+', label: 'Projects Completed', icon: CheckCircle },
    { number: 100, suffix: '%', label: 'Client Satisfaction', icon: Users },
    { number: 25, suffix: '+', label: 'Years Experience', icon: Award },
    { number: 50, suffix: '+', label: 'GTA Communities', icon: MapPin },
  ];

  const highlights = [
    'Residential, commercial, and industrial expertise',
    'All drywall finish levels — Level 1 through Level 5',
    'WSIB & fully insured for your protection',
    'Locally owned and operated in Woodbridge, ON',
  ];

  return (
    <section id="about" className="py-24 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <div>
            <p className="text-trust-600 text-sm font-bold uppercase tracking-widest mb-3">
              Who We Are
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Building Quality Walls <br className="hidden md:block" />
              <span className="text-trust-600">Since Day One</span>
            </h2>
          </div>
          <div className="w-24 h-1 bg-trust-600 md:mb-3 flex-shrink-0" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left – Image */}
          <div className="relative">
            <div className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=900&q=80"
                alt="Anco Contracting team at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-trust-600 text-white rounded-xl p-5 shadow-xl">
              <div className="text-3xl font-bold">25+</div>
              <div className="text-trust-200 text-sm font-semibold">Years of Excellence</div>
            </div>
          </div>

          {/* Right – Content */}
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              At Anco Contracting Inc, we specialize in professional drywall installation,
              finishing, and repair services for residential and commercial projects throughout
              the Greater Toronto Area.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Based in Woodbridge, Ontario, our team of skilled craftsmen brings decades of
              combined experience and unwavering attention to detail to every project. We take
              pride in delivering flawless finishes that meet and exceed the highest industry
              standards — on time, every time.
            </p>

            <div className="space-y-3 mb-10">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-trust-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-trust-600 hover:bg-trust-700 text-white px-7 py-3.5 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Explore Our Services
            </a>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white text-center p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-primary-200 group hover:-translate-y-1"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-trust-50 rounded-full group-hover:bg-trust-100 transition-colors">
                    <Icon className="text-trust-600" size={28} />
                  </div>
                </div>
                <CountUpNumber
                  end={stat.number}
                  suffix={stat.suffix}
                  className="text-3xl font-bold text-trust-600"
                />
                <div className="text-gray-600 font-medium mt-2 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
