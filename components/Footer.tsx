import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = {
    main: [
      { name: 'About', href: '#about' },
      { name: 'History', href: '#history' },
      { name: 'Services', href: '#services' },
      { name: 'Gallery', href: '#gallery' },
      { name: 'Testimonials', href: '#testimonials' },
      { name: 'Contact', href: '#contact' },
    ],
    services: [
      { name: 'Drywall Installation', href: '#services' },
      { name: 'Taping & Finishing', href: '#services' },
      { name: 'Repairs', href: '#services' },
      { name: 'Commercial', href: '#services' },
    ],
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-4">
              <Image 
                src="/logo.png" 
                alt="Anco Contracting Inc" 
                width={60} 
                height={60} 
                className="object-contain" 
              />
              <h3 className="text-2xl font-bold">Anco Contracting Inc</h3>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Professional drywall installation, finishing, and repair services for residential 
              and commercial projects throughout the Greater Toronto Area.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-4 text-center md:text-left">
            <div>
              <h5 className="font-semibold mb-2">Phone</h5>
              <a href="tel:905-652-2353" className="text-gray-400 hover:text-white transition-colors">
                905-652-2353
              </a>
            </div>
            <div>
              <h5 className="font-semibold mb-2">Location</h5>
              <p className="text-gray-400">Woodbridge, ON</p>
            </div>
            <div>
              <h5 className="font-semibold mb-2">Hours</h5>
              <p className="text-gray-400">Mon-Fri: 7AM - 5PM</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} Anco Contracting Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

