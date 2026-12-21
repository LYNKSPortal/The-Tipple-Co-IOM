import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-soft-cream to-champagne">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-brown mb-6">
              About The Tipple Co™
            </h1>
            <p className="text-taupe leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Bringing fresh thinking to the Isle of Man's hospitality scene
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold/10 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-champagne/20 rounded-full"></div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-taupe leading-relaxed text-base md:text-[17px] lg:text-[18px]">
                  <p>
                    The Tipple Co™ was created to bring something fresh to the Isle of Man's hospitality scene. 
                    Our management team has over 20 years of combined experience across hospitality, events, 
                    bar service, and event management.
                  </p>
                  <p>
                    Having worked both front-of-house and behind the scenes at some of the island's largest 
                    venues, including The Nunnery and Trackside IOM, we know what it takes to deliver a smooth, 
                    stylish, and memorable event.
                  </p>
                  <p className="font-serif text-xl text-primary-brown italic">
                    "We started to think outside the box, so you can drink outside the box."
                  </p>
                  <p>
                    This philosophy drives everything we do – from our beautifully converted mobile bars to our 
                    meticulous attention to detail and exceptional service standards.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="elegant-card h-96 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-soft-cream font-serif font-bold text-4xl">TC</span>
                    </div>
                    <p className="text-primary-brown font-serif text-lg">
                      The Tipple Co™
                    </p>
                    <p className="text-taupe">
                      Mobile Bars, Memorable Moments
                    </p>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-champagne rounded-full opacity-50"></div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gold/20 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section-padding bg-soft-cream">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-12">
              Our Experience
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">20+</div>
                <p className="text-primary-brown font-semibold mb-1">Years Experience</p>
                <p className="text-taupe text-sm">Combined hospitality expertise</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">100+</div>
                <p className="text-primary-brown font-semibold mb-1">Events Completed</p>
                <p className="text-taupe text-sm">Across the Isle of Man</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">3</div>
                <p className="text-primary-brown font-semibold mb-1">Unique Mobile Bars</p>
                <p className="text-taupe text-sm">Each with distinctive character</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">5★</div>
                <p className="text-primary-brown font-semibold mb-1">Client Satisfaction</p>
                <p className="text-taupe text-sm">Consistent excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-12">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  Excellence
                </h3>
                <p className="text-taupe">
                  We never compromise on quality, from our bar presentation to our service standards.
                </p>
              </div>
              
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  Creativity
                </h3>
                <p className="text-taupe">
                  We bring innovative ideas and unique concepts to make your event truly memorable.
                </p>
              </div>
              
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  Passion
                </h3>
                <p className="text-taupe">
                  We love what we do and it shows in every aspect of our service and attention to detail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-soft-cream">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-6">
              Meet Our Team
            </h2>
            <p className="text-lg text-taupe mb-12 w-full mx-auto">
              Our experienced team is dedicated to making your event exceptional. 
              With backgrounds in the Isle of Man's premier venues, we bring expertise 
              and enthusiasm to every celebration.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-24 h-24 bg-primary-brown rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold font-serif font-bold text-2xl">TM</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                  Team Member
                </h3>
                <p className="text-taupe mb-2">Operations Director</p>
                <p className="text-sm text-taupe">
                  15+ years in hospitality management
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-24 h-24 bg-primary-brown rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold font-serif font-bold text-2xl">TM</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                  Team Member
                </h3>
                <p className="text-taupe mb-2">Events Manager</p>
                <p className="text-sm text-taupe">
                  Specialist in wedding and corporate events
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-24 h-24 bg-primary-brown rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold font-serif font-bold text-2xl">TM</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                  Team Member
                </h3>
                <p className="text-taupe mb-2">Bar Service Lead</p>
                <p className="text-sm text-taupe">
                  Expert mixologist and service trainer
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-brown">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="text-center w-full mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-soft-cream mb-6">
              Let's Create Something Special Together
            </h2>
            <p className="text-champagne mb-8 leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Whether you're planning an intimate wedding or a large corporate event, 
              our experienced team is here to bring your vision to life.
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
