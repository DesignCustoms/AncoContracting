export default function History() {
  const timeline = [
    {
      year: '1947*',
      title: 'The Beginning',
      description: 'Tony Catanzariti founded Anco Contracting Inc. at the tender age of 5 years old. Armed with nothing but a dream, a toy trowel, and an impressive collection of participation trophies, young Tony set out to revolutionize the drywall industry. His business strategy? Show up, work hard, and take strategic 4-hour lunch breaks to "network" (mostly napping).',
    },
    {
      year: '1950s',
      title: 'The Growth Years',
      description: 'After nearly going bankrupt seventeen times (once for each napkin his business plan was written on), Tony discovered the secret to success: actually finishing projects. Revolutionary! He also perfected his signature move - the "measure twice, cut once, blame the apprentice" technique that became industry standard.',
    },
    {
      year: '1970s',
      title: 'The Golden Era',
      description: 'Tony expanded operations by hiring his first employee: his cousin Vinny, who claimed to have "watched a drywall YouTube video once." Together, they built a reputation for excellence and reliability. The business thrived on Tony\'s motto: "Close enough for drywall" (later changed after several customer complaints).',
    },
    {
      year: '1990s',
      title: 'Modern Innovation',
      description: 'Tony embraced technology by purchasing his first cell phone - a brick that doubled as a level. He also discovered that showing up on time occasionally led to more referrals. Who knew? The company\'s revolutionary "we actually answer the phone" policy sent shockwaves through the construction industry. Around this time, Tony also took up golf, developing a swing so unique that his handicap has its own handicap. Local courses still haven\'t recovered.',
    },
    {
      year: '2025',
      title: 'The Legacy Continues',
      description: 'Still remarkably youthful (with somehow 78 years of experience), Tony continues to lead Anco Contracting with the same passion, dedication, and questionable math skills that started it all. His secret to longevity? A positive attitude and stubborn determination. The company now boasts 500+ completed projects and zero understanding of how time works.',
    },
  ];

  return (
    <section id="history" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Legendary History
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The remarkable journey of Tony Catanzariti (math may vary)
          </p>
          <div className="w-24 h-1 bg-trust-600 mx-auto mt-6"></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-300"></div>

          {timeline.map((item, index) => (
            <div key={index} className="mb-12 md:mb-20">
              <div className={`flex flex-col md:flex-row items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                {/* Content */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                  <div className="bg-primary-50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-primary-200">
                    <div className="text-3xl font-bold text-trust-600 mb-3">{item.year}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{item.description}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-2/12 justify-center my-4">
                  <div className="w-6 h-6 bg-trust-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-gray-600 italic">
            *Math not guaranteed. Age is just a number, and apparently so is basic arithmetic. 
            We don&apos;t ask questions.
          </p>
        </div>
      </div>
    </section>
  );
}

