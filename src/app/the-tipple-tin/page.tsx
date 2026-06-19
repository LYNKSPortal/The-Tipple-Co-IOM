import Link from 'next/link'

export default function TheTippleTin() {
  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-champagne to-soft-cream overflow-hidden">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex items-center justify-center">
              <img
                src="/the-tipple-tin.jpg"
                alt="The Tipple Tin™"
                className="w-full h-auto rounded-2xl object-cover shadow-2xl"
              />
            </div>
            <div>
              <div className="inline-block bg-gold text-soft-cream px-5 py-2 rounded-full font-semibold mb-5 text-sm uppercase tracking-wide">Coming Soon</div>
              <img
                src="/logo/the-tipple-tin.png"
                alt="The Tipple Tin™"
                className="h-24 w-auto object-contain mb-6"
              />
              <p className="text-taupe leading-relaxed text-base md:text-[17px] lg:text-[18px] mb-8">
                The Tipple Tin™ is coming soon. Another unique bar concept is currently being prepared by The Tipple Co™.
                Register your interest to be the first to know about this exciting new addition to the Isle of Man.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#register" className="btn-primary px-8 py-4 text-center">Register Interest</a>
                <Link href="/contact" className="btn-outline px-8 py-4 text-center">Get in Touch</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold/10 rounded-full pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-champagne/20 rounded-full pointer-events-none"></div>
      </section>

      {/* What We Can Tell You */}
      <section className="section-padding bg-soft-cream">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">What We Can Tell You</h2>
          <p className="text-taupe text-center mb-12 text-base md:text-[17px]">A sneak peek at what's in store</p>
          <div className="w-full text-center">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">Unique Concept</h3>
                <p className="text-taupe">Like nothing else on the Isle of Man — designed to surprise and delight every guest</p>
              </div>
              
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">Coming Soon</h3>
                <p className="text-taupe">Currently in development — register your interest to receive launch updates and priority booking access</p>
              </div>
              
              <div className="elegant-card text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z"/>
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">Same Premium Quality</h3>
                <p className="text-taupe">Built to the same exceptional standards as The Tipple Tap™ and The Tipple Truck™</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Register Interest Section */}
      <section id="register" className="section-padding">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-6">Be the First to Know</h2>
              <p className="text-taupe leading-relaxed text-base md:text-[17px] mb-8">
                Register your interest and we'll keep you updated on progress, launch dates, and exclusive early-bird offers.
              </p>
              <div className="space-y-6">
                {[{title:'Regular Updates',desc:'Progress updates, behind-the-scenes content, and development news sent directly to you.'},{title:'Priority Booking',desc:'Be the first to book The Tipple Tin™ before we open to the general public.'},{title:'Exclusive Offers',desc:'Early-bird pricing and special packages available only to registered members.'},{title:'Launch Event Invite',desc:'Exclusive invitation to our launch event and first public showcase.'}].map((item,index)=>(
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-primary-brown mb-1">{item.title}</h3>
                      <p className="text-taupe">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="elegant-card">
              <form className="space-y-5">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 border border-champagne rounded-lg focus:outline-none focus:border-gold text-primary-brown bg-warm-white"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 border border-champagne rounded-lg focus:outline-none focus:border-gold text-primary-brown bg-warm-white"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    className="w-full px-4 py-3 border border-champagne rounded-lg focus:outline-none focus:border-gold text-primary-brown bg-warm-white"
                  />
                </div>
                <div>
                  <select className="w-full px-4 py-3 border border-champagne rounded-lg focus:outline-none focus:border-gold text-primary-brown bg-warm-white">
                    <option value="">Event Type (Optional)</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="private">Private Party</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <textarea
                    placeholder="Tell us about your event (Optional)"
                    rows={4}
                    className="w-full px-4 py-3 border border-champagne rounded-lg focus:outline-none focus:border-gold text-primary-brown bg-warm-white"
                  />
                </div>
                <button type="submit" className="btn-primary w-full py-4 text-base md:text-[17px]">Register Interest</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="section-padding bg-soft-cream">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="w-full">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">What to Expect</h2>
            <p className="text-taupe text-center mb-12 text-base md:text-[17px]">When you register your interest with us</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                      Regular Updates
                    </h3>
                    <p className="text-taupe">
                      We'll send you progress updates, behind-the-scenes content, and development news.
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
                      Priority Booking
                    </h3>
                    <p className="text-taupe">
                      Be the first to book The Tipple Tin™ before we open to the general public.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-primary-brown mb-2">
                      Exclusive Offers
                    </h3>
                    <p className="text-taupe">
                      Early-bird pricing and special packages available only to registered interest members.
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
                      Launch Event
                    </h3>
                    <p className="text-taupe">
                      Exclusive invitation to our launch event and first public showcase.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* While You Wait */}
      <section className="section-padding">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-4">While You Wait</h2>
          <p className="text-taupe text-center mb-12 text-base md:text-[17px]">Explore our existing mobile bars, available now for your events</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="elegant-card flex flex-col items-center text-center group hover:shadow-xl transition-all duration-300">
              <img src="/logo/the-tipple-tap.png" alt="The Tipple Tap™" className="h-32 w-auto object-contain mb-6" />
              <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">The Tipple Tap™</h3>
              <p className="text-taupe mb-6">Italian prosecco van perfect for weddings and elegant outdoor celebrations</p>
              <Link href="/the-tipple-tap" className="btn-outline w-full mt-auto">Learn More</Link>
            </div>
            <div className="elegant-card flex flex-col items-center text-center group hover:shadow-xl transition-all duration-300">
              <img src="/logo/the-tipple-track.png" alt="The Tipple Truck™" className="h-32 w-auto object-contain mb-6" />
              <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">The Tipple Truck™</h3>
              <p className="text-taupe mb-6">Travelling speakeasy experience perfect for larger events and festivals</p>
              <Link href="/the-tipple-truck" className="btn-outline w-full mt-auto">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-brown">
        <div className="mx-auto px-6 md:px-12 lg:px-16" style={{ maxWidth: '1350px' }}>
          <div className="text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-soft-cream mb-6">Don't Miss Out</h2>
            <p className="text-champagne mb-8 leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Be the first to experience The Tipple Tin™ when it launches. Register your interest today and stay ahead of the curve with the Isle of Man's most exciting new bar concept.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#register" className="btn-secondary px-8 py-4">Register Interest Now</a>
              <Link href="/contact" className="bg-transparent border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

      </div>
  )
}
