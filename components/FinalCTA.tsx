import { Phone, ArrowRight, CheckCircle, MapPin, Clock } from 'lucide-react';
import Image from 'next/image';

export default function FinalCTA() {
  const features = [
    { icon: CheckCircle, text: 'Free On-Site Estimates' },
    { icon: CheckCircle, text: 'Licensed & Fully Insured' },
    { icon: CheckCircle, text: 'Satisfaction Guaranteed' },
    { icon: MapPin, text: 'All GTA Regions Served' },
    { icon: Clock, text: 'On-Time Project Completion' },
    { icon: CheckCircle, text: 'All Drywall Finish Levels' },
  ];

  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
          alt="Professional Drywall Services"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/97 via-primary-900/95 to-trust-950/96" />
      </div>

      {/* Decorative border */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-trust-600" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top label */}
        <div className="text-center mb-12">
          <p className="text-trust-400 text-sm font-bold uppercase tracking-widest mb-4">
            Ready to Get Started?
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Transform Your Space <br className="hidden md:block" />
            <span className="text-trust-400">With Anco Contracting</span>
          </h2>
          <p className="text-xl text-primary-300 max-w-2xl mx-auto">
            Let our expert team bring your vision to life with professional drywall services
            you can count on — from first quote to final finish.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-14">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex items-center gap-2.5 text-white">
                <Icon size={18} className="text-trust-400 flex-shrink-0" />
                <span className="text-sm font-semibold">{feature.text}</span>
              </div>
            );
          })}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-12">
          <a
            href="#hero"
            className="inline-flex items-center gap-3 bg-trust-600 hover:bg-trust-500 text-white px-10 py-5 rounded-xl font-bold text-lg transition-all duration-200 shadow-2xl hover:shadow-trust-900/50 hover:shadow-xl"
          >
            Get Your Free Quote
            <ArrowRight size={22} />
          </a>
          <a
            href="tel:905-652-2353"
            className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/25 hover:border-white/50 px-10 py-5 rounded-xl font-bold text-lg transition-all duration-200"
          >
            <Phone size={22} />
            905-652-2353
          </a>
        </div>

        <p className="text-center text-primary-400 text-sm">
          Serving Woodbridge · Vaughan · Toronto · Richmond Hill · Markham · Mississauga · Brampton &amp; beyond
        </p>
      </div>

      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-trust-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
