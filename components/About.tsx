import { CheckCircle, Users, MapPin } from 'lucide-react';
import CountUpNumber from './CountUpNumber';

export default function About() {
  const stats = [
    { number: 500, suffix: '+', label: 'Projects Completed', icon: CheckCircle },
    { number: 100, suffix: '%', label: 'Client Satisfaction', icon: Users },
    { number: 0, suffix: '', label: 'GTA Service Area', text: 'GTA', icon: MapPin },
  ];

  return (
    <section id="about" className="py-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm text-trust-600 font-semibold uppercase tracking-wide mb-2">
            Professional drywall installation
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Building Quality Walls Since Day One
          </h3>
          <div className="w-24 h-1 bg-trust-600 mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              At Anco Contracting Inc, we specialize in professional drywall installation, finishing, 
              and repair services for residential and commercial projects throughout the Greater Toronto Area.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Based in Woodbridge, Ontario, our team of skilled craftsmen brings years of experience 
              and attention to detail to every project. We take pride in delivering flawless finishes 
              that meet the highest industry standards.
            </p>
          </div>

          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-primary-200 to-primary-300 rounded-lg shadow-xl"></div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-primary-200"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-trust-600 rounded-full">
                    <Icon className="text-white" size={32} />
                  </div>
                </div>
                {stat.number > 0 ? (
                  <CountUpNumber end={stat.number} suffix={stat.suffix} />
                ) : (
                  <div className="text-4xl font-bold text-trust-600">{stat.text}</div>
                )}
                <div className="text-gray-700 font-medium mt-2">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

