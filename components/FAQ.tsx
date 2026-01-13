'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What areas do you service?',
      answer: 'We proudly serve the entire Greater Toronto Area (GTA), including Woodbridge, Vaughan, Toronto, Richmond Hill, Markham, Mississauga, Brampton, and surrounding areas. Contact us to confirm if we serve your specific location.',
    },
    {
      question: 'How long does a typical drywall installation project take?',
      answer: 'Project timelines vary depending on the size and complexity of the work. A standard room can typically be completed in 2-3 days, while larger projects may take 1-2 weeks. We\'ll provide you with a detailed timeline during our initial consultation.',
    },
    {
      question: 'Do you provide free estimates?',
      answer: 'Yes! We provide free, no-obligation estimates for all projects. We\'ll visit your site, assess your needs, and provide you with a detailed quote that includes all materials and labor costs.',
    },
    {
      question: 'What finish levels do you offer?',
      answer: 'We offer all standard drywall finish levels from Level 1 to Level 5. Level 4 is the most common for residential projects, providing a smooth, paint-ready surface. Level 5 is recommended for areas with critical lighting or gloss paints.',
    },
    {
      question: 'Are you licensed and insured?',
      answer: 'Yes, Anco Contracting Inc is fully licensed and insured. We carry comprehensive liability insurance and WSIB coverage to protect both our clients and our team members.',
    },
    {
      question: 'Do you handle both residential and commercial projects?',
      answer: 'Absolutely! We have extensive experience with both residential and commercial drywall projects, from single-room renovations to large-scale commercial builds. No project is too big or too small for our team.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Common questions about our services
          </p>
          <div className="w-24 h-1 bg-trust-600 mx-auto mt-6"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-primary-50 rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg border border-primary-200"
            >
              <button
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-primary-100 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`flex-shrink-0 text-trust-600 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  size={24}
                />
              </button>
              
              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}
              >
                <div className="px-8 pb-6 text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

