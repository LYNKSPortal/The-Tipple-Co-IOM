import Link from 'next/link'

export default function Venues() {
  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/venue-coming-soon.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-dark-espresso/60 via-primary-brown/40 to-dark-espresso/60"></div>
        </div>
        <div className="relative z-10 text-center px-6 md:px-12 lg:px-16 max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-soft-cream mb-6">
            Venues
          </h1>
          <p className="text-champagne mb-4 leading-relaxed max-w-3xl mx-auto text-lg md:text-xl">
            New doors. New experiences.
          </p>
          <p className="text-champagne mb-8 leading-relaxed max-w-3xl mx-auto text-base md:text-[17px] lg:text-[18px]">
            Something special is taking shape behind the scenes. Watch this space —
            we can't wait to open the doors.
          </p>
          <span className="inline-block bg-gold text-soft-cream px-6 py-3 rounded-full font-semibold tracking-wide">
            Coming Soon
          </span>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brown mb-6">
              Be the First to Know
            </h2>
            <p className="text-taupe mb-8 leading-relaxed text-base md:text-[17px] lg:text-[18px]">
              Register your interest and we'll keep you updated as plans develop.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
