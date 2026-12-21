import Link from 'next/link'

export default function PopUpBars() {
  const bars = [
    {
      id: 'wooden-bars',
      name: 'Wooden Bars',
      description: 'Beautifully crafted wooden pop-up bars that bring warmth and character to any setting. Perfect for weddings, private parties, and events where a classic, rustic look fits the occasion.',
      features: [
        'Handcrafted wooden finish',
        'Suitable for indoor and outdoor events',
        'Fully staffed service available',
        'Tailored to your event'
      ]
    },
    {
      id: 'white-led-bars',
      name: 'White LED Bars',
      description: 'Sleek white LED pop-up bars with a clean, modern look and atmospheric lighting. Ideal for corporate events, evening receptions, and contemporary celebrations.',
      features: [
        'Modern illuminated design',
        'Striking centrepiece for any venue',
        'Fully staffed service available',
        'Tailored to your event'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-soft-cream to-champagne">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-brown mb-6">
              Pop Up Bars
            </h1>
            <p className="text-taupe leading-relaxed max-w-3xl mx-auto text-base md:text-[17px] lg:text-[18px]">
              Beautiful, flexible pop-up bars that can be set up almost anywhere.
              Every event is different, so we'd love to talk through the options with you in person.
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
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {bars.map((bar) => (
                <div key={bar.name} id={bar.id} className="elegant-card h-full hover:shadow-2xl transition-all duration-300 scroll-mt-32">
                  <h3 className="font-serif text-2xl font-bold text-primary-brown mb-4">
                    {bar.name}
                  </h3>
                  <p className="text-taupe mb-6 leading-relaxed">
                    {bar.description}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {bar.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                        </svg>
                        <span className="text-taupe text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="btn-outline w-full text-center block py-3">
                    Enquire Now
                  </Link>
                </div>
              ))}
            </div>

            <p className="text-center text-taupe mt-12 max-w-2xl mx-auto text-base md:text-[17px]">
              There's plenty more we can tell you about our pop-up bars — get in touch and
              we'll explain everything in person.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-brown">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-soft-cream mb-6">
              Let's Talk About Your Event
            </h2>
            <p className="text-champagne mb-8 leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Tell us about your celebration and we'll help you choose the perfect pop-up bar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary px-8 py-4">
                Get in Touch
              </Link>
              <Link href="/bar-conversions" className="bg-transparent border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300">
                View Bar Conversions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
