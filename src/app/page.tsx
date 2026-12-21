import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/hero-background.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-brown/60 via-dark-espresso/40 to-primary-brown/50"></div>
        </div>
        <div className="relative z-10 text-center px-6 md:px-12 lg:px-16 max-w-4xl mx-auto">
          <img
            src="/images/logo-written-light.png"
            alt="The Tipple Co.™"
            className="w-full max-w-lg mx-auto h-auto mb-6 animate-fade-in"
          />
          <p className="font-serif italic text-2xl md:text-3xl text-champagne mb-8 animate-slide-up">
            Exceptional by Intention.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link href="/bar-conversions" className="btn-primary px-8 py-4">
              Explore Our Bars
            </Link>
            <Link href="/contact" className="border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300">
              Check Availability
            </Link>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-20 h-20 bg-gold/10 rounded-full"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 bg-champagne/10 rounded-full"></div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-6">
              Welcome to The Tipple Co™
            </h2>
            <p className="text-lg text-taupe leading-relaxed mb-6">
              We are event specialists bringing together bespoke pop-up bars, beautifully converted
              mobile bars, bar conversions, venue concepts and a growing collection of products.
              From tailored bar experiences and event services to creating distinctive spaces of
              our own, we combine creativity, expertise and attention to detail to bring every
              idea to life.
            </p>
            <p className="text-lg text-taupe leading-relaxed mb-6">
              With exciting plans taking shape and something new on the horizon, we're looking
              forward to bringing even more to the Isle of Man. Whether it's a private celebration,
              a corporate event or something a little closer to home, this is just the beginning.
            </p>
            <p className="font-serif italic text-xl text-primary-brown mb-8">
              The Tipple Co.™ — Exceptional by Intention.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                  Premium Service
                </h3>
                <p className="text-taupe">Over 30 years of experience, with professional and enthusiastic staff dedicated to making your event exactly what you envision</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                  Unique Bars
                </h3>
                <p className="text-taupe">Distinctive pop-up bars and bar conversions that make your event unforgettable</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                  Bespoke Packages
                </h3>
                <p className="text-taupe">Individually tailored packages for weddings, corporate events and private parties</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bars Section */}
      <section className="section-padding bg-soft-cream">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-4">
              What We Do
            </h2>
            <p className="text-lg text-taupe max-w-2xl mx-auto">
              From bespoke pop-up bars to beautifully converted mobile bars — and more on the horizon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Pop Up Bars */}
            <div className="elegant-card group hover:shadow-xl transition-all duration-300">
              <div className="aspect-square rounded-xl mb-6 overflow-hidden border-2 bg-gradient-to-br from-champagne to-taupe flex items-center justify-center" style={{ borderColor: '#b8a48a' }}>
                <img src="/images/logo-written-dark.png" alt="" className="w-3/4 opacity-40" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary-brown mb-3">
                Pop Up Bars
              </h3>
              <p className="text-taupe mb-4">
                Beautiful, flexible pop-up bars — handcrafted wooden bars and sleek white LED bars —
                that can be set up almost anywhere.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                  Wooden Bars
                </span>
                <span className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                  White LED Bars
                </span>
              </div>
              <Link href="/pop-up-bars" className="btn-outline w-full text-center block">
                Learn More
              </Link>
            </div>

            {/* The Tipple Tap */}
            <div className="elegant-card group hover:shadow-xl transition-all duration-300">
              <div className="aspect-square rounded-xl mb-6 overflow-hidden relative border-2" style={{ borderColor: '#b8a48a' }}>
                <img src="/the-tipple-tap.jpg" alt="The Tipple Tap™" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary-brown/50 flex items-center justify-center">
                  <span className="text-soft-cream font-serif text-lg font-bold tracking-wide text-center px-4">Currently Being Renovated</span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary-brown mb-3">
                The Tipple Tap™
              </h3>
              <p className="text-taupe mb-4">
                Our beautifully restored Piaggio Ape prosecco van, imported from the Amalfi Coast,
                is currently being renovated. Perfect for weddings and elegant outdoor celebrations.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                  Prosecco
                </span>
                <span className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                  Weddings
                </span>
              </div>
              <Link href="/the-tipple-tap" className="btn-outline w-full text-center block">
                Learn More
              </Link>
            </div>

            {/* The Tipple Truck */}
            <div className="elegant-card group hover:shadow-xl transition-all duration-300">
              <div className="aspect-square rounded-xl mb-6 overflow-hidden relative border-2" style={{ borderColor: '#b8a48a' }}>
                <img src="/the-tipple-truck.jpg" alt="The Tipple Truck™" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary-brown/50 flex items-center justify-center">
                  <span className="text-soft-cream font-serif text-lg font-bold tracking-wide text-center px-4">Coming Soon — Summer 2027</span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary-brown mb-3">
                The Tipple Truck™
              </h3>
              <p className="text-taupe mb-4">
                A travelling speakeasy experience with botanical garden styling, Chesterfield seating,
                and a statement flower wall. Launching summer 2027.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                  Full Bar
                </span>
                <span className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                  Festivals
                </span>
              </div>
              <Link href="/the-tipple-truck" className="btn-outline w-full text-center block">
                Register Interest
              </Link>
            </div>

            {/* Stable Tables */}
            <div className="elegant-card group hover:shadow-xl transition-all duration-300">
              <div className="aspect-square rounded-xl mb-6 overflow-hidden relative border-2 bg-gradient-to-br from-champagne to-taupe flex items-center justify-center" style={{ borderColor: '#b8a48a' }}>
                <img src="/images/logo-written-dark.png" alt="" className="w-3/4 opacity-40" />
                <div className="absolute inset-0 bg-primary-brown/50 flex items-center justify-center">
                  <span className="text-soft-cream font-serif text-lg font-bold tracking-wide">Coming Soon</span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary-brown mb-3">
                Stable Tables
              </h3>
              <p className="text-taupe mb-4">
                A converted horse box bar with rustic character and plenty of charm — coming soon.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                  Horse Box
                </span>
                <span className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                  New Concept
                </span>
              </div>
              <Link href="/contact" className="btn-outline w-full text-center block">
                Register Interest
              </Link>
            </div>

            {/* Venue */}
            <div className="elegant-card group hover:shadow-xl transition-all duration-300">
              <div className="aspect-square rounded-xl mb-6 overflow-hidden relative border-2" style={{ borderColor: '#b8a48a' }}>
                <img src="/images/venue-coming-soon.png" alt="The Tipple Co.™ Venue" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary-brown mb-3">
                A Tipple Venue
              </h3>
              <p className="text-taupe mb-4">
                New doors. New experiences. Something special is taking shape behind the scenes — coming soon.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs bg-champagne text-primary-brown px-3 py-1 rounded-full">
                  Coming Soon
                </span>
              </div>
              <Link href="/venues" className="btn-outline w-full text-center block">
                Register Interest
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-12">
              Why Choose The Tipple Co™?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                    30+ Years Experience
                  </h3>
                  <p className="text-taupe">
                    Our management team has extensive hospitality experience from the Isle of Man's top venues.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                    Fully Licensed & Insured
                  </h3>
                  <p className="text-taupe">
                    Complete peace of mind with full licensing and comprehensive insurance coverage.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                    Flexible Packages
                  </h3>
                  <p className="text-taupe">
                    Tailored solutions designed around your specific event requirements and budget.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                    Passionate Service
                  </h3>
                  <p className="text-taupe">
                    We love what we do and it shows in every aspect of our service and presentation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Types Section */}
      <section className="section-padding bg-soft-cream">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-4">
              Perfect for Any Celebration
            </h2>
            <p className="text-lg text-taupe max-w-2xl mx-auto">
              From intimate weddings to large corporate events, we have the perfect mobile bar solution for your occasion.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/>
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary-brown mb-3">
                Weddings
              </h3>
              <p className="text-taupe mb-4">
                Elegant prosecco vans and sophisticated bars perfect for your special day.
              </p>
              <Link href="/contact" className="text-gold hover:text-primary-brown transition-colors font-medium">
                Enquire for Weddings →
              </Link>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary-brown mb-3">
                Private Parties
              </h3>
              <p className="text-taupe mb-4">
                Birthdays, anniversaries, and celebrations with friends and family.
              </p>
              <Link href="/contact" className="text-gold hover:text-primary-brown transition-colors font-medium">
                Plan Your Party →
              </Link>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"/>
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary-brown mb-3">
                Corporate Events
              </h3>
              <p className="text-taupe mb-4">
                Professional bar service for business events, product launches, and team celebrations.
              </p>
              <Link href="/contact" className="text-gold hover:text-primary-brown transition-colors font-medium">
                Book Corporate →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-12">
              What Our Clients Say
            </h2>
            <div className="elegant-card">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
              </div>
              <p className="text-lg text-taupe italic mb-6 leading-relaxed">
                "The Tipple Co™ absolutely made our wedding day! The Tipple Tap™ was stunning and our guests 
                haven't stopped talking about it. Professional, elegant, and the prosecco was flowing all day. 
                Highly recommend!"
              </p>
              <p className="font-semibold text-primary-brown">
                Sarah & Tom
              </p>
              <p className="text-sm text-taupe">
                Married at The Nunnery, Isle of Man
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-primary-brown">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-soft-cream mb-6">
              Ready to Make Your Event Unforgettable?
            </h2>
            <p className="text-champagne mb-8 leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Let's discuss how The Tipple Co™ can bring style, sophistication, and exceptional service 
              to your special celebration on the Isle of Man.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary px-8 py-4">
                Send Enquiry
              </Link>
              <Link href="/contact" className="bg-transparent border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300">
                Check Availability
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
