'use client';

import { Phone, ArrowRight, CheckCircle } from 'lucide-react';
import Image from 'next/image';

export default function FinalCTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image 
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
          alt="Professional Drywall Services"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/95 via-trust-800/95 to-primary-900/95"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Ready to Transform Your Space?
        </h2>
        
        <p className="text-xl md:text-2xl text-primary-100 mb-12 max-w-3xl mx-auto">
          Let our expert team bring your vision to life with professional drywall services you can trust
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          {[
            'Free Quotes & Consultations',
            'Licensed & Insured Professionals',
            'Satisfaction Guaranteed',
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-center gap-2 text-white">
              <CheckCircle className="text-trust-400 flex-shrink-0" size={24} />
              <span className="text-lg font-semibold">{item}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href="#hero"
            className="bg-trust-600 hover:bg-trust-700 text-white px-10 py-5 rounded-lg font-bold text-xl transition-all duration-300 flex items-center gap-3 shadow-2xl hover:shadow-3xl hover:scale-105"
          >
            Get Your Free Quote
            <ArrowRight size={24} />
          </a>
          
          <a
            href="tel:905-652-2353"
            className="bg-white hover:bg-gray-100 text-gray-900 px-10 py-5 rounded-lg font-bold text-xl transition-all duration-300 flex items-center gap-3 shadow-2xl hover:shadow-3xl hover:scale-105"
          >
            <Phone size={24} />
            905-652-2353
          </a>
        </div>

        <p className="text-primary-200 mt-8 text-lg">
          Serving Woodbridge, Vaughan, Toronto, and the entire Greater Toronto Area
        </p>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-trust-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl"></div>
    </section>
  );
}
