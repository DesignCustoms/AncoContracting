'use client';

import { useState } from 'react';
import { ArrowRight, Send, Phone, MapPin, CheckCircle, Star } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We'll get back to you within 24 hours.");
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
          alt="Professional Drywall Installation"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/97 via-primary-900/92 to-primary-900/70" />
      </div>

      {/* Decorative accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-trust-600" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left – Content */}
          <div className="text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-trust-600/20 border border-trust-500/40 text-trust-300 text-sm font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
              <Star size={14} className="fill-trust-400 text-trust-400" />
              GTA&apos;s Trusted Drywall Experts
            </div>

            {/* Logo */}
            <div className="mb-6">
              <Image
                src="/logo.png"
                alt="Anco Contracting Inc Logo"
                width={160}
                height={80}
                className="object-contain"
                style={{ filter: 'brightness(1.4) contrast(1.2)' }}
              />
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.05] tracking-tight">
              Expert Drywall{' '}
              <span className="text-trust-400">Solutions</span>{' '}
              <br className="hidden md:block" />
              Across the GTA
            </h1>

            <p className="text-lg md:text-xl text-primary-200 mb-10 leading-relaxed max-w-lg">
              Professional installation, finishing, and repair services for residential
              and commercial projects — done right, on time, every time.
            </p>

            {/* Key trust points */}
            <div className="space-y-3 mb-10">
              {[
                'Licensed, Insured & WSIB Compliant',
                'All Finish Levels — Level 1 through Level 5',
                'Free On-Site Estimates',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-trust-400 flex-shrink-0" />
                  <span className="text-primary-100 font-medium">{point}</span>
                </div>
              ))}
            </div>

            {/* Contact info row */}
            <div className="flex flex-wrap gap-6 mb-10">
              <a href="tel:905-652-2353" className="flex items-center gap-3 group">
                <div className="p-2.5 bg-trust-600 rounded-lg group-hover:bg-trust-500 transition-colors">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-primary-300 uppercase tracking-wide">Call Anytime</p>
                  <p className="text-lg font-bold group-hover:text-trust-300 transition-colors">905-652-2353</p>
                </div>
              </a>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary-700 rounded-lg">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-primary-300 uppercase tracking-wide">Based In</p>
                  <p className="text-lg font-bold">Woodbridge, ON</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/25 px-7 py-3.5 rounded-lg font-semibold transition-all duration-200 hover:border-white/50"
              >
                View Our Work
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Right – Quote Form */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Form header */}
            <div className="bg-primary-900 px-8 py-6">
              <h2 className="text-2xl font-bold text-white mb-1">Get Your Free Quote</h2>
              <p className="text-primary-300 text-sm">Response within 24 hours — no obligation</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-trust-600 focus:border-transparent outline-none transition-all text-sm"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-trust-600 focus:border-transparent outline-none transition-all text-sm"
                    placeholder="(905) 555-1234"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-trust-600 focus:border-transparent outline-none transition-all text-sm"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="projectType" className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Project Type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-trust-600 focus:border-transparent outline-none transition-all text-sm text-gray-700 bg-white"
                >
                  <option value="">Select a service...</option>
                  <option>Drywall Installation</option>
                  <option>Taping &amp; Finishing</option>
                  <option>Texture Application</option>
                  <option>Drywall Repairs</option>
                  <option>Commercial Project</option>
                  <option>Residential Renovation</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-trust-600 focus:border-transparent outline-none transition-all resize-none text-sm"
                  placeholder="Describe your project — size, location, timeline..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-trust-600 hover:bg-trust-700 text-white px-8 py-4 rounded-lg font-bold text-base transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                Request Free Quote
                <Send size={18} />
              </button>

              <p className="text-xs text-gray-400 text-center">
                By submitting, you agree to be contacted by Anco Contracting Inc
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:flex flex-col items-center gap-1">
        <div className="w-5 h-8 border-2 border-white/40 rounded-full flex justify-center pt-1.5">
          <div className="w-0.5 h-2 bg-white/40 rounded-full" />
        </div>
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  );
}
