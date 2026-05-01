import { Shield, Clock, Award, ThumbsUp, Users, Wrench, CheckCircle } from 'lucide-react';
import Image from 'next/image';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Fully licensed with comprehensive WSIB and liability coverage for your complete peace of mind.',
    },
    {
      icon: Clock,
      title: 'On-Time, Every Time',
      description: 'We respect your schedule. Projects are completed on time without ever compromising quality.',
    },
    {
      icon: Award,
      title: 'Expert Craftsmanship',
      description: 'Decades of combined experience delivering flawless Level 5 finishes that exceed standards.',
    },
    {
      icon: ThumbsUp,
      title: 'Premium Materials',
      description: 'We use only top-grade drywall materials and compounds from trusted, reputable suppliers.',
    },
    {
      icon: Users,
      title: 'Family-Owned & Operated',
      description: 'As a family business, we treat every project like our own home. Your satisfaction is personal.',
    },
    {
      icon: Wrench,
      title: 'Complete Solutions',
      description: 'From installation to finishing, texturing to repairs — we handle every aspect of your project.',
    },
  ];

  return (
    <section className="py-24 bg-primary-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left – Image column */}
          <div className="relative order-last lg:order-first">
            <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80"
                alt="Expert drywall workmanship"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-trust-600 rounded-xl p-6 shadow-2xl max-w-[220px]">
              <div className="flex items-center gap-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-white/90 text-sm font-medium leading-snug">
                &quot;Exceptional quality and professionalism from start to finish.&quot;
              </p>
              <p className="text-trust-200 text-xs mt-2 font-semibold">— Satisfied Client, Vaughan</p>
            </div>

            {/* Decorative border */}
            <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-trust-600/30 rounded-2xl -z-10" />
          </div>

          {/* Right – Content */}
          <div>
            <p className="text-trust-400 text-sm font-bold uppercase tracking-widest mb-3">
              Why Choose Us
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Why Our Clients <br />
              <span className="text-trust-400">Choose Anco</span>
            </h2>
            <p className="text-primary-300 text-lg leading-relaxed mb-10">
              We don&apos;t just install drywall — we build lasting relationships through
              exceptional work and genuine care for every client we serve.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <div
                    key={index}
                    className="group flex gap-4 p-5 rounded-xl border border-primary-800 hover:border-trust-600/50 hover:bg-primary-900/50 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-trust-600/15 group-hover:bg-trust-600/25 rounded-lg flex items-center justify-center transition-colors">
                      <Icon className="text-trust-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white mb-1">{reason.title}</h3>
                      <p className="text-primary-400 text-sm leading-relaxed">{reason.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex items-center gap-4">
              <a
                href="#hero"
                className="inline-flex items-center gap-2 bg-trust-600 hover:bg-trust-500 text-white px-7 py-3.5 rounded-lg font-bold transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Get a Free Quote
              </a>
              <div className="flex items-center gap-2 text-primary-300 text-sm">
                <CheckCircle size={16} className="text-trust-400" />
                No obligation, ever
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
