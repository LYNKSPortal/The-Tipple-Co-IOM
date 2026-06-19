import Link from 'next/link'

export default function TheTippleTap() {
  const features = [
    'Authentic Piaggio Ape imported from the Amalfi Coast',
    'Premium prosecco service with Italian bubbles',
    'Lager and cider options for all tastes',
    'Cocktail add-on packages available',
    'Fizz cocktails — French 75s, Hugo Spritz, Aperol Spritz',
    'Optional "Pimp Your Prosecco" garnish station',
    'Ideal for weddings and outdoor celebrations',
    'Elegant Italian styling and presentation',
    'Professional, uniformed staff throughout'
  ]

  const packages = [
    {
      name: 'Prosecco Package',
      description: 'Premium prosecco service with glassware and garnishes',
      duration: '4 hours',
      guests: 'Up to 100 guests'
    },
    {
      name: 'Full Drinks Package',
      description: 'Prosecco, beers, ciders, and basic cocktail service',
      duration: '4 hours',
      guests: 'Up to 150 guests'
    },
    {
      name: 'Luxury Cocktail Package',
      description: 'Full bar service with premium cocktails and mixologist',
      duration: '5 hours',
      guests: 'Up to 200 guests'
    }
  ]

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-champagne to-soft-cream overflow-hidden">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex items-center justify-center">
              <img
                src="/the-tipple-tap.jpg"
                alt="The Tipple Tap™ - Italian Prosecco Van"
                className="w-full h-auto rounded-2xl object-cover shadow-2xl"
              />
            </div>

            {/* Content */}
            <div>
              <span className="inline-block text-gold font-semibold uppercase tracking-widest text-sm mb-4">Italian Prosecco Van</span>
              <img
                src="/logo/the-tipple-tap.png"
                alt="The Tipple Tap™"
                className="h-24 w-auto object-contain mb-6"
              />
              <p className="text-taupe leading-relaxed text-base md:text-[17px] lg:text-[18px] mb-8">
                Imported from the Amalfi Coast in Italy, The Tipple Tap™ is a beautifully restored 
                Piaggio Ape converted into a charming Prosecco van. Perfect for weddings, garden parties, 
                private events, and stylish outdoor celebrations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/contact" className="btn-primary px-8 py-4 text-center">Book Now</a>
                <a href="/packages" className="btn-outline px-8 py-4 text-center">View Packages</a>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold/10 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-champagne/20 rounded-full"></div>
      </section>

      {/* What's Included */}
      <section className="section-padding bg-soft-cream">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">What's Included</h2>
          <p className="text-taupe text-center mb-12 text-base md:text-[17px]">Everything you need for a flawless drinks experience</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="elegant-card text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">Premium Equipment</h3>
              <p className="text-taupe">Professional bar equipment, glassware, refrigeration, and serving accessories</p>
            </div>
            <div className="elegant-card text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">Professional Staff</h3>
              <p className="text-taupe">Experienced, uniformed bar staff dedicated to exceptional service at your event</p>
            </div>
            <div className="elegant-card text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">Flexible Timing</h3>
              <p className="text-taupe">Service tailored around your event schedule and guest requirements</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">Features & Services</h2>
            <p className="text-taupe text-center mb-12 text-base md:text-[17px]">Everything The Tipple Tap™ brings to your celebration</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 rounded-xl hover:bg-soft-cream transition-colors duration-200">
                  <svg className="w-5 h-5 text-gold mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <span className="text-taupe text-base md:text-[17px]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="section-padding bg-soft-cream">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">Popular Packages</h2>
          <p className="text-taupe text-center mb-12 text-base md:text-[17px]">All packages can be customised to your specific requirements</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className="elegant-card flex flex-col">
                <div className="text-center mb-4">
                  <span className="inline-flex w-10 h-10 bg-gold/20 rounded-full text-gold font-bold text-lg items-center justify-center mx-auto mb-4">{index + 1}</span>
                  <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">{pkg.name}</h3>
                  <p className="text-taupe mb-4">{pkg.description}</p>
                </div>
                <div className="border-t border-champagne pt-4 space-y-2 mb-6 mt-auto">
                  <p className="text-sm text-primary-brown flex justify-between"><span className="font-semibold">Duration</span><span>{pkg.duration}</span></p>
                  <p className="text-sm text-primary-brown flex justify-between"><span className="font-semibold">Capacity</span><span>{pkg.guests}</span></p>
                </div>
                <Link href="/contact" className="btn-outline text-center w-full">Enquire Now</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perfect For Section */}
      <section className="section-padding">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">Perfect For</h2>
          <p className="text-taupe text-center mb-12 text-base md:text-[17px]">The Tipple Tap™ is ideal for a wide variety of elegant celebrations</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Weddings', 'Garden Parties', 'Baby Showers', 'Anniversaries', 'Corporate Events', 'Private Parties', 'Festivals', 'Outdoor Celebrations'].map((event, index) => (
              <span key={index} className="bg-soft-cream border-2 border-champagne rounded-full py-3 px-6 text-primary-brown font-medium">{event}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-brown">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-soft-cream mb-6">Ready to Book The Tipple Tap™?</h2>
            <p className="text-champagne mb-8 leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Let's discuss how this beautiful Italian prosecco van can add elegance and charm to your special celebration on the Isle of Man.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary px-8 py-4">Book The Tipple Tap™</Link>
              <Link href="/packages" className="bg-transparent border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300">View All Packages</Link>
            </div>
          </div>
        </div>
      </section>

      </div>
  )
}
