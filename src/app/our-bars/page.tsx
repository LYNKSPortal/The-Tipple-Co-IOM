import Link from 'next/link'

export default function OurBars() {
  const bars = [
    {
      id: 'tipple-tap',
      name: 'The Tipple Tap™',
      description: 'A beautifully restored Piaggio Ape prosecco van, imported from the Amalfi Coast in Italy. Perfect for weddings, garden parties, and elegant outdoor celebrations.',
      features: [
        'Prosecco service',
        'Lager and cider options',
        'Cocktail add-on packages',
        'Fizz cocktails including French 75s and Aperol Spritz',
        'Optional Pimp Your Prosecco station',
        'Ideal for weddings and outdoor events'
      ],
      tags: ['Prosecco', 'Weddings', 'Garden Parties', 'Italian Style'],
      image: '/the-tipple-tap.jpg'
    },
    {
      id: 'tipple-truck',
      name: 'The Tipple Truck™',
      description: 'A travelling speakeasy experience with botanical garden styling, Chesterfield seating, and a statement flower wall. Perfect for larger events and memorable celebrations.',
      features: [
        'Full mobile bar experience',
        'Botanical garden styling',
        'Chesterfield seating',
        'Flower wall photo feature',
        'Tray elevator drinks service',
        'Perfect for larger events and festivals'
      ],
      tags: ['Full Bar', 'Corporate Events', 'Festivals', 'Speakeasy'],
      image: '/the-tipple-truck.jpg'
    },
    {
      id: 'tipple-tin',
      name: 'The Tipple Tin™',
      description: 'Coming soon! Another unique bar concept currently being prepared by The Tipple Co™. Register your interest to be the first to know about this exciting new addition.',
      features: [
        'Coming soon',
        'Unique concept',
        'Register your interest',
        'Be the first to know'
      ],
      tags: ['Coming Soon', 'New Concept', 'Register Interest'],
      image: '/the-tipple-tin.jpg'
    }
  ]

  return (
    <div className="min-h-screen bg-warm-white">
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-soft-cream to-champagne">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-brown mb-6">
              Our Mobile Bars
            </h1>
            <p className="text-taupe leading-relaxed max-w-3xl mx-auto text-base md:text-[17px] lg:text-[18px]">
              Each of our mobile bars has its own unique character, designed to bring something special 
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
            {bars.map((bar, index) => (
              <div key={bar.id} className="group">
                <div className="elegant-card h-full hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="aspect-square rounded-t-2xl overflow-hidden relative border-2" style={{ borderColor: '#b8a48a' }}>
                    <img
                      src={bar.image}
                      alt={bar.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {bar.id === 'tipple-tin' && (
                      <div className="absolute inset-0 bg-primary-brown/50 flex items-center justify-center">
                        <span className="text-soft-cream font-serif text-2xl font-bold tracking-wide">Coming Soon</span>
                      </div>
                    )}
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
                      href={`/${bar.id}`}
                      className={`w-full text-center block py-3 rounded-full font-medium transition-colors duration-300 ${
                        bar.id === 'tipple-tin' 
                          ? 'bg-gold text-soft-cream hover:bg-primary-brown' 
                          : 'btn-outline'
                      }`}
                    >
                      {bar.id === 'tipple-tin' ? 'Register Interest' : 'Learn More'}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choosing the Right Bar Section */}
      <section className="section-padding bg-soft-cream">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown text-center mb-12">
              Which Bar is Right for Your Event?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-soft-cream font-serif font-bold text-xl">TT</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  The Tipple Tap™
                </h3>
                <p className="text-taupe mb-4">
                  Perfect for intimate weddings, garden parties, and elegant celebrations where style and sophistication are key.
                </p>
                <Link href="/the-tipple-tap" className="text-gold hover:text-primary-brown transition-colors font-medium">
                  Explore The Tipple Tap™ →
                </Link>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-soft-cream font-serif font-bold text-xl">TT</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  The Tipple Truck™
                </h3>
                <p className="text-taupe mb-4">
                  Ideal for larger events, corporate functions, festivals, and occasions that call for a full bar experience with atmosphere.
                </p>
                <Link href="/the-tipple-truck" className="text-gold hover:text-primary-brown transition-colors font-medium">
                  Explore The Tipple Truck™ →
                </Link>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-soft-cream font-serif font-bold text-xl">TT</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary-brown mb-3">
                  The Tipple Tin™
                </h3>
                <p className="text-taupe mb-4">
                  Our newest concept coming soon! Perfect for those looking for something completely unique and different.
                </p>
                <Link href="/the-tipple-tin" className="text-gold hover:text-primary-brown transition-colors font-medium">
                  Register Your Interest →
                </Link>
              </div>
            </div>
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
              Our experienced team can help you select the perfect mobile bar for your event. 
              Tell us about your celebration and we'll recommend the ideal solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary px-8 py-4">
                Get Expert Advice
              </Link>
              <Link href="/packages" className="bg-transparent border-2 border-soft-cream text-soft-cream px-8 py-4 rounded-full font-medium hover:bg-soft-cream hover:text-primary-brown transition-colors duration-300">
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
