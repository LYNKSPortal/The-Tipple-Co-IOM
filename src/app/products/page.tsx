import Link from 'next/link'

export default function Products() {
  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-soft-cream to-champagne">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-brown mb-6">
              Products
            </h1>
            <p className="text-taupe leading-relaxed max-w-3xl mx-auto text-base md:text-[17px] lg:text-[18px]">
              A growing collection of homemade products from The Tipple Co.™ —
              crafted with the same care and attention to detail we bring to every event.
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold/10 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-champagne/20 rounded-full"></div>
      </section>

      {/* Coming Soon Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="elegant-card py-16">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-soft-cream" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h2 className="font-serif text-3xl font-bold text-primary-brown mb-4">
                Coming Soon
              </h2>
              <p className="text-taupe mb-8 leading-relaxed">
                We're busy crafting something special. Register your interest
                and we'll let you know as soon as our products launch.
              </p>
              <Link href="/contact" className="btn-primary px-8 py-4">
                Register Interest
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
