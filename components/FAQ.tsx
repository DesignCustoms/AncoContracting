'use client';

import { useState } from 'react';
import { ChevronDown, Phone, ArrowRight } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What areas do you service?',
      answer:
        'We proudly serve the entire Greater Toronto Area (GTA), including Woodbridge, Vaughan, Toronto, Richmond Hill, Markham, Mississauga, Brampton, and surrounding areas. Contact us to confirm if we serve your specific location.',
    },
    {
      question: 'How long does a typical drywall installation project take?',
      answer:
        "Project timelines vary depending on the size and complexity of the work. A standard room can typically be completed in 2–3 days, while larger projects may take 1–2 weeks. We'll provide you with a detailed timeline during our initial consultation.",
    },
    {
      question: 'Do you provide free estimates?',
      answer:
        "Yes! We provide free, no-obligation estimates for all projects. We'll visit your site, assess your needs, and provide you with a detailed quote that includes all materials and labor costs.",
    },
    {
      question: 'What finish levels do you offer?',
      answer:
        'We offer all standard drywall finish levels from Level 1 to Level 5. Level 4 is the most common for residential projects, providing a smooth, paint-ready surface. Level 5 is recommended for areas with critical lighting or gloss paints.',
    },
    {
      question: 'Are you licensed and insured?',
      answer:
        'Yes, Anco Contracting Inc is fully licensed and insured. We carry comprehensive liability insurance and WSIB coverage to protect both our clients and our team members on every job.',
    },
    {
      question: 'Do you handle both residential and commercial projects?',
      answer:
        'Absolutely! We have extensive experience with both residential and commercial drywall projects, from single-room renovations to large-scale commercial builds. No project is too big or too small for our team.',
    },
    {
      question: 'Can you match an existing texture or finish?',
      answer:
        'Yes — our craftsmen are skilled at matching existing textures and finishes. Whether you need a repair blended into an existing wall or a new section matched to your current finish, we can achieve a seamless result.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-trust-600 text-sm font-bold uppercase tracking-widest mb-3">
            FAQ
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Answers to the questions we hear most often
          </p>
          <div className="w-20 h-1 bg-trust-600 mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* FAQ accordion */}
          <div className="lg:col-span-2 space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-primary-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <button
                  className="w-full px-7 py-5 text-left flex justify-between items-center gap-4 hover:bg-primary-50 transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="text-base font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 text-trust-600 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-7 pb-6 text-gray-600 leading-relaxed text-sm border-t border-primary-100 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar CTA */}
          <div className="lg:col-span-1">
            <div className="bg-primary-900 text-white rounded-2xl p-8 sticky top-28">
              <h3 className="text-2xl font-bold mb-3">Still have questions?</h3>
              <p className="text-primary-300 mb-8 leading-relaxed text-sm">
                Our team is ready to help you understand every aspect of your
                drywall project — from scope to finish level.
              </p>

              <a
                href="#hero"
                className="flex items-center justify-center gap-2 w-full bg-trust-600 hover:bg-trust-500 text-white px-6 py-4 rounded-xl font-bold transition-all duration-200 mb-4"
              >
                Request a Free Quote
                <ArrowRight size={18} />
              </a>

              <a
                href="tel:905-652-2353"
                className="flex items-center justify-center gap-2 w-full bg-primary-800 hover:bg-primary-700 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-200"
              >
                <Phone size={18} />
                905-652-2353
              </a>

              <div className="mt-8 pt-8 border-t border-primary-700 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-primary-400">Mon – Fri</span>
                  <span className="text-white font-semibold">7:00 AM – 5:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-400">Saturday</span>
                  <span className="text-white font-semibold">By Appointment</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-400">Service Area</span>
                  <span className="text-white font-semibold">All of the GTA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
