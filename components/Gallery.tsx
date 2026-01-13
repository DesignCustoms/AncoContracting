'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const projects = [
    { 
      title: 'Commercial Build', 
      type: 'Commercial',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    },
    { 
      title: 'Residential Finish', 
      type: 'Residential',
      image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80',
    },
    { 
      title: 'Modern Home', 
      type: 'Residential',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    },
    { 
      title: 'Luxury Residence', 
      type: 'Residential',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    },
    { 
      title: 'Custom Finish', 
      type: 'Commercial',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    },
    { 
      title: 'Office Space', 
      type: 'Commercial',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Work
          </h2>
          <p className="text-xl text-gray-600">
            Browse through our portfolio of completed projects
          </p>
          <div className="w-24 h-1 bg-trust-600 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-primary-200"
              onClick={() => setSelectedImage(index)}
            >
              <div className="aspect-[4/3] relative bg-gray-200">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-center text-white">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-200">{project.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for full-size image */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-6xl w-full relative">
            <button
              className="absolute -top-12 right-0 text-white text-4xl hover:text-gray-300 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={projects[selectedImage].image}
                alt={projects[selectedImage].title}
                fill
                className="object-cover"
                sizes="90vw"
              />
            </div>
            <div className="text-center mt-6 text-white">
              <h3 className="text-3xl font-bold mb-2">
                {projects[selectedImage].title}
              </h3>
              <p className="text-xl text-gray-300">{projects[selectedImage].type}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

