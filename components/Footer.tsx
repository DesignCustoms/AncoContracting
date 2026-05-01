import Image from 'next/image';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'History', href: '#history' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  const services = [
    'Drywall Installation',
    'Taping & Finishing',
    'Texture Application',
    'Drywall Repairs',
    'Commercial Projects',
    'Residential Services',
  ];

  return (
    <footer className="bg-gray-950 text-white">
      {/* Top contact bar */}
      <div className="bg-trust-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <div className="p-2 bg-white/15 rounded-lg flex-shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <div className="text-white/75 text-xs font-semibold uppercase tracking-wide">Call Us</div>
                <a href="tel:905-652-2353" className="text-white font-bold hover:text-trust-200 transition-colors">
                  905-652-2353
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <div className="p-2 bg-white/15 rounded-lg flex-shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-white/75 text-xs font-semibold uppercase tracking-wide">Location</div>
                <span className="text-white font-bold">270 Vaughan Valley Blvd, Woodbridge ON</span>
              </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <div className="p-2 bg-white/15 rounded-lg flex-shrink-0">
                <Clock size={18} />
              </div>
              <div>
                <div className="text-white/75 text-xs font-semibold uppercase tracking-wide">Hours</div>
                <span className="text-white font-bold">Mon–Fri: 7AM–5PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/logo.png"
                alt="Anco Contracting Inc"
                width={56}
                height={56}
                className="object-contain"
              />
              <div>
                <div className="text-xl font-bold text-white">Anco Contracting</div>
                <div className="text-trust-400 text-xs font-bold uppercase tracking-widest">Inc.</div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-sm text-sm">
              Professional drywall installation, finishing, and repair services for
              residential and commercial projects throughout the Greater Toronto Area.
              Quality craftsmanship, every time.
            </p>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <Mail size={16} className="text-trust-400 flex-shrink-0" />
              <span>info@ancocontracting.ca</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-trust-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-trust-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service area tags */}
        <div className="border-t border-gray-800 pt-10 mb-10">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-4">
            Areas We Serve
          </p>
          <div className="flex flex-wrap gap-2">
            {['Woodbridge', 'Vaughan', 'Toronto', 'Richmond Hill', 'Markham', 'Mississauga', 'Brampton', 'Etobicoke', 'North York', 'Scarborough'].map((area) => (
              <span
                key={area}
                className="bg-gray-900 text-gray-400 border border-gray-800 text-xs font-medium px-3 py-1 rounded-full"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Anco Contracting Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <span>Licensed &amp; Insured</span>
            <span>·</span>
            <span>WSIB Compliant</span>
            <span>·</span>
            <span>GTA Drywall Experts</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
