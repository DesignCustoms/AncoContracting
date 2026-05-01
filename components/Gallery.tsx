'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';

type FilterType = 'All' | 'Residential' | 'Commercial';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const projects = [
    {
      title: 'Commercial Office Build',
      type: 'Commercial' as const,
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    },
    {
      title: 'Residential Finish',
      type: 'Residential' as const,
      image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80',
    },
    {
      title: 'Modern Home Interior',
      type: 'Residential' as const,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    },
    {
      title: 'Luxury Residence',
      type: 'Residential' as const,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    },
    {
      title: 'Commercial Ceiling Work',
      type: 'Commercial' as const,
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    },
    {
      title: 'Office Space Renovation',
      type: 'Commercial' as const,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    },
    {
      title: 'Basement Finishing',
      type: 'Residential' as const,
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    },
    {
      title: 'Retail Buildout',
      type: 'Commercial' as const,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    },
  ];

  const filters: FilterType[] = ['All', 'Residential', 'Commercial'];

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-trust-600 text-sm font-bold uppercase tracking-widest mb-3">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Work
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            A selection of completed projects across the Greater Toronto Area
          </p>
          <div className="w-20 h-1 bg-trust-600 mx-auto mt-6" />
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm uppercase tracking-wide transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-trust-600 text-white shadow-md'
                  : 'bg-primary-100 text-gray-600 hover:bg-primary-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer aspect-[4/3] bg-gray-200"
              onClick={() => {
                const originalIndex = projects.findIndex(
                  (p) => p.image === project.image
                );
                setSelectedImage(originalIndex);
              }}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-end p-5">
                <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 text-center w-full">
                  <div className="flex justify-center mb-2">
                    <ZoomIn size={22} className="text-white/80" />
                  </div>
                  <h3 className="text-white font-bold text-base">{project.title}</h3>
                  <span className="text-xs font-semibold uppercase tracking-widest text-trust-300">
                    {project.type}
                  </span>
                </div>
              </div>

              {/* Type badge */}
              <div className="absolute top-3 left-3">
                <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full">
                  {project.type}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA below gallery */}
        <div className="text-center mt-14">
          <p className="text-gray-500 mb-4">
            Like what you see? Let&apos;s discuss your project.
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-2 bg-trust-600 hover:bg-trust-700 text-white px-8 py-4 rounded-lg font-bold text-base transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Get a Free Quote
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <X size={24} />
          </button>

          <div
            className="max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
              <Image
                src={projects[selectedImage].image}
                alt={projects[selectedImage].title}
                fill
                className="object-cover"
                sizes="90vw"
              />
            </div>
            <div className="text-center mt-5 text-white">
              <h3 className="text-2xl font-bold mb-1">
                {projects[selectedImage].title}
              </h3>
              <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold">
                {projects[selectedImage].type}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
