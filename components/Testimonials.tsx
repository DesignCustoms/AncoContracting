import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Michael Roberts',
      role: 'Homeowner, Vaughan',
      initials: 'MR',
      text: 'Anco Contracting did an exceptional job on our home renovation. The quality of their drywall installation and finishing is outstanding. Highly professional team!',
    },
    {
      name: 'Sarah Lee',
      role: 'Project Manager, Toronto',
      initials: 'SL',
      text: "We've worked with Anco on multiple commercial projects. They always deliver on time and exceed our expectations. Their attention to detail is remarkable.",
    },
    {
      name: 'John Peterson',
      role: 'Homeowner, Richmond Hill',
      initials: 'JP',
      text: 'From start to finish, the team was professional, courteous, and efficient. Our basement looks amazing thanks to their expert craftsmanship.',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-600">
            What our clients say about working with us
          </p>
          <div className="w-24 h-1 bg-trust-600 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-primary-200"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="fill-yellow-400 text-yellow-400" size={20} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                &quot;{testimonial.text}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-trust-600 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

