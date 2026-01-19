export default function FinishLevels() {
  const levels = [
    {
      level: 'Level 1',
      name: 'Fire Taping',
      description: 'Basic tape embedded in joint compound. Used in areas not visible to the public.',
      usage: 'Attics, garages, mechanical rooms',
    },
    {
      level: 'Level 2',
      name: 'Skim Coat',
      description: 'Tape embedded with thin coat of compound over tape and fasteners.',
      usage: 'Behind tile, texture application areas',
    },
    {
      level: 'Level 3',
      name: 'Primer Ready',
      description: 'Two coats over joints, one coat over fasteners. Ready for heavy texture.',
      usage: 'Heavy texture finishes, non-critical areas',
    },
    {
      level: 'Level 4',
      name: 'Paint Ready',
      description: 'Multiple coats on joints and fasteners, sanded smooth. Most common finish.',
      usage: 'Standard walls and ceilings, flat or eggshell paint',
      popular: true,
    },
    {
      level: 'Level 5',
      name: 'Premium Smooth',
      description: 'Entire surface skim coated. Highest quality finish for flawless appearance.',
      usage: 'Critical lighting areas, gloss paints, premium spaces',
      premium: true,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Understanding Drywall Finish Levels
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer all industry-standard finish levels to match your project requirements
          </p>
          <div className="w-24 h-1 bg-trust-600 mx-auto mt-6"></div>
        </div>

        <div className="space-y-6">
          {levels.map((level, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-xl border-2 transition-all duration-300 hover:shadow-xl ${
                level.popular 
                  ? 'bg-trust-50 border-trust-400' 
                  : level.premium 
                  ? 'bg-gradient-to-r from-primary-50 to-trust-50 border-trust-300'
                  : 'bg-primary-50 border-primary-200 hover:border-trust-300'
              }`}
            >
              {level.popular && (
                <div className="absolute -top-3 left-8 bg-trust-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              {level.premium && (
                <div className="absolute -top-3 left-8 bg-gradient-to-r from-trust-600 to-trust-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Premium Choice
                </div>
              )}
              
              <div className="grid md:grid-cols-4 gap-6 items-center">
                <div>
                  <div className="text-4xl font-bold text-trust-600 mb-2">{level.level}</div>
                  <div className="text-xl font-semibold text-gray-900">{level.name}</div>
                </div>
                
                <div className="md:col-span-2">
                  <p className="text-gray-700 leading-relaxed">{level.description}</p>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-600 mb-2">Best For:</div>
                  <div className="text-gray-900 font-medium">{level.usage}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-primary-100 p-8 rounded-xl border border-primary-300">
          <p className="text-lg text-gray-800 mb-4">
            <strong>Not sure which level you need?</strong> Our team will assess your project and recommend the perfect finish level for your specific requirements.
          </p>
          <a
            href="#contact"
            className="inline-block bg-trust-600 hover:bg-trust-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Get Expert Advice
          </a>
        </div>
      </div>
    </section>
  );
}

