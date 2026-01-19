'use client';

import { Calendar, Clock, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Blog() {
  const blogPosts = [
    {
      title: '5 Signs Your Drywall Needs Professional Repair',
      excerpt: 'Learn to identify common drywall issues before they become major problems. From cracks to water damage, we cover the warning signs.',
      image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80',
      date: 'January 15, 2026',
      readTime: '5 min read',
      category: 'Home Maintenance',
    },
    {
      title: 'Understanding Drywall Finish Levels: A Complete Guide',
      excerpt: 'Not all drywall finishes are created equal. Discover the differences between Level 1 through Level 5 finishes and which is right for your project.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
      date: 'January 10, 2026',
      readTime: '7 min read',
      category: 'Education',
    },
    {
      title: 'Preparing Your Home for a Drywall Installation Project',
      excerpt: 'Get the most out of your drywall project with proper preparation. Our expert tips will help ensure a smooth installation process.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      date: 'January 5, 2026',
      readTime: '6 min read',
      category: 'Tips & Tricks',
    },
  ];

  return (
    <section id="blog" className="py-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Latest Insights & Tips
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert advice and industry insights from our team of drywall professionals
          </p>
          <div className="w-24 h-1 bg-trust-600 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-primary-200"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-trust-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-trust-600 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-700 leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <button className="text-trust-600 hover:text-trust-700 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Read More
                  <ArrowRight size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-trust-600 hover:bg-trust-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 inline-flex items-center gap-2">
            View All Articles
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
