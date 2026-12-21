import Link from 'next/link'

export default function BarConversions() {
  const bars = [
    {
      id: 'tipple-tap',
      name: 'The Tipple Tap™',
      status: 'Currently Being Renovated',
      description: 'Our beautifully restored Piaggio Ape prosecco van, imported from the Amalfi Coast in Italy, is currently being renovated. Perfect for weddings, garden parties, and elegant outdoor celebrations.',
      features: [
        'Prosecco service',
        'Lager and cider options',
        'Cocktail add-on packages',
        'Fizz cocktails including French 75s and Aperol Spritz',
        'Optional Pimp Your Prosecco station',
        'Ideal for weddings and outdoor events'
      ],
      tags: ['Prosecco', 'Weddings', 'Garden Parties', 'Italian Style'],
      image: '/the-tipple-tap.jpg',
      href: '/the-tipple-tap',
      cta: 'Learn More'
    },
    {
      id: 'tipple-truck',
      name: 'The Tipple Truck™',
      status: 'Coming Soon — Summer 2027',
      description: 'A travelling speakeasy experience with botanical garden styling, Chesterfield seating, and a statement flower wall. Launching summer 2027 — register your interest to be the first to know.',
      features: [
        'Full mobile bar experience',
        'Botanical garden styling',
        'Chesterfield seating',
        'Flower wall photo feature',
        'Tray elevator drinks service',
        'Perfect for larger events and festivals'
      ],
      tags: ['Full Bar', 'Corporate Events', 'Festivals', 'Speakeasy'],
      image: '/the-tipple-truck.jpg',
      href: '/the-tipple-truck',
      cta: 'Register Interest'
    },
    {
      id: 'stable-tables',
      name: 'Stable Tables',
      status: 'Coming Soon',
      description: 'A converted horse box bar with rustic character and plenty of charm. Currently being prepared by The Tipple Co.™ — register your interest to be the first to know about this exciting new addition.',
      features: [
        'Converted horse box bar',
        'Rustic, characterful styling',
        'Coming soon',
        'Register your interest'
      ],
      tags: ['Coming Soon', 'Horse Box', 'New Concept'],
      image: null,
      href: '/contact',
      cta: 'Register Interest'
    }
  ]

  return (
    <div className="min-h-screen bg-warm-white">

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-soft-cream to-champagne">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-brown mb-6">
              Bar Conversions
            </h1>
            <p className="text-taupe leading-relaxed max-w-3xl mx-auto text-base md:text-[17px] lg:text-[18px]">
              Each of our converted bars has its own unique character, designed to bring something special
              to different types of events and celebrations across the Isle of Man.
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold/10 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-champagne/20 rounded-full"></div>
      </section>

      {/* Bars Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {bars.map((bar) => (
              <div key={bar.id} className="group">
                <div id={bar.id} className="elegant-card h-full hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 scroll-mt-32">
                  <div className="aspect-square rounded-t-2xl overflow-hidden relative border-2" style={{ borderColor: '#b8a48a' }}>
                    {bar.image ? (
                      <img
                        src={bar.image}
                        alt={bar.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-champagne to-taupe flex items-center justify-center">
                        <img src="/images/logo-written-dark.png" alt="" className="w-3/4 opacity-40" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-primary-brown/50 flex items-center justify-center">
                      <span className="text-soft-cream font-serif text-2xl font-bold tracking-wide text-center px-4">{bar.status}</span>
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="font-serif text-2xl font-bold text-primary-brown mb-4">
                      {bar.name}
                    </h3>

                    <p className="text-taupe mb-6 leading-relaxed">
                      {bar.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-primary-brown mb-3">Features:</h4>
                      <ul className="space-y-2">
                        {bar.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start">
                            <svg className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                            </svg>
                            <span className="text-taupe text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {bar.tags.map((tag, tagIndex) => (
                          <span key={tagIndex} className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={bar.href}
                      className="btn-outline w-full text-center block py-3"
                    >
                      {bar.cta}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-brown">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-soft-cream mb-6">
              Need Help Choosing?
            </h2>
            <p className="text-champagne mb-8 leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Our experienced team can help you select the perfect bar for your event.
              Tell us about your celebration and we'll recommend the ideal solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary px-8 py-4">
                Get Expert Advice
              </Link>
              <Link href="/events" className="bg-transparent border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300">
                View Events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
