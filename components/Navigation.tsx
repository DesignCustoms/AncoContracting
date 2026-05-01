'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Image from 'next/image';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#history', label: 'History' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <>
      {/* Top contact strip */}
      <div className="hidden md:block bg-primary-900 text-primary-100 text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <span>Serving Woodbridge, Vaughan, Toronto & the entire GTA</span>
          <a href="tel:905-652-2353" className="flex items-center gap-2 hover:text-white transition-colors font-semibold">
            <Phone size={14} />
            905-652-2353
          </a>
        </div>
      </div>

      <nav
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-xl border-b border-primary-200'
            : 'bg-white/98 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Anco Contracting Inc"
                width={48}
                height={48}
                className="object-contain"
              />
              <div>
                <div className="text-lg font-bold text-gray-900 leading-tight tracking-tight">
                  Anco Contracting
                </div>
                <div className="text-xs text-trust-600 font-semibold uppercase tracking-widest">
                  Inc.
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-gray-600 uppercase tracking-wide transition-colors duration-200 hover:text-trust-600 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-trust-600 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="#hero"
                className="bg-trust-600 hover:bg-trust-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm uppercase tracking-wide transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Free Quote
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-900 rounded-lg hover:bg-primary-100 transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-primary-200 shadow-xl">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center px-4 py-3 text-gray-700 font-semibold hover:bg-primary-50 hover:text-trust-600 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-primary-200">
                <a
                  href="#hero"
                  className="flex items-center justify-center w-full bg-trust-600 hover:bg-trust-700 text-white px-6 py-3 rounded-lg font-bold transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Free Quote
                </a>
                <a
                  href="tel:905-652-2353"
                  className="flex items-center justify-center gap-2 w-full mt-2 text-gray-700 py-3 font-semibold"
                >
                  <Phone size={16} />
                  905-652-2353
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
