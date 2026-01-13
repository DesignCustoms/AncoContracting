import { Hammer, Paintbrush, Sparkles, Wrench, Building2, Home } from 'lucide-react';

export default function Services() {
  const services = [
    {
      number: '01',
      icon: Hammer,
      title: 'Drywall Installation',
      description: 'Expert installation of drywall panels for new construction and renovation projects. We ensure proper fit, alignment, and secure fastening for lasting results.',
    },
    {
      number: '02',
      icon: Paintbrush,
      title: 'Taping & Finishing',
      description: 'Seamless joint taping and professional finishing to create smooth, paint-ready surfaces. Available in all finish levels from Level 1 to Level 5.',
    },
    {
      number: '03',
      icon: Sparkles,
      title: 'Texture Application',
      description: 'Custom texture applications including knockdown, orange peel, popcorn, and smooth finishes to match your design preferences.',
    },
    {
      number: '04',
      icon: Wrench,
      title: 'Drywall Repairs',
      description: 'Professional repairs for holes, cracks, water damage, and other drywall issues. We restore your walls to their original condition.',
    },
    {
      number: '05',
      icon: Building2,
      title: 'Commercial Projects',
      description: 'Large-scale drywall solutions for commercial buildings, offices, and retail spaces. We work efficiently to meet tight deadlines.',
    },
    {
      number: '06',
      icon: Home,
      title: 'Residential Services',
      description: 'Complete drywall services for homes, basements, additions, and renovations. Quality craftsmanship for every room in your house.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive drywall solutions for every project, from new construction to renovations
          </p>
          <div className="w-24 h-1 bg-trust-600 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-primary-200"
              >
                <div className="absolute top-6 right-6 text-6xl font-bold text-primary-200 group-hover:text-primary-300 transition-colors">
                  {service.number}
                </div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-trust-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-white" size={32} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-700 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

