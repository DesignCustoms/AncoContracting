'use client';

import CountUpNumber from './CountUpNumber';
import { CheckCircle, Briefcase, MapPin, Clock } from 'lucide-react';

export default function StatsBar() {
  const stats = [
    {
      icon: Briefcase,
      number: 500,
      suffix: '+',
      label: 'Projects Completed',
    },
    {
      icon: Clock,
      number: 25,
      suffix: '+',
      label: 'Years of Experience',
    },
    {
      icon: MapPin,
      number: 50,
      suffix: '+',
      label: 'GTA Communities Served',
    },
    {
      icon: CheckCircle,
      number: 100,
      suffix: '%',
      label: 'Licensed & Insured',
    },
  ];

  return (
    <section className="bg-primary-950 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-primary-800">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center px-6 py-4 group"
              >
                <div className="mb-3 p-3 bg-trust-600/15 rounded-xl group-hover:bg-trust-600/25 transition-colors duration-300">
                  <Icon className="text-trust-400" size={28} />
                </div>
                <div className="flex items-end gap-0.5 mb-1">
                  <CountUpNumber end={stat.number} suffix={stat.suffix} />
                </div>
                <p className="text-primary-300 text-sm font-medium uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
