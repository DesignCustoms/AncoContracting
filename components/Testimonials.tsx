import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Michael Roberts',
      role: 'Homeowner',
      location: 'Vaughan, ON',
      initials: 'MR',
      text: 'Anco Contracting did an exceptional job on our home renovation. The quality of their drywall installation and finishing is outstanding. The team was professional, clean, and respectful of our home throughout the entire process.',
      rating: 5,
    },
    {
      name: 'Sarah Lee',
      role: 'Project Manager',
      location: 'Toronto, ON',
      initials: 'SL',
      text: "We've worked with Anco on multiple commercial projects across the GTA. They consistently deliver on time and exceed our expectations. Their attention to detail and workmanship is truly remarkable — a contractor we fully trust.",
      rating: 5,
    },
    {
      name: 'John Peterson',
      role: 'Homeowner',
      location: 'Richmond Hill, ON',
      initials: 'JP',
      text: 'From the initial quote to the final walk-through, the team was professional, courteous, and efficient. Our basement looks absolutely amazing thanks to their expert craftsmanship. Would recommend without hesitation.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-trust-600 text-sm font-bold uppercase tracking-widest mb-3">
            Client Reviews
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Real words from real clients — the foundation of our reputation
          </p>
          <div className="w-20 h-1 bg-trust-600 mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-primary-50 border border-primary-200 hover:border-trust-300 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Quote mark */}
              <div className="text-trust-200 text-7xl font-serif leading-none mb-4 select-none group-hover:text-trust-300 transition-colors">
                &ldquo;
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-gray-700 leading-relaxed text-base mb-8 italic">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-primary-200">
                <div className="w-12 h-12 bg-trust-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role} · {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Review CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://www.google.com/search?q=anco+contracting+woodbridge"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white border-2 border-primary-200 hover:border-trust-400 text-gray-700 hover:text-trust-600 px-8 py-4 rounded-xl font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Read Our Google Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
