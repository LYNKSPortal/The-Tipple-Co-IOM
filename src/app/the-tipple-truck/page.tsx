import Link from 'next/link'

export default function TheTippleTruck() {
  const features = [
    'Full mobile bar experience with extensive drink menu',
    'Botanical garden styling with live plants',
    'Luxurious Chesterfield seating area',
    'Statement flower wall for photo opportunities',
    'Unique tray elevator drinks service system',
    'Professional mixologists and bar staff',
    'Perfect for larger events and festivals',
    'Speakeasy atmosphere and ambiance',
    'Comprehensive glassware and bar equipment'
  ]

  const packages = [
    {
      name: 'Standard Bar Package',
      description: 'Full bar service with standard drink selection'
    },
    {
      name: 'Premium Cocktail Package',
      description: 'Enhanced cocktail menu with premium spirits'
    },
    {
      name: 'Luxury Speakeasy Package',
      description: 'Full premium bar with craft cocktails and VIP service'
    }
  ]

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary-brown to-dark-espresso overflow-hidden">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex items-center justify-center">
              <img
                src="/the-tipple-truck.jpg"
                alt="The Tipple Truck™ - Travelling Speakeasy Bar"
                className="w-full h-auto rounded-2xl object-cover shadow-2xl"
              />
            </div>
            <div>
              <span className="inline-block text-gold font-semibold uppercase tracking-widest text-sm mb-4">Travelling Speakeasy Experience</span>
              <img
                src="/logo/the-tipple-track.png"
                alt="The Tipple Truck™"
                className="h-24 w-auto object-contain mb-6 brightness-0 invert"
              />
              <p className="text-champagne leading-relaxed text-base md:text-[17px] lg:text-[18px] mb-8">
                The Tipple Truck™ is a travelling speakeasy experience, complete with its own botanical garden,
                Chesterfield seating, deck chairs, a statement flower wall, and a bar environment designed to get people talking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-secondary px-8 py-4 text-center">Book Now</Link>
                <Link href="/events" className="bg-transparent border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300 text-center">View Events</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold/20 rounded-full pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-champagne/10 rounded-full pointer-events-none"></div>
      </section>

      {/* Features Section */}
      <section className="section-padding">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">
              Features & Services
            </h2>
            <p className="text-taupe text-center mb-12 text-base md:text-[17px]">Everything The Tipple Truck™ brings to your event</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 rounded-xl hover:bg-soft-cream transition-colors duration-200">
                  <svg className="w-5 h-5 text-gold mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  <span className="text-taupe text-base md:text-[17px]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Drink Menu Section */}
      <section className="section-padding bg-soft-cream">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">
              Bespoke Drinks Menus
            </h2>
            <p className="text-taupe text-center mb-12 text-base md:text-[17px]">Crafted around your event and your guests</p>

            <div className="max-w-3xl mx-auto">
              <div className="elegant-card text-center">
                <p className="text-taupe leading-relaxed mb-6">
                  Every event is different, so we don't work from a fixed cocktail list. Instead,
                  we create bespoke drinks menus tailored to your needs — from signature cocktails
                  and premium spirits to wines, bubbles, beers, ciders and alcohol-free options.
                </p>
                <p className="text-taupe leading-relaxed mb-8">
                  Tell us the style of your event, your favourite drinks, and any theme you have in
                  mind, and we'll design a menu that's completely yours.
                </p>
                <Link href="/contact" className="btn-primary px-8 py-4">
                  Start Planning Your Menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="section-padding">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">
              The Speakeasy Experience
            </h2>
            <p className="text-taupe text-center mb-12 text-base md:text-[17px]">A complete bar environment like no other on the Isle of Man</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  Botanical Garden
                </h3>
                <p className="text-taupe">
                  Live plants and botanical styling create a unique, natural atmosphere
                </p>
              </div>
              
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">Expert Mixologists</h3>
                <p className="text-taupe">Professional mixologists and attentive staff delivering exceptional service at your event</p>
              </div>
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18-.21 0-.41-.06-.57-.18l-7.9-4.44A.991.991 0 013 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18.21 0 .41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9zM12 4.15L6.04 7.5 12 10.85l5.96-3.35L12 4.15z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">Photo Opportunities</h3>
                <p className="text-taupe">Statement flower wall and stylish Chesterfield seating create perfect photo backdrops</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="section-padding bg-soft-cream">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">
              Event Packages
            </h2>
            <p className="text-taupe text-center mb-12 text-base md:text-[17px]">All packages can be customised to your specific requirements</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <div key={index} className="elegant-card flex flex-col">
                  <div className="text-center mb-4">
                    <span className="inline-flex w-10 h-10 bg-gold/20 rounded-full text-gold font-bold text-lg items-center justify-center mx-auto mb-4">{index + 1}</span>
                    <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">{pkg.name}</h3>
                    <p className="text-taupe mb-4">{pkg.description}</p>
                  </div>
                  <div className="border-t border-champagne pt-4 mb-6 mt-auto">
                    <p className="text-sm text-taupe text-center">Tailored to your event and guest numbers</p>
                  </div>
                  <Link href="/contact" className="btn-outline text-center w-full">Enquire Now</Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Perfect For Section */}
      <section className="section-padding">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">Perfect For Large Events</h2>
          <p className="text-taupe text-center mb-12 text-base md:text-[17px]">The Tipple Truck™ is designed to make a statement at bigger celebrations</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Corporate Events', 'Festivals', 'Product Launches', 'Large Weddings', 'Company Parties', 'Charity Events', 'Public Celebrations', 'VIP Functions'].map((event, index) => (
              <span key={index} className="bg-soft-cream border-2 border-champagne rounded-full py-3 px-6 text-primary-brown font-medium">{event}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-brown">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-soft-cream mb-6">Ready for an Unforgettable Experience?</h2>
            <p className="text-champagne mb-8 leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Let's discuss how The Tipple Truck™ can bring speakeasy sophistication and exceptional service to your large-scale event on the Isle of Man.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary px-8 py-4">Book The Tipple Truck™</Link>
              <Link href="/events" className="bg-transparent border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300">View All Events</Link>
            </div>
          </div>
        </div>
      </section>

      </div>
  )
}
