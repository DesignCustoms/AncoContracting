import { Shield, Clock, Award, ThumbsUp, Users, Wrench } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Fully licensed contractors with comprehensive WSIB and liability coverage for your peace of mind.',
    },
    {
      icon: Clock,
      title: 'On-Time Completion',
      description: 'We respect your schedule. Our team completes projects on time, every time, without compromising quality.',
    },
    {
      icon: Award,
      title: 'Expert Craftsmanship',
      description: 'Decades of combined experience delivering flawless Level 5 finishes that exceed industry standards.',
    },
    {
      icon: ThumbsUp,
      title: 'Quality Materials',
      description: 'We use only premium drywall materials and compounds from trusted suppliers for lasting results.',
    },
    {
      icon: Users,
      title: 'Family-Owned Business',
      description: 'As a family-owned company, we treat every project like it\'s our own home. Your satisfaction is personal to us.',
    },
    {
      icon: Wrench,
      title: 'Complete Solutions',
      description: 'From installation to finishing, texturing to repairs - we handle every aspect of your drywall needs.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose Our Team?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the difference that professional expertise and genuine care make in every project
          </p>
          <div className="w-24 h-1 bg-trust-600 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-primary-50 rounded-xl border border-primary-200 hover:border-trust-400 hover:shadow-xl transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-trust-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-white" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-700 leading-relaxed">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

