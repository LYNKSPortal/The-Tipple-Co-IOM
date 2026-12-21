import Link from 'next/link'

export default function Events() {
  const packages = [
    {
      id: 'fully-staffed',
      name: 'Fully Staffed Bar',
      description: 'Our most popular package. Includes the mobile bar, professional staff, glassware, and full service for a complete bar experience.',
      features: [
        'Mobile bar unit',
        'Professional bar staff',
        'Glassware and equipment',
        'Full bar service',
        'Flexible service period',
        'Basic cleanup included'
      ],
      popular: true,
      suitableFor: ['Weddings', 'Corporate events', 'Private parties']
    },
    {
      id: 'wedding',
      name: 'Wedding Package',
      description: 'Everything you need for the perfect wedding bar service. Premium service with elegant presentation and special wedding touches.',
      features: [
        'Luxury mobile bar',
        'Experienced wedding staff',
        'Premium glassware',
        'Decorative elements',
        'Flexible service period',
        'Comprehensive cleanup',
        'Wedding coordination'
      ],
      popular: false,
      suitableFor: ['Weddings', 'Civil partnerships', 'Anniversary celebrations']
    },
    {
      id: 'corporate',
      name: 'Corporate Events',
      description: 'Professional bar service tailored for corporate functions, product launches, and business events with brand awareness options.',
      features: [
        'Premium mobile bar',
        'Corporate-trained staff',
        'Branding opportunities',
        'Professional presentation',
        'Flexible timing',
        'Event coordination',
        'Post-event reporting'
      ],
      popular: false,
      suitableFor: ['Corporate events', 'Product launches', 'Business functions']
    },
    {
      id: 'bespoke',
      name: 'Bespoke Event Package',
      description: 'Tailored solution designed around your specific requirements. Perfect for unique events that need something special.',
      features: [
        'Custom bar selection',
        'Tailored service options',
        'Specialist staff if needed',
        'Unique themes available',
        'Flexible duration',
        'Full event planning',
        'Premium add-ons available'
      ],
      popular: false,
      suitableFor: ['Festivals', 'Large events', 'Unique celebrations']
    }
  ]

  const addOns = [
    {
      name: 'Premium Cocktail Service',
      description: 'Expert mixologist and premium cocktail menu'
    },
    {
      name: 'Extended Hours',
      description: 'Additional service hours beyond standard package'
    },
    {
      name: 'Glassware Upgrade',
      description: 'Premium glassware for luxury events'
    },
    {
      name: 'Floral Decorations',
      description: 'Custom floral arrangements to match your theme'
    },
    {
      name: 'Lighting Package',
      description: 'Professional lighting and ambient effects'
    }
  ]

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-soft-cream to-champagne">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-brown mb-6">
              Events
            </h1>
            <p className="text-taupe leading-relaxed max-w-3xl mx-auto text-base md:text-[17px] lg:text-[18px]">
              Every event is different, so our services can be tailored around your guest numbers,
              venue, timings, and drinks preferences. Find the perfect solution for your celebration.
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold/10 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-champagne/20 rounded-full"></div>
      </section>

      {/* Packages Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {packages.map((pkg) => (
                <div key={pkg.id} className={`relative ${pkg.popular ? 'lg:scale-105' : ''}`}>
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <span className="bg-gold text-soft-cream px-4 py-2 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <div className={`elegant-card h-full ${pkg.popular ? 'border-gold border-2' : ''} hover:shadow-2xl transition-all duration-300`}>
                    <div className="text-center mb-6">
                      <h3 className="font-serif text-2xl font-bold text-primary-brown mb-2">
                        {pkg.name}
                      </h3>
                    </div>

                    <p className="text-taupe mb-6 leading-relaxed">
                      {pkg.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-primary-brown mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        {pkg.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <svg className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                            </svg>
                            <span className="text-taupe text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-primary-brown mb-2">Perfect For:</h4>
                      <div className="flex flex-wrap gap-2">
                        {pkg.suitableFor.map((item, index) => (
                          <span key={index} className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className={`w-full text-center block py-3 rounded-full font-medium transition-colors duration-300 ${
                        pkg.popular ? 'btn-primary' : 'btn-outline'
                      }`}
                    >
                      Enquire Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="section-padding bg-soft-cream">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-12">
              Enhance Your Package
            </h2>
            <p className="text-center text-taupe mb-8 max-w-2xl mx-auto">
              Add these extras to any package to create the perfect experience for your event
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {addOns.map((addOn, index) => (
                <div key={index} className="elegant-card text-center">
                  <h3 className="font-serif text-lg font-semibold text-primary-brown mb-2">
                    {addOn.name}
                  </h3>
                  <p className="text-taupe text-sm">{addOn.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-12">
              How It Works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-soft-cream font-bold text-xl">1</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary-brown mb-2">
                  Enquire
                </h3>
                <p className="text-taupe text-sm">
                  Contact us with your event details and requirements
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-soft-cream font-bold text-xl">2</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary-brown mb-2">
                  Consultation
                </h3>
                <p className="text-taupe text-sm">
                  We'll discuss your needs and recommend the perfect package
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-soft-cream font-bold text-xl">3</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary-brown mb-2">
                  Confirmation
                </h3>
                <p className="text-taupe text-sm">
                  Receive a detailed quote and confirm your booking
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-soft-cream font-bold text-xl">4</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary-brown mb-2">
                  Event Day
                </h3>
                <p className="text-taupe text-sm">
                  We arrive, set up, and provide exceptional service
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-soft-cream">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-12">
              Package Questions
            </h2>

            <div className="space-y-6">
              {[
                {
                  question: 'Can packages be customized?',
                  answer: 'Yes! All our packages can be tailored to your specific needs. We can add or remove services, adjust timing, and create bespoke solutions.'
                },
                {
                  question: 'What if my guest numbers change?',
                  answer: 'We understand that guest numbers can change. Just let us know as plans develop and we\'ll adjust your package accordingly.'
                },
                {
                  question: 'Do you provide the drinks?',
                  answer: 'We can arrange drinks supply or you can provide your own. We\'ll talk through the options with you when we plan your event.'
                },
                {
                  question: 'How far in advance should I book?',
                  answer: 'We recommend booking as early as possible, especially for weddings and peak-season events.'
                }
              ].map((faq, index) => (
                <div key={index} className="elegant-card">
                  <h3 className="font-serif text-lg font-semibold text-primary-brown mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-taupe">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-brown">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-soft-cream mb-6">
              Ready to Plan Your Event?
            </h2>
            <p className="text-champagne mb-8 leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Let's discuss your event requirements and create a tailored package
              that perfectly matches your vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary px-8 py-4">
                Get in Touch
              </Link>
              <Link href="/bar-conversions" className="bg-transparent border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300">
                Explore Our Bars
              </Link>
            </div>
          </div>
        </div>
      </section>

      </div>
  )
}
