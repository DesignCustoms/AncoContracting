export default function History() {
  const timeline = [
    {
      year: '1947*',
      title: 'The Beginning',
      description:
        'Tony Catanzariti founded Anco Contracting Inc. at the tender age of 5 years old. Armed with nothing but a dream, a toy trowel, and an impressive collection of participation trophies, young Tony set out to revolutionize the drywall industry. His business strategy? Show up, work hard, and take strategic 4-hour lunch breaks to "network" (mostly napping).',
    },
    {
      year: '1950s',
      title: 'The Growth Years',
      description:
        "After nearly going bankrupt seventeen times (once for each napkin his business plan was written on), Tony discovered the secret to success: actually finishing projects. Revolutionary! He also perfected his signature move — the \"measure twice, cut once, blame the apprentice\" technique that became industry standard.",
    },
    {
      year: '1970s',
      title: 'The Golden Era',
      description:
        "Tony expanded operations by hiring his first employee: his cousin Vinny, who claimed to have \"watched a drywall YouTube video once.\" Together, they built a reputation for excellence and reliability. The business thrived on Tony's motto: \"Close enough for drywall\" (later changed after several customer complaints).",
    },
    {
      year: '1990s',
      title: 'Modern Innovation',
      description:
        "Tony embraced technology by purchasing his first cell phone — a brick that doubled as a level. He also discovered that showing up on time occasionally led to more referrals. The company's revolutionary \"we actually answer the phone\" policy sent shockwaves through the construction industry.",
    },
    {
      year: '2025',
      title: 'The Legacy Continues',
      description:
        'Still remarkably youthful (with somehow 78 years of experience), Tony continues to lead Anco Contracting with the same passion, dedication, and questionable math skills that started it all. The company now boasts 500+ completed projects and zero understanding of how time works.',
    },
  ];

  return (
    <section id="history" className="py-24 bg-primary-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-20">
          <p className="text-trust-600 text-sm font-bold uppercase tracking-widest mb-3">
            Our Story
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Legendary History
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            The remarkable journey of Tony Catanzariti{' '}
            <span className="italic">(math may vary)</span>
          </p>
          <div className="w-20 h-1 bg-trust-600 mx-auto mt-6" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary-300 -translate-x-1/2" />

          <div className="space-y-12 md:space-y-0">
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center md:gap-0 mb-12 md:mb-16 ${
                  index % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                {/* Card */}
                <div
                  className={`w-full md:w-[calc(50%-2.5rem)] ${
                    index % 2 === 0
                      ? 'md:pr-10 md:text-right'
                      : 'md:pl-10 md:text-left'
                  }`}
                >
                  <div className="bg-white border border-primary-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                    <div
                      className={`flex items-center gap-3 mb-4 ${
                        index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                      } justify-start`}
                    >
                      <span className="text-sm font-bold text-white bg-trust-600 px-3 py-1 rounded-full uppercase tracking-wide">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-trust-600 rounded-full border-4 border-white shadow-lg z-10 items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>

                {/* Spacer */}
                <div className="hidden md:block w-[calc(50%-2.5rem)]" />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-400 italic">
            *Math not guaranteed. Age is just a number, and apparently so is basic arithmetic. We don&apos;t ask questions.
          </p>
        </div>
      </div>
    </section>
  );
}
